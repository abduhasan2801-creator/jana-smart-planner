import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Port 3000 is required for AI Studio dev server (process.env.PORT is 8080 used by reverse proxy)
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    hasKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Helper for local smart extraction fallback
function localFallbackExtract(text: string, language: 'ar' | 'tr') {
  let rawItems: string[] = [];

  if (language === 'ar') {
    const normalized = text.replace(/،/g, ',').replace(/\n/g, ',');
    const segments = normalized
      .split(/[,.]|\s+ثم\s+|\s+وكذلك\s+|\s+وأيضاً\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const segment of segments) {
      // Split on conjunction 'و' when followed by common task verbs/nouns without splitting words like 'واجب'
      const sub = segment.split(
        /\s+و(?=(?:مذاكرة|دراسة|إنجاز|عمل|قراءة|ممارسة|كتابة|حل|إنهاء|حضور|الذهاب|شراء|تسليم|تنظيم|تحضير|إرسال|مراجعة|تمرين|تنظيف|طبخ|مكالمة|ساعة|نصف))\s*/
      );
      for (const item of sub) {
        if (item.trim().length > 2) rawItems.push(item.trim());
      }
    }
  } else {
    const normalized = text.replace(/\n/g, ',');
    const segments = normalized
      .split(/[,.]|\s+ve\s+sonra\s+|\s+veya\s+|\s+sonrasında\s+|\s+ardından\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const segment of segments) {
      const sub = segment.split(
        /\s+ve\s+(?=(?:spor|yarım|bir|iki|\d+|çalış|bitir|yap|hazırla|oku|gönder|ödev|toplantı|yaz|ara|dinle|temizle))\s*/i
      );
      for (const item of sub) {
        if (item.trim().length > 2) rawItems.push(item.trim());
      }
    }
  }

  // Deduplicate and process tasks
  const tasks = rawItems.slice(0, 10).map((raw, idx) => {
    let clean = raw.trim();
    let category = 'other';
    let priority = 'medium';
    let estimatedMinutes: number | undefined = undefined;
    let dueTime = '';

    const lower = clean.toLowerCase();

    if (language === 'ar') {
      // Clean prefixes: 'أريد', 'أود', 'يجب أن', 'وإنجاز' -> 'إنجاز', etc.
      clean = clean
        .replace(/^(?:أريد|أود|يجب|أن|عايز|بدّي|سأقوم بـ|سأقوم ب)\s+/gi, '')
        .replace(/^و(?=[إاأبتثجحخدذرزسشصضطظعغفقكلمنهي])/i, '')
        .trim();

      // Duration detection
      if (clean.includes('ساعتين') || clean.includes('ساعتان')) estimatedMinutes = 120;
      else if (clean.includes('نصف ساعة') || clean.includes('30 دقيقة')) estimatedMinutes = 30;
      else if (clean.includes('ساعة') || clean.includes('60 دقيقة')) estimatedMinutes = 60;
      else if (clean.includes('ربع ساعة') || clean.includes('15 دقيقة')) estimatedMinutes = 15;

      // Time of day detection
      const timeMatch = clean.match(/(?:الساعة|في تمام الساعة)\s*(\d{1,2})(?::(\d{2}))?\s*(صباحاً|مساءً|م|ص)?/i);
      if (timeMatch) {
        let hour = parseInt(timeMatch[1], 10);
        const mins = timeMatch[2] || '00';
        const period = timeMatch[3];
        if (period === 'مساءً' || period === 'م') {
          if (hour < 12) hour += 12;
        } else if (period === 'صباحاً' || period === 'ص') {
          if (hour === 12) hour = 0;
        }
        dueTime = `${String(hour).padStart(2, '0')}:${mins}`;
      }

      // Category detection
      if (/مذاكرة|دراسة|جامعة|واجب|كتاب|قراءة|امتحان|لغة|درس/.test(clean)) {
        category = 'study';
        priority = idx === 0 ? 'high' : 'medium';
      } else if (/رياضة|تمرين|مشي|جري|جيم|صحة|لياقة/.test(clean)) {
        category = 'health';
        priority = 'medium';
      } else if (/عمل|تقرير|اجتماع|مشروع|مدير|إيميل|بريد|شغل|مكالمة/.test(clean)) {
        category = 'work';
        priority = 'high';
      } else {
        category = 'personal';
        priority = 'low';
      }
    } else {
      // Turkish cleanup
      clean = clean
        .replace(/^(?:istiyorum|yapmalıyım|etmeliyim|yapacağım)\s+/gi, '')
        .replace(/\s+(?:istiyorum|bitirmeliyim|okuyacağım|yapacağım)$/gi, '')
        .trim();

      if (lower.includes('2 saat') || lower.includes('iki saat')) estimatedMinutes = 120;
      else if (lower.includes('yarım saat') || lower.includes('30 dakika') || lower.includes('30 dk')) estimatedMinutes = 30;
      else if (lower.includes('1 saat') || lower.includes('bir saat') || lower.includes('60 dk')) estimatedMinutes = 60;

      const timeMatch = lower.match(/(\d{1,2}):(\d{2})/);
      if (timeMatch) {
        dueTime = `${String(parseInt(timeMatch[1], 10)).padStart(2, '0')}:${timeMatch[2]}`;
      }

      if (/çalış|ödev|üniversite|ders|kitap|oku|sınav|dil/.test(lower)) {
        category = 'study';
        priority = idx === 0 ? 'high' : 'medium';
      } else if (/spor|egzersiz|koşu|yürüyüş|sağlık|fitness/.test(lower)) {
        category = 'health';
        priority = 'medium';
      } else if (/iş|rapor|toplantı|proje|yönetici|e-posta|mail/.test(lower)) {
        category = 'work';
        priority = 'high';
      } else {
        category = 'personal';
        priority = 'low';
      }
    }

    return {
      title: clean.charAt(0).toUpperCase() + clean.slice(1),
      description: '',
      priority,
      category,
      dueTime,
      estimatedMinutes,
    };
  });

  const productivityAdvice =
    language === 'tr'
      ? 'Gününüzü daha verimli geçirmek için en yüksek öncelikli görevlerle başlayın ve aralarda kısa molalar verin.'
      : 'لتحقيق أقصى إنتاجية اليوم، ابدأ بالمهام ذات الأولوية المرتفعة وركز على إنجاز مهمة تلو الأخرى دون تشتت.';

  return { tasks, productivityAdvice };
}

