import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import ScheduleGrid from '../components/ScheduleGrid';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Info, CheckCircle2, Download, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../utils/firebaseErrorHandler';
import * as XLSX from 'xlsx';

export default function Schedule() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initialSelected, setInitialSelected] = useState<string[]>([]);

  const [scriptConfigured, setScriptConfigured] = useState(true);

  useEffect(() => {
    const SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;
    if (!SCRIPT_URL || !SCRIPT_URL.startsWith('https://script.google.com')) {
      setScriptConfigured(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      const fetchSchedule = async () => {
        const path = `schedules/${user.uid}`;
        try {
          const docRef = doc(db, 'schedules', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setInitialSelected(docSnap.data().selectedTimes || []);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, path);
        } finally {
          setLoading(false);
        }
      };
      fetchSchedule();
    }
  }, [user]);

  const handleSave = async (selected: string[]) => {
    if (!user) return;
    setSaving(true);
    const path = `schedules/${user.uid}`;
    try {
      const scheduleData = {
        uid: user.uid,
        email: user.email,
        selectedTimes: selected,
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'schedules', user.uid), scheduleData);
      
      // Integration with Google Apps Script
      try {
        const SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;
        if (SCRIPT_URL && SCRIPT_URL.startsWith('https://script.google.com')) {
          await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: user.email,
              schedule: selected.join(', '),
              date: new Date().toLocaleString(),
            }),
          });
          console.log('Apps Script notification sent successfully');
        } else {
          console.warn('Apps Script URL is not configured or invalid. Please set VITE_APPS_SCRIPT_URL in Secrets.');
        }
      } catch (e) {
        console.error('Apps Script integration failed:', e);
      }

      toast.success('Хуваарь амжилттай хадгалагдлаа!');
      navigate('/dashboard');
    } catch (error: any) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSaving(false);
    }
  };

  const exportToExcel = () => {
    if (initialSelected.length === 0) {
      toast.error('Сонгосон цаг байхгүй байна.');
      return;
    }

    const data = initialSelected.map(time => {
      const [day, hour] = time.split('-');
      return {
        'Өдөр': day,
        'Цаг': hour,
        'Сурагч': user?.displayName || user?.email
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Хуваарь");
    XLSX.writeFile(workbook, `Schedule_${user?.displayName || 'User'}.xlsx`);
    toast.success('Excel файл татаж авлаа!');
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50/50 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Хичээлийн хуваарь</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Та өөрийн боломжит цагуудыг сонгосноор бид танд тохирох ангийг санал болгох болно.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2" id="schedule-grid-container">
            <ScheduleGrid 
              initialSelected={initialSelected} 
              onSave={handleSave} 
              isSaving={saving} 
            />
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Info className="w-6 h-6 mr-2 text-blue-600" />
                Санамж
              </h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Хичээл 7 хоногт 3 удаа орно.',
                  'Нэг хичээл 90 минут үргэлжилнэ.',
                  'Та сонгосон цагаа дараа нь өөрчлөх боломжтой.',
                  'Төлбөр төлсний дараа хуваарь баталгаажна.'
                ].map((text, i) => (
                  <li key={i} className="flex items-start text-gray-600 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 mr-3 text-green-500 shrink-0 mt-0.5" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                {!scriptConfigured && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl mb-4">
                    <p className="text-sm text-amber-700 font-medium flex items-start">
                      <AlertCircle className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                      Имэйл мэдэгдэл идэвхжээгүй байна. Secrets хэсэгт VITE_APPS_SCRIPT_URL-ыг тохируулна уу.
                    </p>
                  </div>
                )}
                <button
                  onClick={exportToExcel}
                  className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl font-bold border-2 border-dashed border-gray-200 transition-all flex items-center justify-center group"
                >
                  <FileSpreadsheet className="w-5 h-5 mr-2 text-green-600 group-hover:scale-110 transition-transform" />
                  Excel-ээр татах
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Миний сонголт</h3>
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold">
                  {initialSelected.length} цаг
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {initialSelected.length > 0 ? (
                  initialSelected.map((time, i) => (
                    <span key={i} className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium border border-gray-100">
                      {time}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm italic">Цаг сонгоогүй байна...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

