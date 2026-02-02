
import React, { useState } from 'react';
import { Task } from '../types';
import { translations, Language } from '../i18n';
import { Plus, CheckCircle2, Circle, Trash2, Calendar, Flag, X } from 'lucide-react';

interface TasksListProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  lang: Language;
}

const TasksList: React.FC<TasksListProps> = ({ tasks, setTasks, lang }) => {
  const t = translations[lang];
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'Medium' as const });

  const toggleComplete = (id: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title,
      priority: newTask.priority,
      completed: false,
      dueDate: new Date().toISOString().split('T')[0]
    };
    setTasks([task, ...tasks]);
    setIsAdding(false);
    setNewTask({ title: '', priority: 'Medium' });
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'High': return 'text-rose-500 bg-rose-50';
      case 'Medium': return 'text-amber-500 bg-amber-50';
      case 'Low': return 'text-emerald-500 bg-emerald-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black text-slate-800 tracking-tight">{t.tasks} ({tasks.length})</h3>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 rounded-2xl text-white font-black hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
        >
          <Plus size={20} />
          <span>{t.addTask}</span>
        </button>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className={`group bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between transition-all hover:shadow-xl hover:shadow-slate-200/50 ${task.completed ? 'opacity-60' : ''}`}
          >
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => toggleComplete(task.id)}
                className={`transition-colors ${task.completed ? 'text-indigo-500' : 'text-slate-200 hover:text-indigo-400'}`}
              >
                {task.completed ? <CheckCircle2 size={28} /> : <Circle size={28} />}
              </button>
              <div>
                <h4 className={`font-black text-lg ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center space-x-4 mt-1">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <div className="flex items-center text-slate-400 text-xs font-bold">
                    <Calendar size={14} className="mr-1" />
                    {task.dueDate}
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => deleteTask(task.id)}
              className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900">{t.addTask}</h2>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">{t.taskTitle}</label>
                <input 
                  type="text" 
                  autoFocus
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">{t.priority}</label>
                <div className="flex gap-2">
                  {['Low', 'Medium', 'High'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setNewTask({...newTask, priority: p as any})}
                      className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest border transition-all ${
                        newTask.priority === p 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                        : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 px-6 py-4 text-slate-500 font-black hover:bg-slate-50 rounded-2xl"
                >
                  {t.cancel}
                </button>
                <button 
                  onClick={handleAddTask}
                  className="flex-1 px-6 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 active:scale-95 transition-all"
                >
                  {t.save}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksList;
