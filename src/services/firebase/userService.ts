import { 
  db, 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  limit, 
  updateDoc, 
  doc, 
  setDoc, 
  getDoc, 
  increment,
  serverTimestamp
} from '../../firebase';
import { handleFirestoreError, OperationType } from './utils';

export const subscribeToUserData = (userId: string, callback: (data: any) => void, onError: (error: any) => void) => {
  const userRef = doc(db, 'users', userId);
  return onSnapshot(userRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data());
    } else {
      callback(null);
    }
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, `users/${userId}`);
    onError(error);
  });
};

export const updateUserData = async (userId: string, data: any) => {
  try {
    const userRef = doc(db, 'users', userId);
    return await updateDoc(userRef, data);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
  }
};

export const setUserData = async (userId: string, data: any, options = { merge: true }) => {
  try {
    const userRef = doc(db, 'users', userId);
    return await setDoc(userRef, data, options);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${userId}`);
  }
};

export const getUserData = async (userId: string) => {
  try {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${userId}`);
  }
};

export const createUser = async (userId: string, data: any) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userData = {
      ...data,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
      isOnline: true
    };
    return await setDoc(userRef, userData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${userId}`);
  }
};

export const subscribeToLeaderboard = (callback: (data: any[]) => void, onError?: (error: any) => void) => {
  const q = query(collection(db, 'users'), orderBy('coins', 'desc'), limit(50));
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc, index) => ({
      id: doc.id,
      ...doc.data(),
      rank: index + 1
    }));
    callback(data);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'users');
    if (onError) onError(error);
  });
};

export const getIncrement = (amount: number) => increment(amount);
export const getServerTimestamp = () => serverTimestamp();

export const incrementUserCoins = (userId: string, amount: number) => {
  return updateUserData(userId, { coins: increment(amount) });
};

export const incrementUserDiamonds = (userId: string, amount: number) => {
  return updateUserData(userId, { diamonds: increment(amount) });
};
