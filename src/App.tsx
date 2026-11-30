/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  Task,
  Language,
  Theme,
  NavigationTab,
  ToastMessage,
  Priority,
  Category,
} from './types';
import {
  loadTasksFromStorage,
  saveTasksToStorage,
  loadLanguageFromStorage,
  saveLanguageToStorage,
  loadThemeFromStorage,
  saveThemeToStorage,
  defaultArabicTasks,
  defaultTurkishTasks,
} from './utils/storage';
import { getTranslation } from './translations';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { TopBar } from './components/TopBar';
import { DashboardStats } from './components/DashboardStats';
import { TaskList } from './components/TaskList';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';
import { AIAssistantView } from './components/AIAssistantView';
import { TaskModal } from './components/TaskModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [language, setLanguage] = useState<Language>(() => loadLanguageFromStorage());
  const [theme, setTheme] = useState<Theme>(() => loadThemeFromStorage());
  const [tasks, setTasks] = useState<Task[]>(() => loadTasksFromStorage(loadLanguageFromStorage()));

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [isAIAssistantModalOpen, setIsAIAssistantModalOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');
  const [deleteModalTask, setDeleteModalTask] = useState<Task | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const t = getTranslation(language);

  // Sync Language and Direction on <html>
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    saveLanguageToStorage(language);
  }, [language]);

  // Sync Theme on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveThemeToStorage(theme);
  }, [theme]);

  // Save tasks on modification
  const updateTasks = useCallback((newTasks: Task[]) => {
    setTasks(newTasks);
    saveTasksToStorage(newTasks);
  }, []);

  // Toast dispatch
  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const handleDismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Language switch
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    if (tasks.length === 0) {
      const newDefaults = newLang === 'tr' ? defaultTurkishTasks : defaultArabicTasks;
      updateTasks(newDefaults);
    }
  };

  // Theme toggle
  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Toggle complete
  const handleToggleComplete = (id: string) => {
    const updated = tasks.map((task) => {
      if (task.id === id) {
        const nextCompleted = !task.completed;
        if (nextCompleted) {
          showToast(t.toastCompleted, 'success');
        } else {
          showToast(t.toastIncompleted, 'info');
        }
        return {
          ...task,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : undefined,
        };
      }
      return task;
    });
    updateTasks(updated);
  };

  // Save task from modal
  const handleSaveTask = (
    taskData: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed' | 'completedAt'> & { id?: string }
  ) => {
    if (taskData.id) {
      // Edit existing
      const updated = tasks.map((task) => {
        if (task.id === taskData.id) {
          return {
            ...task,
            ...taskData,
          };
        }
        return task;
      });
      updateTasks(updated);
      showToast(t.toastUpdated, 'success');
    } else {
      // Create new
      const newTask: Task = {
        id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        category: taskData.category,
        dueDate: taskData.dueDate,
        dueTime: taskData.dueTime,
        estimatedMinutes: taskData.estimatedMinutes,
        completed: false,
        createdAt: new Date().toISOString(),
        order: tasks.length + 1,
      };
      updateTasks([newTask, ...tasks]);
      showToast(t.toastAdded, 'success');
    }
  };

  // Delete task
  const handleConfirmDelete = (id: string) => {
    const updated = tasks.filter((task) => task.id !== id);
    updateTasks(updated);
    showToast(t.toastDeleted, 'info');
  };

  // Add tasks organized by AI Assistant
  const handleAddAITasks = (
    extracted: Array<{
      title: string;
      description?: string;
      priority: Priority;
      category: Category;
      dueTime?: string;
      estimatedMinutes?: number;
    }>
  ) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newItems: Task[] = extracted.map((item, idx) => ({
      id: `ai-task-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 5)}`,
      title: item.title,
      description: item.description,
      priority: item.priority,
      category: item.category,
      dueDate: todayStr,
      dueTime: item.dueTime,
      estimatedMinutes: item.estimatedMinutes,
      completed: false,
      createdAt: new Date().toISOString(),
      order: tasks.length + idx + 1,
    }));

    updateTasks([...newItems, ...tasks]);
    showToast(t.toastAIAdded.replace('{count}', String(newItems.length)), 'success');
  };

  // Reset Demo Tasks
  const handleResetDemo = () => {
    const sample = language === 'tr' ? defaultTurkishTasks : defaultArabicTasks;
    updateTasks(sample);
    showToast(t.toastDemoLoaded, 'success');
  };

  // Clear all tasks
  const handleClearAll = () => {
    updateTasks([]);
    showToast(t.toastAllCleared, 'info');
  };

  // Quick prompt from dashboard to AI Assistant tab
  const handleQuickAIOrganize = (text: string) => {
    setAiInitialPrompt(text);
    setCurrentTab('ai');
  };

  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F8F3EA] dark:bg-[#202322] text-[#302C29] dark:text-[#F4EEE5] flex transition-colors duration-200">
      
      {/* 1. Desktop SaaS Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        language={language}
        onOpenAddTask={() => {
          setTaskToEdit(null);
          setIsTaskModalOpen(true);
        }}
        pendingTasksCount={pendingCount}
        completionRate={completionPercentage}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-12">
        
        {/* Contextual Top Bar */}
        <TopBar
          currentTab={currentTab}
          language={language}
          onLanguageChange={handleLanguageChange}
          theme={theme}
          onThemeToggle={handleThemeToggle}
          onOpenAddTask={() => {
            setTaskToEdit(null);
            setIsTaskModalOpen(true);
          }}
        />

        {/* Viewport Router */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          
          {currentTab === 'dashboard' && (
            <DashboardStats
              tasks={tasks}
              language={language}
              onNavigateTab={setCurrentTab}
              onToggleComplete={handleToggleComplete}
              onOpenAddTask={() => {
                setTaskToEdit(null);
                setIsTaskModalOpen(true);
              }}
              onQuickAIOrganize={handleQuickAIOrganize}
            />
          )}

          {currentTab === 'tasks' && (
            <TaskList
              tasks={tasks}
              language={language}
              onToggleComplete={handleToggleComplete}
              onEdit={(task) => {
                setTaskToEdit(task);
                setIsTaskModalOpen(true);
              }}
              onDelete={(task) => setDeleteModalTask(task)}
              onOpenAddTask={() => {
                setTaskToEdit(null);
                setIsTaskModalOpen(true);
              }}
              onOpenAIAssistant={() => setCurrentTab('ai')}
            />
          )}

          {currentTab === 'ai' && (
            <AIAssistantView
              language={language}
              onAddTasks={handleAddAITasks}
              initialPrompt={aiInitialPrompt}
            />
          )}

          {currentTab === 'analytics' && (
            <AnalyticsView
              tasks={tasks}
              language={language}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsView
              language={language}
              onLanguageChange={handleLanguageChange}
              theme={theme}
              onThemeToggle={handleThemeToggle}
              onResetDemo={handleResetDemo}
              onClearAll={handleClearAll}
              tasksCount={tasks.length}
            />
          )}

        </main>

      </div>

      {/* 3. Mobile Bottom Navigation Bar */}
      <MobileNav
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        language={language}
        pendingTasksCount={pendingCount}
      />

      {/* 4. Modals */}
      <TaskModal
        isOpen={isTaskModalOpen}
        language={language}
        taskToEdit={taskToEdit}
        onClose={() => {
          setIsTaskModalOpen(false);
          setTaskToEdit(null);
        }}
        onSave={handleSaveTask}
      />

      <AIAssistantModal
        isOpen={isAIAssistantModalOpen}
        language={language}
        onClose={() => setIsAIAssistantModalOpen(false)}
        onAddTasks={handleAddAITasks}
      />

      <DeleteConfirmModal
        isOpen={deleteModalTask !== null}
        task={deleteModalTask}
        language={language}
        onClose={() => setDeleteModalTask(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* 5. Toast Feedback Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}
