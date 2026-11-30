import { Language } from '../types';

export const translations = {
  ar: {
    appName: 'جنى',
    appSubtitle: 'SmartDay AI',
    tagline: 'نظم مهامك اليومية، وحدد أولوياتك، وحقق أهدافك بذكاء',
    
    // Navigation
    navDashboard: 'الرئيسية',
    navTasks: 'مهامي',
    navAI: 'المساعد الذكي',
    navAnalytics: 'الإحصائيات',
    navSettings: 'الإعدادات',

    // Greetings
    greetingMorning: 'صباح الخير',
    greetingAfternoon: 'طاب يومك',
    greetingEvening: 'مساء الخير',
    greetingNight: 'ليلة سعيدة',
    welcomeBack: 'أهلاً بك مجدداً في خطتك اليومية',

    // Stats
    totalTasks: 'إجمالي المهام',
    completedTasks: 'المهام المكتملة',
    remainingTasks: 'المهام المتبقية',
    highPriority: 'أولوية مرتفعة',
    completionRate: 'نسبة الإنجاز',
    progressExcellent: 'رائع جداً! أتممت جميع مهام اليوم بنجاح 🎉',
    progressGood: 'تقدم ممتاز! اقتربت من إنهاء مهامك اليومية ✨',
    progressStarted: 'بداية موفقة! واصل إنجاز ما خططت له اليوم 💪',
    progressZero: 'يومك يبدأ الآن، رتّب أولوياتك وابدأ بالإنجاز 🚀',

    // Quick focus
    todayFocus: 'أهم مهام اليوم',
    todayFocusSubtitle: 'ابدأ بالمهام الأكثر أهمية لتحقيق أقصى فاعلية',
    viewAllTasks: 'عرض جميع المهام',
    quickAIInputTitle: 'رتّب يومك في ثوانٍ',
    quickAIInputDesc: 'اكتب ما تود إنجازه اليوم ودع الذكاء الاصطناعي يرتّب أولوياتك',
    quickAIPlaceholder: 'مثال: مذاكرة تركي ساعتين، إنهاء واجب الجامعة، قراءة 20 صفحة، وتمرين رياضي...',

    // Filter & Search
    filterAll: 'جميع المهام',
    filterActive: 'المهام غير المكتملة',
    filterCompleted: 'المهام المكتملة',
    filterHighPriority: 'أولوية مرتفعة',
    searchPlaceholder: 'ابحث في المهام...',
    sortBy: 'ترتيب حسب',
    sortDefault: 'حسب الأولوية والنشاط',
    sortPriority: 'الأولوية (المرتفعة أولاً)',
    sortTime: 'الوقت المحدد',
    sortTitle: 'العنوان',
    taskCompletedBadge: 'مكتملة ✓',

    // Actions
    addTask: 'إضافة مهمة',
    newTask: 'مهمة جديدة',
    editTask: 'تعديل المهمة',
    deleteTask: 'حذف المهمة',
    markComplete: 'تحديد كمكتملة',
    markIncomplete: 'إلغاء الاكتمال',
    save: 'حفظ المهمة',
    cancel: 'إلغاء',
    confirmDelete: 'تأكيد الحذف',
    deleteWarning: 'هل أنت متأكد من حذف هذه المهمة؟ لا يمكن التراجع عن هذا الإجراء.',
    close: 'إغلاق',

    // Priority labels
    priority: 'مستوى الأولوية',
    priorityHigh: 'مرتفعة',
    priorityMedium: 'متوسطة',
    priorityLow: 'منخفضة',

    // Category labels
    category: 'التصنيف',
    categoryWork: 'العمل',
    categoryStudy: 'الدراسة',
    categoryPersonal: 'شخصي',
    categoryHealth: 'الصحة والرياضة',
    categoryOther: 'أخرى',

    // Task Form
    taskTitle: 'عنوان المهمة',
    taskTitlePlaceholder: 'مثال: مذاكرة قواعد اللغة، مراجعة تقرير العمل...',
    taskDescription: 'وصف المهمة (اختياري)',
    taskDescriptionPlaceholder: 'أضف تفاصيل أو ملاحظات إضافية...',
    dueDate: 'تاريخ المهمة',
    dueTime: 'موعد المهمة (اختياري)',
    estimatedMinutes: 'المدة المقدرة (بالدقائق)',
    validationTitleRequired: 'يرجى كتابة عنوان المهمة',

    // AI Assistant
    aiAssistantTitle: 'المساعد الذكي',
    aiAssistantSubtitle: 'رتّب أفكارك ومهامك اليومية بذكاء اصطناعي متقدم',
    aiInputLabel: 'اكتب ما تود إنجازه اليوم بعفوية وسيقوم الذكاء الاصطناعي بترتيبه لك:',
    aiInputPlaceholder: 'مثال:\n"أريد مذاكرة اللغة التركية لمدة ساعتين، وإنجاز واجب الجامعة، وقراءة 20 صفحة، وممارسة الرياضة لمدة نصف ساعة."',
    aiOrganizeBtn: 'رتّب مهامي بالذكاء الاصطناعي',
    aiOrganizing: 'جاري تحليل وترتيب المهام بالذكاء الاصطناعي...',
    aiAdviceHeader: 'نصيحة المساعد الذكي ليومك:',
    aiSuggestedTasks: 'المهام المقترحة:',
    aiSuggestedSubtitle: 'راجع المهام الناتجة واختر ما يناسبك لإضافته مباشرة إلى قائمتك:',
    aiAddSelected: 'إضافة المهام المحددة',
    aiSelectedCount: 'تم تحديد {count} من {total}',
    aiSamplePromptTitle: 'أو جرب أحد النماذج الجاهزة:',
    aiSample1: 'أريد مذاكرة اللغة التركية لمدة ساعتين، وإنجاز واجب الجامعة، وقراءة 20 صفحة، وممارسة الرياضة لمدة نصف ساعة.',
    aiSample2: 'تحضير العرض التقديمي لاجتماع الغد في الساعة 10 صباحاً، إرسال البريد الإلكتروني للمدير، وجلسة تأمل وتمدد.',
    aiServiceOffline: 'خدمة المساعد الذكي غير متاحة حالياً. تأكد من إعداد مفتاح API في Secrets.',
    aiNoTasksFound: 'لم يتم العثور على مهام واضحة في النص. جرب كتابة أنشطة يومك بمزيد من التفصيل.',

    // Analytics
    analyticsTitle: 'تحليلات الإنتاجية',
    analyticsSubtitle: 'نظرة شاملة ومفصلة على توزيع وقتك ومعدلات إنجازك',
    priorityDistribution: 'توزيع مستويات الأولوية',
    categoryDistribution: 'توزيع فئات المهام',
    totalPlannedTime: 'إجمالي الوقت المخطط',
    hoursUnit: 'ساعة',
    minutesUnit: 'دقيقة',
    completedVsPending: 'المنجز مقابل المتبقي',
    productivityBalance: 'توازن اليوم',
    productivityBalanceDesc: 'يومك منظم بشكل جيد مع تخصيص وقت للدراسة، العمل، والأنشطة الصحية الشخصية.',

    // Settings
    settingsTitle: 'الإعدادات والتفضيلات',
    settingsSubtitle: 'تخصيص لغة التطبيق، المظهر، وإدارة البيانات المحفوظة',
    languageSection: 'لغة التطبيق',
    languageDesc: 'التبديل بين العربية بالكامل (RTL) أو التركية (LTR)',
    themeSection: 'المظهر والسمة',
    themeDesc: 'اختر بين النمط النهاري الدافئ والنمط الليلي الهادئ',
    dataSection: 'إدارة البيانات والتخزين',
    dataDesc: 'بيانات مهامك محفوظة محلياً بالكامل على متصفحك',
    resetDemoTasks: 'استعادة المهام النموذجية',
    clearAllTasks: 'مسح كافة المهام',
    confirmClearAll: 'هل أنت متأكد من مسح جميع المهام؟ لا يمكن التراجع عن هذا الإجراء.',
    toastAllCleared: 'تم مسح جميع المهام بنجاح',
    toastDemoLoaded: 'تم استعادة المهام النموذجية بنجاح',
    aboutApp: 'عن تطبيق SmartDay AI',
    aboutAppDesc: 'منتج إنتاجية شخصي ذكي مبني بأسلوب Warm Modern Productivity لمساعدتك على إنجاز مهامك بيسر وهدوء.',

    // Empty States
    noTasksTitle: 'لا توجد مهام حالياً',
    noTasksDesc: 'ابدأ يومك بإضافة مهمتك الأولى أو استعن بالمساعد الذكي لترتيب أفكارك!',
    noFilteredTasks: 'لا توجد مهام تطابق هذا التصنيف أو البحث.',
    addFirstTask: 'إضافة أول مهمة',
    tryAIAssistant: 'استخدام المساعد الذكي',

    // Toasts
    toastAdded: 'تمت إضافة المهمة بنجاح',
    toastUpdated: 'تم تحديث المهمة بنجاح',
    toastDeleted: 'تم حذف المهمة بنجاح',
    toastCompleted: 'أحسنت! تم إكمال المهمة 🎉',
    toastIncompleted: 'تمت إعادة المهمة إلى القائمة النشطة',
    toastAIAdded: 'تمت إضافة {count} مهام منظمة من المساعد الذكي ✨',

    // Accessibility & UI
    themeLight: 'الوضع النهاري الدافئ',
    themeDark: 'الوضع المسائي الهادئ',
    langArabic: 'العربية',
    langTurkish: 'Türkçe',
    today: 'اليوم',
  },
  tr: {
    appName: 'Jana',
    appSubtitle: 'SmartDay AI',
    tagline: 'Gününüzü düzenleyin, önceliklerinizi belirleyin ve yapay zekâ ile hedeflerinize ulaşın',
    
    // Navigation
    navDashboard: 'Ana Sayfa',
    navTasks: 'Görevlerim',
    navAI: 'Yapay Zekâ',
    navAnalytics: 'İstatistikler',
    navSettings: 'Ayarlar',

    // Greetings
    greetingMorning: 'Günaydın',
    greetingAfternoon: 'İyi günler',
    greetingEvening: 'İyi akşamlar',
    greetingNight: 'İyi geceler',
    welcomeBack: 'Günlük planınıza tekrar hoş geldiniz',

    // Stats
    totalTasks: 'Toplam Görev',
    completedTasks: 'Tamamlanan',
    remainingTasks: 'Kalan Görevler',
    highPriority: 'Yüksek Öncelik',
    completionRate: 'Tamamlanma Oranı',
    progressExcellent: 'Harika! Bugünün tüm görevlerini başarıyla tamamladınız 🎉',
    progressGood: 'Mükemmel ilerleme! Günün görevlerini tamamlamaya çok az kaldı ✨',
    progressStarted: 'İyi bir başlangıç! Planladığınız gibi devam edin 💪',
    progressZero: 'Gününüz şimdi başlıyor, önceliklerinizi belirleyin ve başlayın 🚀',

    // Quick focus
    todayFocus: 'Günün Öncelikli Görevleri',
    todayFocusSubtitle: 'En yüksek verim için en önemli görevlerden başlayın',
    viewAllTasks: 'Tüm Görevleri Gör',
    quickAIInputTitle: 'Gününüzü Saniyeler İçinde Planlayın',
    quickAIInputDesc: 'Yapmak istediklerinizi serbestçe yazın, yapay zekâ önceliklendirsin',
    quickAIPlaceholder: 'Örnek: 2 saat Türkçe çalış, üniversite ödevini bitir, 20 sayfa kitap oku ve yarım saat spor yap...',

    // Filter & Search
    filterAll: 'Tüm Görevler',
    filterActive: 'Tamamlanmayanlar',
    filterCompleted: 'Tamamlananlar',
    filterHighPriority: 'Yüksek Öncelikli',
    searchPlaceholder: 'Görevlerde ara...',
    sortBy: 'Sırala',
    sortDefault: 'Öncelik ve Duruma Göre',
    sortPriority: 'Öncelik (Önce Yüksek)',
    sortTime: 'Zaman',
    sortTitle: 'Başlık',
    taskCompletedBadge: 'Tamamlandı ✓',

    // Actions
    addTask: 'Görev Ekle',
    newTask: 'Yeni Görev',
    editTask: 'Görevi Düzenle',
    deleteTask: 'Görevi Sil',
    markComplete: 'Tamamlandı Olarak İşaretle',
    markIncomplete: 'Geri Al',
    save: 'Görevi Kaydet',
    cancel: 'İptal',
    confirmDelete: 'Silmeyi Onayla',
    deleteWarning: 'Bu görevi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
    close: 'Kapat',

    // Priority labels
    priority: 'Öncelik Düzeyi',
    priorityHigh: 'Yüksek',
    priorityMedium: 'Orta',
    priorityLow: 'Düşük',

    // Category labels
    category: 'Kategori',
    categoryWork: 'İş',
    categoryStudy: 'Ders & Eğitim',
    categoryPersonal: 'Kişisel',
    categoryHealth: 'Sağlık & Spor',
    categoryOther: 'Diğer',

    // Task Form
    taskTitle: 'Görev Başlığı',
    taskTitlePlaceholder: 'Örn: Türkçe dilbilgisi çalış, raporu hazırla...',
    taskDescription: 'Görev Açıklaması (isteğe bağlı)',
    taskDescriptionPlaceholder: 'Ayrıntı veya ek notlar ekleyin...',
    dueDate: 'Görev Tarihi',
    dueTime: 'Görev Saati (isteğe bağlı)',
    estimatedMinutes: 'Tahmini Süre (dakika)',
    validationTitleRequired: 'Lütfen bir görev başlığı girin',

    // AI Assistant
    aiAssistantTitle: 'Yapay Zekâ Asistanı',
    aiAssistantSubtitle: 'Düşüncelerinizi ve günlük görevlerinizi gelişmiş yapay zekâ ile planlayın',
    aiInputLabel: 'Bugün yapmak istediklerinizi serbestçe yazın, yapay zekâ sizin için düzenlesin:',
    aiInputPlaceholder: 'Örnek:\n"2 saat Türkçe çalışmak istiyorum, üniversite ödevini bitirmeliyim, 20 sayfa kitap okuyacağım ve yarım saat spor yapacağım."',
    aiOrganizeBtn: 'Görevlerimi Yapay Zekâ ile Düzenle',
    aiOrganizing: 'Görevler analiz ediliyor ve düzenleniyor...',
    aiAdviceHeader: 'Gününüz İçin Yapay Zekâ Tavsiyesi:',
    aiSuggestedTasks: 'Önerilen Görevler:',
    aiSuggestedSubtitle: 'Oluşturulan görevleri inceleyin ve listenize eklemek istediklerinizi seçin:',
    aiAddSelected: 'Seçili Görevleri Ekle',
    aiSelectedCount: '{total} görevden {count} tanesi seçildi',
    aiSamplePromptTitle: 'Veya hazır örneklerden birini deneyin:',
    aiSample1: '2 saat Türkçe çalışmak istiyorum, üniversite ödevini bitirmeliyim, 20 sayfa kitap okuyacağım ve yarım saat spor yapacağım.',
    aiSample2: 'Yarın sabah 10:00 toplantısı için sunumu hazırla, yöneticiye haftalık e-postayı gönder ve 15 dakika meditasyon yap.',
    aiServiceOffline: 'Yapay Zekâ servisine şu anda ulaşılamıyor. Lütfen Secrets panelinde API anahtarını kontrol edin.',
    aiNoTasksFound: 'Metinde net bir görev tespit edilemedi. Lütfen gününüzü biraz daha ayrıntılı yazmayı deneyin.',

    // Analytics
    analyticsTitle: 'Verimlilik Analizi',
    analyticsSubtitle: 'Zaman dağılımınız ve tamamlama oranlarınıza kapsamlı genel bakış',
    priorityDistribution: 'Öncelik Düzeyi Dağılımı',
    categoryDistribution: 'Görev Kategorisi Dağılımı',
    totalPlannedTime: 'Toplam Planlanan Süre',
    hoursUnit: 'saat',
    minutesUnit: 'dakika',
    completedVsPending: 'Tamamlanan / Bekleyen',
    productivityBalance: 'Günlük Denge',
    productivityBalanceDesc: 'Çalışma, eğitim, kişisel ve sağlık aktiviteleriniz arasında dengeli bir dağılım mevcut.',

    // Settings
    settingsTitle: 'Ayarlar ve Tercihler',
    settingsSubtitle: 'Uygulama dilini, temasını ve yerel verilerinizi yönetin',
    languageSection: 'Uygulama Dili',
    languageDesc: 'Arapça (RTL) veya Türkçe (LTR) arasında geçiş yapın',
    themeSection: 'Görünüm ve Tema',
    themeDesc: 'Sıcak modern gündüz teması veya sakin gece teması seçin',
    dataSection: 'Veri Yönetimi ve Depolama',
    dataDesc: 'Tüm görevleriniz tarayıcınızda yerel ve güvenli olarak saklanır',
    resetDemoTasks: 'Örnek Görevleri Yükle',
    clearAllTasks: 'Tüm Görevleri Temizle',
    confirmClearAll: 'Tüm görevleri silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
    toastAllCleared: 'Tüm görevler başarıyla temizlendi',
    toastDemoLoaded: 'Örnek görevler başarıyla yüklendi',
    aboutApp: 'SmartDay AI Hakkında',
    aboutAppDesc: 'Odaklanmanızı ve üretkenliğinizi en üst düzeye çıkarmak için Warm Modern Productivity felsefesiyle tasarlanmıştır.',

    // Empty States
    noTasksTitle: 'Henüz görev bulunmuyor',
    noTasksDesc: 'Gününüzü planlamak için ilk görevinizi ekleyin veya Yapay Zekâ Asistanı ile düşüncelerinizi düzenleyin!',
    noFilteredTasks: 'Bu filtreye veya aramaya uygun görev bulunamadı.',
    addFirstTask: 'İlk Görevi Ekle',
    tryAIAssistant: 'Yapay Zekâ Asistanı',

    // Toasts
    toastAdded: 'Görev başarıyla eklendi',
    toastUpdated: 'Görev güncellendi',
    toastDeleted: 'Görev silindi',
    toastCompleted: 'Tebrikler! Görev tamamlandı 🎉',
    toastIncompleted: 'Görev aktif listeye geri alındı',
    toastAIAdded: 'Yapay Zekâ ile düzenlenen {count} görev eklendi ✨',

    // Accessibility & UI
    themeLight: 'Sıcak Gündüz Modu',
    themeDark: 'Sakin Gece Modu',
    langArabic: 'العربية',
    langTurkish: 'Türkçe',
    today: 'Bugün',
  },
};

export const getTranslation = (lang: Language) => translations[lang];
