import { onAuthStateChanged } from 'firebase/auth';
import {
  doc,
  onSnapshot,
  setDoc
} from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import { auth, db } from '../constants/firebaseConfig';
import { INITIAL_INVENTORY } from '../constants/theme';
import { AppState } from '../constants/types';

const INITIAL_STATE: AppState = {
  inventory: INITIAL_INVENTORY,
  borrowed: [],
  totalIncome: 0,
  totalBorrowedEver: 0,
  nextId: 6,
  nextBorrowId: 1,
};

export function useStorage() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [loaded, setLoaded] = useState(false);
  const [uid, setUid] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUid(firebaseUser.uid);
      } else {
        setUid(null);
        setState(INITIAL_STATE);
        setLoaded(true);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!uid) return;
    const docRef = doc(db, 'libraries', uid);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setState(docSnap.data() as AppState);
      } else {
        setDoc(docRef, INITIAL_STATE);
        setState(INITIAL_STATE);
      }
      setLoaded(true);
    });
    return () => unsubscribe();
  }, [uid]);

  const updateState = useCallback(
    (updater: (prev: AppState) => AppState) => {
      setState((prev) => {
        const next = updater(prev);
        if (uid) {
          const docRef = doc(db, 'libraries', uid);
          setDoc(docRef, next);
        }
        return next;
      });
    },
    [uid]
  );

  return { state, loaded, updateState };
}