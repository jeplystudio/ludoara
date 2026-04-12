import { collection, addDoc, doc, updateDoc, getDoc, db } from '../firebase';
import { PlayerColor } from '../utils/colorMapping';
import { handleFirestoreError, OperationType } from './firebaseService';

export const createRoom = async (hostId: string, hostName: string, mode: string, amount: number) => {
  try {
    const roomRef = await addDoc(collection(db, 'rooms'), {
      hostId,
      hostName,
      mode,
      amount,
      status: 'waiting',
      players: [
        { id: hostId, name: hostName, color: 'red', isReady: true }
      ],
      turn: 'red',
      diceValue: 1,
      tokenPositions: {
        red: [-1, -1, -1, -1],
        yellow: [-1, -1, -1, -1],
        green: [-1, -1, -1, -1],
        blue: [-1, -1, -1, -1]
      },
      messages: [],
      createdAt: new Date().toISOString()
    });
    return roomRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'rooms');
    return null;
  }
};

export const joinRoom = async (roomId: string, userId: string, userName: string) => {
  const roomRef = doc(db, 'rooms', roomId);
  const roomSnap = await getDoc(roomRef);
  
  if (roomSnap.exists()) {
    const data = roomSnap.data();
    if (data.players.length < 4) {
      const colors: PlayerColor[] = ['red', 'yellow', 'blue', 'green'];
      const usedColors = data.players.map((p: any) => p.color);
      const availableColor = colors.find(c => !usedColors.includes(c)) || 'red';
      
      await updateDoc(roomRef, {
        players: [...data.players, { id: userId, name: userName, color: availableColor, isReady: true }]
      });
      return true;
    }
  }
  return false;
};
