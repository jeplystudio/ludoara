import { useState, useEffect } from 'react';
import { 
  db, 
  collection, 
  onSnapshot, 
  orderBy, 
  limit, 
  query, 
  User as FirebaseUser 
} from '../firebase';
import { AVATARS } from '../constants';

export function useLeaderboard(user: FirebaseUser | null) {
  const [leaderboardData, setLeaderboardData] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('coins', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc, index) => ({
        id: doc.id,
        name: doc.data().displayName || 'Player',
        coins: doc.data().coins || 0,
        photo: doc.data().customAvatar || doc.data().photoURL || AVATARS.male[0],
        rank: index + 1,
        isMe: doc.id === user?.uid
      }));
      setLeaderboardData(data);
    });
    return () => unsubscribe();
  }, [user]);

  return { leaderboardData };
}
