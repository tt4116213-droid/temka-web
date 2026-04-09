import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { LogIn, Mail, Lock, Chrome, ArrowRight, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { auth } from '../firebase/config';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendEmailVerification, signOut, sendPasswordResetEmail } from 'firebase/auth';

export default function Login() {
  const { loginWithGoogle } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error('Нууц үг сэргээх имэйл хаягаа оруулна уу.');
      return;
    }
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Нууц үг сэргээх холбоос таны имэйл рүү илгээгдлээ.');
    } catch (error: any) {
      console.error('Reset Error:', error.code);
      if (error.code === 'auth/user-not-found') {
        toast.error('Энэ имэйл хаяг бүртгэлгүй байна.');
      } else if (error.code === 'auth/too-many-requests') {
        toast.error('Хэт олон удаа хүсэлт илгээлээ. Түр хүлээгээд дахин оролдоно уу.');
      } else {
        toast.error('Алдаа гарлаа: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // Force a refresh of the user object to get the latest emailVerified status
        await userCredential.user.reload();
        const updatedUser = auth.currentUser;

        if (updatedUser && !updatedUser.emailVerified) {
          await sendEmailVerification(updatedUser);
          await signOut(auth);
          toast.error('Та имэйл хаягаа баталгаажуулна уу. Баталгаажуулах имэйлийг таны хаяг руу дахин илгээлээ. (Spam хавтсаа шалгаарай)');
          return;
        }
        toast.success('Амжилттай нэвтэрлээ!');
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        await sendEmailVerification(userCredential.user);
        await signOut(auth);
        toast.success('Бүртгэл амжилттай! Таны имэйл рүү баталгаажуулах холбоос илгээлээ. Имэйлээ шалгаад баталгаажуулсны дараа нэвтэрнэ үү.');
        setIsLogin(true);
      }
    } catch (error: any) {
      console.error('Auth Error:', error.code, error.message);
      
      const errorCode = error.code;
      
      switch (errorCode) {
        case 'auth/operation-not-allowed':
          toast.error('Нэвтрэх арга идэвхжээгүй байна. Админтай холбогдоно уу.');
          break;
        case 'auth/invalid-credential':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          toast.error('Имэйл эсвэл нууц үг буруу байна. Дахин оролдоно уу.');
          break;
        case 'auth/email-already-in-use':
          toast.error('Энэ имэйл хаяг аль хэдийн бүртгэгдсэн байна. Та шууд нэвтэрч орно уу.');
          setIsLogin(true); // Switch to login mode automatically
          break;
        case 'auth/weak-password':
          toast.error('Нууц үг хэтэрхий богино байна (хамгийн багадаа 6 тэмдэгт).');
          break;
        case 'auth/too-many-requests':
          toast.error('Хэт олон удаа оролдлоо. Түр хүлээгээд дахин оролдоно уу.');
          break;
        case 'auth/user-disabled':
          toast.error('Энэ бүртгэл идэвхгүй болсон байна.');
          break;
        default:
          toast.error('Алдаа гарлаа: ' + (error.message || 'Тодорхойгүй алдаа'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await loginWithGoogle();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50/50 px-4">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100"
        >
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20 rotate-6">
              <span className="text-white font-bold text-3xl">K</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Тавтай морил' : 'Бүртгүүлэх'}
            </h2>
            <p className="text-gray-500">
              {isLogin ? 'Нэвтрэх хэсэг' : 'Шинэ хэрэглэгч болох'}
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-4 px-6 bg-white border-2 border-gray-100 rounded-2xl font-bold text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-3 group disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
              ) : (
                <>
                  <Chrome className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                  <span>Google-ээр нэвтрэх</span>
                </>
              )}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-400 font-medium">Эсвэл</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="relative group">
                  <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Бүтэн нэр"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                    required
                  />
                </div>
              )}
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="email"
                  placeholder="Имэйл хаяг"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                  required
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="password"
                  placeholder="Нууц үг"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                  required
                />
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-blue-600 hover:underline font-medium"
                  >
                    Нууц үг мартсан?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center group disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isLogin ? 'Нэвтрэх' : 'Бүртгүүлэх'}</span>
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-500 hover:text-blue-600 font-medium transition-colors"
            >
              {isLogin ? 'Шинэ хэрэглэгч үү? Бүртгүүлэх' : 'Бүртгэлтэй юу? Нэвтрэх'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
