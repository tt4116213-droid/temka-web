import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  User, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import toast from 'react-hot-toast';
import { handleFirestoreError, OperationType } from '../utils/firebaseErrorHandler';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);
        if (currentUser) {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (!userDoc.exists()) {
            await setDoc(userDocRef, {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName,
              photoURL: currentUser.photoURL,
              role: 'student',
              createdAt: serverTimestamp(),
            });
          } else {
            setIsAdmin(userDoc.data()?.role === 'admin');
          }
        } else {
          setIsAdmin(false);
        }
      } catch (error) {
        console.error('Auth state sync error:', error);
        // Don't throw here to avoid blocking the auth flow
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Амжилттай нэвтэрлээ!');
    } catch (error: any) {
      console.error('Google Login Error:', error.code, error.message);
      
      if (error.code === 'auth/operation-not-allowed') {
        toast.error('Firebase Console дээр Google-ээр нэвтрэхийг идэвхжүүлнэ үү.');
      } else if (error.code === 'auth/unauthorized-domain') {
        toast.error('Энэ домэйн бүртгэгдээгүй байна. Firebase Console -> Authentication -> Settings -> Authorized domains хэсэгт одоогийн хаягаа нэмнэ үү.');
      } else if (error.code === 'auth/popup-blocked') {
        toast.error('Нэвтрэх цонх хаагдсан байна. Browser-ийн тохиргооноос popup-ыг зөвшөөрнө үү.');
      } else if (error.code === 'auth/popup-closed-by-user') {
        toast('Нэвтрэх цонх хаагдлаа.', { icon: 'ℹ️' });
      } else if (error.code === 'auth/cancelled-popup-request') {
        console.warn('Popup request cancelled');
      } else if (error.code === 'auth/network-request-failed') {
        toast.error('Интернет холболтоо шалгана уу.');
      } else {
        toast.error('Нэвтрэхэд алдаа гарлаа: ' + (error.message || 'Тодорхойгүй алдаа'));
      }
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Амжилттай гарлаа!');
    } catch (error: any) {
      toast.error('Гарахад алдаа гарлаа');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout, isAdmin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
