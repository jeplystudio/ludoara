import { 
  db, 
  collection, 
  addDoc, 
  onSnapshot, 
  getDocs, 
  where, 
  limit, 
  query, 
  updateDoc, 
  doc, 
  serverTimestamp, 
  getDoc, 
  deleteDoc,
  runTransaction
} from '../../firebase';
import { handleFirestoreError, OperationType } from './utils';

export const createRoomWithTransaction = async (userId: string, roomData: any, entryFee: number) => {
  try {
    return await runTransaction(db, async (transaction) => {
      const userRef = doc(db, 'users', userId);
      const userDoc = await transaction.get(userRef);
      
      let userData: any;
      if (!userDoc.exists()) {
        // Create a basic user document if it's missing
        const creator = roomData.players.find((p: any) => p.uid === userId);
        userData = {
          uid: userId,
          name: creator?.name || 'Player',
          displayName: creator?.name || 'Player',
          photoURL: creator?.photo || '',
          coins: 2000, // Initial coins
          diamonds: 50,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          isOnline: true
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }
      
      if (userData.coins < entryFee) throw new Error('Insufficient coins');
      
      const newRoomRef = doc(collection(db, 'rooms'));
      const finalRoomData = {
        ...roomData,
        createdAt: serverTimestamp(),
        status: 'waiting',
        playerUids: [userId]
      };
      
      transaction.set(newRoomRef, finalRoomData);
      transaction.update(userRef, { coins: userData.coins - entryFee });
      
      return { success: true, roomId: newRoomRef.id };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'rooms');
    throw error;
  }
};

export const updateRoomPlayers = async (roomId: string, players: any[]) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    const playerUids = players.map((p: any) => p.uid);
    return await updateDoc(roomRef, { players, playerUids });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
  }
};

export const joinRoomWithTransaction = async (roomId: string, userId: string, playerObject: any, entryFee: number) => {
  try {
    return await runTransaction(db, async (transaction) => {
      const roomRef = doc(db, 'rooms', roomId);
      const userRef = doc(db, 'users', userId);
      
      const roomDoc = await transaction.get(roomRef);
      const userDoc = await transaction.get(userRef);
      
      if (!roomDoc.exists()) throw new Error('Room not found');
      
      let userData: any;
      if (!userDoc.exists()) {
        // Create a basic user document if it's missing
        userData = {
          uid: userId,
          name: playerObject.name || 'Player',
          displayName: playerObject.name || 'Player',
          photoURL: playerObject.photo || '',
          coins: 2000, // Initial coins
          diamonds: 50,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          isOnline: true
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }
      
      const roomData = roomDoc.data();
      
      if (roomData.status !== 'waiting') throw new Error('Room is already in progress');
      if (roomData.players.length >= roomData.playerCount) throw new Error('Room is full');
      
      // Check if player is already in room by UID
      const playerIndex = roomData.players.findIndex((p: any) => p.uid === userId);
      if (playerIndex !== -1) {
        // Update player info (e.g., color might have changed in setup)
        const updatedPlayers = [...roomData.players];
        updatedPlayers[playerIndex] = { ...updatedPlayers[playerIndex], ...playerObject };
        
        transaction.update(roomRef, { players: updatedPlayers });
        return { success: true, updatedPlayers, alreadyInRoom: true };
      }
      
      if (userData.coins < entryFee) throw new Error('Insufficient coins');
      
      const updatedPlayers = [...roomData.players, playerObject];
      const updatedPlayerUids = [...(roomData.playerUids || []), userId];
      
      transaction.update(roomRef, { 
        players: updatedPlayers,
        playerUids: updatedPlayerUids
      });
      transaction.update(userRef, { coins: userData.coins - entryFee });
      
      return { success: true, updatedPlayers };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
    throw error;
  }
};

export const leaveRoomWithTransaction = async (roomId: string, userId: string, entryFee: number) => {
  try {
    return await runTransaction(db, async (transaction) => {
      const roomRef = doc(db, 'rooms', roomId);
      const userRef = doc(db, 'users', userId);
      
      const roomDoc = await transaction.get(roomRef);
      const userDoc = await transaction.get(userRef);
      
      if (!roomDoc.exists()) throw new Error('Room not found');
      
      let userData: any;
      if (!userDoc.exists()) {
        // Create a basic user document if it's missing
        userData = {
          uid: userId,
          name: 'Player',
          displayName: 'Player',
          photoURL: '',
          coins: 2000, // Initial coins
          diamonds: 50,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          isOnline: true
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }
      
      const roomData = roomDoc.data();
      
      if (roomData.status !== 'waiting') return { success: false, reason: 'Game already started' };
      
      const isPlayerInRoom = roomData.players.some((p: any) => p.uid === userId);
      if (!isPlayerInRoom) return { success: false, reason: 'Not in room' };
      
      const updatedPlayers = roomData.players.filter((p: any) => p.uid !== userId);
      const updatedPlayerUids = (roomData.playerUids || []).filter((id: string) => id !== userId);
      
      transaction.update(roomRef, { 
        players: updatedPlayers,
        playerUids: updatedPlayerUids
      });
      transaction.update(userRef, { coins: userData.coins + entryFee });
      
      return { success: true, updatedPlayers };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
    throw error;
  }
};

export const updateRoomStatus = async (roomId: string, status: string, extraUpdates: any = {}) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    const updates = { status, ...extraUpdates };
    if (status === 'playing' && !updates.startTime) {
      updates.startTime = serverTimestamp();
    }
    
    // If players are updated, also update playerUids
    if (updates.players) {
      updates.playerUids = updates.players.map((p: any) => p.uid);
    }
    
    return await updateDoc(roomRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
  }
};

export const updateRoomSettings = async (roomId: string, settings: any) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    return await updateDoc(roomRef, settings);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
  }
};

export const deleteRoom = async (roomId: string) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    return await deleteDoc(roomRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `rooms/${roomId}`);
  }
};

export const getRoomData = async (roomId: string) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    const roomDoc = await getDoc(roomRef);
    return roomDoc.exists() ? roomDoc.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `rooms/${roomId}`);
  }
};