// Endpoint: AI Task Organizer
app.post('/api/gemini/organize-tasks', async (req: Request, res: Response) => {
  try {
    const { text, language = 'ar' } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        error: language === 'tr' ? 'Lütfen düzenlenecek görevleri girin.' : 'يرجى إدخال المهام المراد تنظيمها.',
      });
    }

    const targetLangName = language === 'tr' ? 'Turkish (Türkçe)' : 'Arabic (العربية)';

    // If GEMINI_API_KEY is not set in environment, use smart local fallback
    if (!process.env.GEMINI_API_KEY) {
      const fallbackData = localFallbackExtract(text, language);
      return res.json({
        success: true,
        data: fallbackData,
        isFallback: true,
      });
    }

    // Call real Gemini API
    const aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are SmartDay AI, an expert productivity planner and personal task organizer.
Analyze the user's natural language input containing tasks, plans, or daily thoughts.
Output a structured daily plan strictly in ${targetLangName}.
CRITICAL RULES:
1. Extract distinct tasks from the text.
2. Provide a clean, crisp, actionable title for each task in ${targetLangName}.
3. Assign a realistic priority: 'high' (urgent / critical), 'medium' (important / daily core), or 'low' (casual / flexible).
4. Extract timing or duration when explicitly or implicitly mentioned (e.g. "for 2 hours" -> 120 minutes, "at 5 pm" -> dueTime "17:00").
   DO NOT invent deadlines or due times that were not mentioned. If no time is mentioned, leave dueTime as empty string "".
5. Order the tasks in a logical, productive daily sequence (e.g., deep focus/study first, urgent items, exercise, casual reading).
6. Provide an encouraging, concise productivity tip in ${targetLangName} advising how best to tackle this day.
All titles, descriptions, and the advice MUST be in ${targetLangName}.`;
    try {
      const geminiPromise = aiClient.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `User notes and tasks:\n"""\n${text.trim()}\n"""\n\nOrganize these tasks now in ${targetLangName}.`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              tasks: {
                type: Type.ARRAY,
                description: 'The extracted and prioritized list of tasks',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: {
                      type: Type.STRING,
                      description: 'Clear, concise actionable title of the task',
                    },
                    description: {
                      type: Type.STRING,
                      description: 'Optional additional context, notes, or tips for this task',
                    },
                    priority: {
                      type: Type.STRING,
                      description: "Priority level: strictly 'high', 'medium', or 'low'",
                    },
                    category: {
                      type: Type.STRING,
                      description: "Category: 'study', 'work', 'health', 'personal', or 'other'",
                    },
                    dueTime: {
                      type: Type.STRING,
                      description: 'Time string (e.g. "16:00" or "09:30") if mentioned in input, otherwise empty string ""',
                    },
                    estimatedMinutes: {
                      type: Type.INTEGER,
                      description: 'Estimated duration in minutes if mentioned or inferred (e.g. 120, 30), or 0 if unknown',
                    },
                  },
                  required: ['title', 'priority', 'category'],
                },
              },
              productivityAdvice: {
                type: Type.STRING,
                description: 'A brief, inspiring 1-2 sentence productivity recommendation for the user',
              },
            },
            required: ['tasks', 'productivityAdvice'],
          },
        },
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini API call timed out')), 5000)
      );

      const response = await Promise.race([geminiPromise, timeoutPromise]);

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Empty response received from Gemini API');
    }

    const parsedData = JSON.parse(responseText);
    return res.json({
      success: true,
      data: parsedData,
    });
    } catch (geminiError: any) {
      console.warn('Gemini API call failed, using smart local fallback:', geminiError?.message);
      const fallbackData = localFallbackExtract(text, language);
      return res.json({
        success: true,
        data: fallbackData,
        isFallback: true,
      });
    }
  } catch (error: any) {
    console.error('General error:', error);
    const lang = req.body?.language === 'tr' ? 'tr' : 'ar';
    return res.status(500).json({
      error: lang === 'tr' ? 'Bir hata oluştu.' : 'حدث خطأ غير متوقع.',
    });
  }
});

// Setup Vite or static serving
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
