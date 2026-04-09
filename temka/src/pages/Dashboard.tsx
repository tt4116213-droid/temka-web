import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { Calendar, Clock, User, Mail, Edit, ArrowRight, CreditCard, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/utils/cn';
import { handleFirestoreError, OperationType } from '../utils/firebaseErrorHandler';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchSchedule = async () => {
        const path = `schedules/${user.uid}`;
        try {
          const docRef = doc(db, 'schedules', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setSchedule(docSnap.data().selectedTimes || []);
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

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#f8fafc] px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Profile Card */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-10 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 backdrop-blur-xl"
            >
              <div className="flex flex-col items-center text-center mb-10">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                  <div className="relative w-28 h-28 rounded-[1.8rem] bg-white p-1 shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full rounded-[1.4rem] bg-gray-50 flex items-center justify-center overflow-hidden">
                      {user?.photoURL ? (
                        <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-14 h-14 text-blue-600" />
                      )}
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-1">{user?.displayName || 'Хэрэглэгч'}</h2>
                <p className="text-gray-500 flex items-center justify-center text-sm font-medium">
                  <Mail className="w-4 h-4 mr-2 text-blue-500" />
                  {user?.email}
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-blue-50/50 rounded-3xl border border-blue-100/50 flex items-center justify-between group hover:bg-blue-50 transition-colors duration-300">
                  <div className="flex items-center text-blue-700 font-bold">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span>Төлөв</span>
                  </div>
                  <span className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                    Идэвхтэй
                  </span>
                </div>
                <div className="p-5 bg-purple-50/50 rounded-3xl border border-purple-100/50 flex items-center justify-between group hover:bg-purple-50 transition-colors duration-300">
                  <div className="flex items-center text-purple-700 font-bold">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span>Сургалт</span>
                  </div>
                  <span className="px-4 py-1.5 bg-purple-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-500/20">
                    Эхлэн
                  </span>
                </div>
              </div>
            </motion.div>

            <Link
              to="/payment"
              className="block p-10 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[3rem] shadow-2xl shadow-black/10 text-white group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                    <CreditCard className="w-7 h-7" />
                  </div>
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">Төлбөр төлөх</h3>
                <p className="text-gray-400 leading-relaxed">
                  Сургалтын төлбөрөө төлж, хуваариа баталгаажуулна уу.
                </p>
              </div>
            </Link>
          </div>

          {/* Schedule Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 backdrop-blur-xl h-full"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 flex items-center tracking-tight">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mr-4 text-blue-600 shadow-sm border border-blue-100">
                      <Clock className="w-6 h-6" />
                    </div>
                    Хичээлийн хуваарь
                  </h3>
                </div>
                <div className="flex items-center space-x-3">
                  <Link
                    to="/schedule"
                    className="px-6 py-3 bg-gray-50 text-gray-900 hover:bg-blue-600 hover:text-white rounded-2xl transition-all duration-500 flex items-center font-bold text-sm shadow-sm hover:shadow-xl hover:shadow-blue-500/20"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Засах
                  </Link>
                </div>
              </div>

              {schedule.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="dashboard-schedule-container">
                  {schedule.map((slot, idx) => {
                    const [day, time] = slot.split('-');
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="p-8 bg-gray-50/50 rounded-[2rem] border border-gray-100 flex items-center justify-between group hover:bg-white hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
                      >
                        <div>
                          <div className="text-xs text-blue-600 font-black uppercase tracking-widest mb-2">{day}</div>
                          <div className="text-2xl font-bold text-gray-900 tracking-tight">{time}</div>
                        </div>
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-gray-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 group-hover:rotate-12">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center mb-8 border border-gray-100 shadow-inner">
                    <Calendar className="w-12 h-12 text-gray-300" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">Хуваарь сонгоогүй байна</h4>
                  <p className="text-gray-500 mb-10 max-w-xs leading-relaxed">
                    Та одоогоор хичээлийн хуваарь сонгоогүй байна. Хуваарь сонгох товчийг дарж эхэлнэ үү.
                  </p>
                  <Link
                    to="/schedule"
                    className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:scale-105 active:scale-95"
                  >
                    Хуваарь сонгох
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