export const subscribeToRoom = (roomId: string, callback: (data: any) => void, onError: (error: any) => void) => {
  const roomRef = doc(db, 'rooms', roomId);
  return onSnapshot(roomRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data());
    } else {
      callback(null);
    }
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, `rooms/${roomId}`);
    onError(error);
  });
};

export const findWaitingRooms = async (entryFee: number, playerCount: number) => {
  try {
    const q = query(
      collection(db, 'rooms'),
      where('status', '==', 'waiting'),
      where('entryFee', '==', entryFee),
      where('playerCount', '==', playerCount),
      limit(10)
    );
    return await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'rooms');
  }
};

export const findRoomByCode = async (code: string) => {
  try {
    const q = query(
      collection(db, 'rooms'),
      where('code', '==', code),
      where('status', '==', 'waiting'),
      limit(1)
    );
    return await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'rooms');
  }
};

export const forfeitPlayer = async (roomId: string, userId: string) => {
  try {
    return await runTransaction(db, async (transaction) => {
      const roomRef = doc(db, 'rooms', roomId);
      const roomDoc = await transaction.get(roomRef);
      
      if (!roomDoc.exists()) throw new Error('Room not found');
      const roomData = roomDoc.data();
      
      const updatedPlayers = roomData.players.map((p: any) => {
        if (p.uid === userId) {
          return { ...p, isForfeited: true, isOnline: false };
        }
        return p;
      });
      
      transaction.update(roomRef, { players: updatedPlayers });
      return { success: true };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
    throw error;
  }
};

export const payoutWinnerWithTransaction = async (roomId: string, userId: string, winAmount: number) => {
  try {
    return await runTransaction(db, async (transaction) => {
      const roomRef = doc(db, 'rooms', roomId);
      const userRef = doc(db, 'users', userId);
      
      const roomDoc = await transaction.get(roomRef);
      const userDoc = await transaction.get(userRef);
      
      if (!roomDoc.exists()) throw new Error('Room not found');
      
      let userData: any;
      if (!userDoc.exists()) {
        // Create a basic user document if it's missing
        userData = {
          uid: userId,
          name: 'Winner',
          displayName: 'Winner',
          photoURL: '',
          coins: 2000, // Initial coins
          diamonds: 50,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          isOnline: true
        };
        transaction.set(userRef, userData);
      } else {
        userData = userDoc.data();
      }
      
      const roomData = roomDoc.data();
      
      // Check if payout already happened for this room
      if (roomData.isPaidOut) return { success: false, reason: 'Already paid out' };
      if (roomData.status !== 'finished') throw new Error('Game not finished');
      
      transaction.update(roomRef, { isPaidOut: true });
      transaction.update(userRef, { coins: userData.coins + winAmount });
      
      return { success: true };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `rooms/${roomId}`);
    throw error;
  }
};

export const subscribeToRoomsInPlayingState = (roomCode: string, callback: (snapshot: any) => void, onError: (error: any) => void) => {
  const q = query(collection(db, 'rooms'), where('code', '==', roomCode), where('status', '==', 'playing'));
  return onSnapshot(q, callback, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'rooms');
    onError(error);
  });
};
