import React, { useState, useMemo } from 'react';
import { Search, Plus, Sparkles, SlidersHorizontal, Inbox, ArrowDownWideNarrow, Flame } from 'lucide-react';
import { Task, Language, FilterType, SortType } from '../types';
import { getTranslation } from '../translations';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  language: Language;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onOpenAddTask: () => void;
  onOpenAIAssistant: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  language,
  onToggleComplete,
  onEdit,
  onDelete,
  onOpenAddTask,
  onOpenAIAssistant,
}) => {
  const t = getTranslation(language);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  // Default to priority sorting as requested
  const [sortBy, setSortBy] = useState<SortType>('priority');

  const priorityWeights: Record<string, number> = { high: 1, medium: 2, low: 3 };

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by tab
    if (filter === 'active') {
      result = result.filter((task) => !task.completed);
    } else if (filter === 'completed') {
      result = result.filter((task) => task.completed);
    } else if (filter === 'high_priority') {
      result = result.filter((task) => task.priority === 'high');
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          (task.description && task.description.toLowerCase().includes(q))
      );
    }

    // Sort by priority (default or explicit): Active tasks first, then High -> Medium -> Low
    if (sortBy === 'priority' || sortBy === 'default') {
      result.sort((a, b) => {
        // Active tasks first
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        // Then by priority: high (1) -> medium (2) -> low (3)
        const pA = priorityWeights[a.priority] || 2;
        const pB = priorityWeights[b.priority] || 2;
        if (pA !== pB) {
          return pA - pB;
        }
        // Tie-breaker: by time or order
        return a.order - b.order;
      });
    } else if (sortBy === 'time') {
      result.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return (a.dueTime || '99:99').localeCompare(b.dueTime || '99:99');
      });
    } else if (sortBy === 'title') {
      result.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return a.title.localeCompare(b.title);
      });
    }

    return result;
  }, [tasks, filter, searchQuery, sortBy]);

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const highPriorityCount = tasks.filter((t) => t.priority === 'high').length;

  return (
    <div className="space-y-6">
      
      {/* Controls Bar: Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-2 bg-[#FFFFFF] dark:bg-[#2C3230] rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs">
        
        {/* Interactive Filter Segmented Control */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F3EA] dark:bg-[#202322] rounded-xl overflow-x-auto">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              filter === 'all'
                ? 'bg-[#FFFFFF] dark:bg-[#2C3230] text-[#302C29] dark:text-[#F4EEE5] shadow-xs'
                : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
            }`}
          >
            {t.filterAll} ({tasks.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('active')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              filter === 'active'
                ? 'bg-[#FFFFFF] dark:bg-[#2C3230] text-[#302C29] dark:text-[#F4EEE5] shadow-xs'
                : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
            }`}
          >
            {t.filterActive} ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              filter === 'completed'
                ? 'bg-[#FFFFFF] dark:bg-[#2C3230] text-[#302C29] dark:text-[#F4EEE5] shadow-xs'
                : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
            }`}
          >
            {t.filterCompleted} ({completedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('high_priority')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              filter === 'high_priority'
                ? 'bg-[#FFFFFF] dark:bg-[#2C3230] text-[#302C29] dark:text-[#F4EEE5] shadow-xs'
                : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
            }`}
          >
            {t.filterHighPriority} ({highPriorityCount})
          </button>
        </div>

        {/* Search, Sort Dropdown & Quick Priority Sort Button */}
        <div className="flex flex-wrap items-center gap-2 px-1">
          {/* Quick Priority Button */}
          <button
            type="button"
            onClick={() => setSortBy('priority')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              sortBy === 'priority' || sortBy === 'default'
                ? 'bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] text-[#B85C43] dark:text-[#E58C6D] border-[#B85C43]/40 shadow-xs'
                : 'bg-[#F8F3EA] dark:bg-[#202322] text-[#79716B] dark:text-[#A8A196] border-[#E8E0D2] dark:border-[#3A4340] hover:text-[#302C29]'
            }`}
            title={t.sortPriority}
          >
            <Flame className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.priority}</span>
          </button>

          {/* Search Input */}
          <div className="relative flex-1 sm:w-52">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 text-[#9C948B] start-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full ps-9 pe-3 py-1.5 text-xs sm:text-sm bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] placeholder-[#9C948B] focus:outline-none focus:ring-2 focus:ring-[#B85C43]"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="ps-2.5 pe-7 py-1.5 text-xs font-bold bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] focus:outline-none focus:ring-2 focus:ring-[#B85C43] cursor-pointer appearance-none"
              aria-label={t.sortBy}
            >
              <option value="priority">{t.sortPriority}</option>
              <option value="time">{t.sortTime}</option>
              <option value="title">{t.sortTitle}</option>
              <option value="default">{t.sortDefault}</option>
            </select>
            <SlidersHorizontal className="w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 end-2 text-[#9C948B] pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Task Items List */}
      {filteredTasks.length > 0 ? (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              language={language}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-8 sm:p-12 text-center bg-[#FFFFFF] dark:bg-[#2C3230] rounded-2xl border border-dashed border-[#E8E0D2] dark:border-[#3A4340]">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F8F3EA] dark:bg-[#202322] flex items-center justify-center text-[#B85C43] dark:text-[#E58C6D]">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#302C29] dark:text-[#F4EEE5]">
            {searchQuery || filter !== 'all' ? t.noFilteredTasks : t.noTasksTitle}
          </h3>
          <p className="text-sm text-[#79716B] dark:text-[#A8A196] max-w-md mx-auto mt-1 mb-6">
            {searchQuery || filter !== 'all' ? '' : t.noTasksDesc}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenAddTask}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{t.addFirstTask}</span>
            </button>
            <button
              onClick={onOpenAIAssistant}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl text-[#302C29] dark:text-[#F4EEE5] bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] hover:border-[#B85C43] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#E0A044]" />
              <span>{t.tryAIAssistant}</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
