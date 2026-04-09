import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Calendar as CalendarIcon, Clock, Save, AlertCircle } from 'lucide-react';
import { cn } from '@/src/utils/cn';

const DAYS = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'];
const TIMES = ['10:00', '14:00', '18:00'];

interface ScheduleGridProps {
  initialSelected?: string[];
  onSave: (selected: string[]) => Promise<void>;
  isSaving?: boolean;
}

export default function ScheduleGrid({ initialSelected = [], onSave, isSaving }: ScheduleGridProps) {
  const [selected, setSelected] = useState<string[]>(initialSelected);

  useEffect(() => {
    setSelected(initialSelected);
  }, [initialSelected]);

  const toggleSlot = (day: string, time: string) => {
    const slotId = `${day}-${time}`;
    setSelected(prev => 
      prev.includes(slotId) 
        ? prev.filter(s => s !== slotId) 
        : [...prev, slotId]
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
      <div className="p-8 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <CalendarIcon className="w-6 h-6 mr-2 text-blue-600" />
            Хичээлийн хуваарь сонгох
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>Улаанбаатар цагаар (GMT+8)</span>
          </div>
        </div>
        <p className="text-gray-600">
          Өөрт тохиромжтой цагуудыг сонгоно уу. Та олон цаг сонгох боломжтой.
        </p>
      </div>

      <div className="p-8 overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-8 gap-4 mb-4">
            <div className="h-12" /> {/* Empty corner */}
            {DAYS.map(day => (
              <div key={day} className="h-12 flex items-center justify-center font-bold text-gray-700">
                {day}
              </div>
            ))}
          </div>

          {TIMES.map(time => (
            <div key={time} className="grid grid-cols-8 gap-4 mb-4">
              <div className="h-20 flex items-center justify-center font-bold text-blue-600 bg-blue-50 rounded-2xl">
                {time}
              </div>
              {DAYS.map(day => {
                const slotId = `${day}-${time}`;
                const isSelected = selected.includes(slotId);
                return (
                  <motion.button
                    key={slotId}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleSlot(day, time)}
                    className={cn(
                      "h-20 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center relative group overflow-hidden",
                      isSelected
                        ? "bg-gradient-to-br from-blue-500 to-purple-600 border-transparent text-white shadow-lg shadow-blue-500/20"
                        : "bg-white border-gray-100 hover:border-blue-200 text-gray-400 hover:text-blue-500"
                    )}
                  >
                    {isSelected ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-blue-300 transition-colors" />
                    )}
                    <span className="text-[10px] mt-1 uppercase font-bold tracking-wider opacity-60">
                      {isSelected ? 'Сонгосон' : 'Сул'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center text-sm text-gray-500">
          <AlertCircle className="w-4 h-4 mr-2 text-blue-500" />
          <span>Нийт {selected.length} цаг сонгогдсон байна.</span>
        </div>
        <button
          onClick={() => onSave(selected)}
          disabled={isSaving || selected.length === 0}
          className={cn(
            "w-full sm:w-auto px-10 py-4 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 flex items-center justify-center space-x-2",
            isSaving || selected.length === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-blue-500/40 hover:scale-105"
          )}
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Хуваарь хадгалах</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
