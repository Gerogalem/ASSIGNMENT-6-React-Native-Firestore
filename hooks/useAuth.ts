import {
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import { auth, db } from '../constants/firebaseConfig';

export interface User {
  uid: string;
  fullName: string;
  email: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const docRef = doc(db, 'users', firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUser({
            uid: firebaseUser.uid,
            fullName: docSnap.data().fullName,
            email: firebaseUser.email ?? '',
          });
        } else {
          setUser({
            uid: firebaseUser.uid,
            fullName: firebaseUser.displayName ?? '',
            email: firebaseUser.email ?? '',
          });
        }
      } else {
        setUser(null);
      }
      setLoaded(true);
    });
    return () => unsubscribe();
  }, []);

  const register = useCallback(async (
    fullName: string,
    email: string,
    password: string
  ): Promise<string | null> => {
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: fullName });
      await setDoc(doc(db, 'users', credential.user.uid), {
        fullName,
        email,
        createdAt: new Date().toISOString(),
      });
      return null;
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') return 'An account with this email already exists.';
      if (error.code === 'auth/invalid-email') return 'Invalid email address.';
      if (error.code === 'auth/weak-password') return 'Password must be at least 6 characters.';
      return error.message ?? 'Registration failed.';
    }
  }, []);

  const signIn = useCallback(async (
    email: string,
    password: string
  ): Promise<string | null> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return null;
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') return 'No account found with this email.';
      if (error.code === 'auth/wrong-password') return 'Incorrect password.';
      if (error.code === 'auth/invalid-email') return 'Invalid email address.';
      if (error.code === 'auth/invalid-credential') return 'Invalid email or password.';
      return error.message ?? 'Sign in failed.';
    }
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
  }, []);

  return { user, loaded, register, signIn, signOut };
}