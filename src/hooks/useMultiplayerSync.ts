import { useEffect, useState, useCallback } from 'react';
import { doc, db, onSnapshot, updateDoc, arrayUnion, arrayRemove } from '../firebase';
import { PlayerColor } from '../utils/colorMapping';
import { handleFirestoreError, OperationType } from '../services/firebaseService';

export const useMultiplayerSync = (roomId: string | null, userId: string | null) => {
  const [roomData, setRoomData] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    if (!roomId) return;

    const roomRef = doc(db, 'rooms', roomId);
    const unsubscribe = onSnapshot(roomRef, (docSnap) => {
      if (docSnap.exists()) {
        setRoomData(docSnap.data());
      }
    });

    return () => unsubscribe();
  }, [roomId]);

  const updateGameState = useCallback(async (newState: any) => {
    if (!roomId) return;
    const roomRef = doc(db, 'rooms', roomId);
    try {
      await updateDoc(roomRef, newState);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
    }
  }, [roomId]);

  const sendMessage = useCallback(async (message: string, senderName: string) => {
    if (!roomId || !userId) return;
    const roomRef = doc(db, 'rooms', roomId);
    const msg = {
      id: Math.random().toString(36).substr(2, 9),
      text: message,
      senderId: userId,
      senderName,
      timestamp: new Date().toISOString()
    };
    try {
      await updateDoc(roomRef, {
        messages: arrayUnion(msg)
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
    }
  }, [roomId, userId]);

  return { roomData, messages, updateGameState, sendMessage };
};
