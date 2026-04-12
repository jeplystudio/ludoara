import { useState, useEffect, useRef } from 'react';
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
  User as FirebaseUser
} from '../firebase';
import { AVATARS } from '../constants';

export function useGameRoom(user: FirebaseUser | null, userName: string, userPhoto: string | null, userCoins: number) {
  const [roomId, setRoomId] = useState<string | null>(null);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [roomData, setRoomData] = useState<any | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchingTime, setSearchingTime] = useState(0);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [isGameActive, setIsGameActive] = useState(false);
  const [userColor, setUserColor] = useState<'red' | 'blue' | 'yellow' | 'green'>('red');

  const isSearchingRef = useRef(isSearching);
  useEffect(() => {
    isSearchingRef.current = isSearching;
  }, [isSearching]);

  useEffect(() => {
    let timer: any;
    if (isSearching) {
      timer = setInterval(() => {
        setSearchingTime(prev => prev + 1);
      }, 1000);
    } else {
      setSearchingTime(0);
    }
    return () => clearInterval(timer);
  }, [isSearching]);

  useEffect(() => {
    if (roomId) {
      const unsubscribe = onSnapshot(doc(db, 'rooms', roomId), (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setRoomData(data);
          
          if (data.status === 'playing' && !isGameActive) {
            setIsGameActive(true);
          }
        } else {
          setRoomId(null);
          setRoomCode(null);
          setRoomData(null);
          setIsGameActive(false);
          setSetupError("ROOM HAS BEEN CLOSED BY HOST");
        }
      });
      return () => unsubscribe();
    }
  }, [roomId, isGameActive]);

  const handleGlobalArenaMatch = async (playerCount: number, selectedAmount: number) => {
    if (userCoins < selectedAmount) {
      setSetupError("NOT ENOUGH COINS");
      return;
    }
    setIsSearching(true);
    setSetupError(null);
    setSearchingTime(0);
    
    const currentUserId = user?.uid || localStorage.getItem('ludoara_guest_id');
    const currentUserName = userName || 'Player';
    const currentUserPhoto = userPhoto || AVATARS.male[0];

    const timeout = 10000;
    const startTime = Date.now();
    let createdRoomId: string | null = null;

    try {
      const q = query(
        collection(db, 'rooms'),
        where('status', '==', 'waiting'),
        where('entryFee', '==', selectedAmount),
        where('playerCount', '==', playerCount),
        limit(10)
      );

      const querySnapshot = await getDocs(q);
      let joined = false;

      if (!querySnapshot.empty) {
        for (const roomDoc of querySnapshot.docs) {
          const roomData = roomDoc.data();
          if (roomData.status === 'waiting' && roomData.players.length < playerCount) {
            const colors: ('red' | 'blue' | 'yellow' | 'green')[] = ['red', 'blue', 'yellow', 'green'];
            const usedColors = roomData.players.map((p: any) => p.color);
            const assignedColor = colors.find(c => !usedColors.includes(c)) || colors[roomData.players.length % 4];
            
            const newPlayer = {
              id: currentUserId,
              uid: currentUserId,
              name: currentUserName,
              photo: currentUserPhoto,
              color: assignedColor
            };

            const updatedPlayers = [...roomData.players, newPlayer];
            const updatedPlayerUids = updatedPlayers.map((p: any) => p.uid);
            await updateDoc(roomDoc.ref, {
              players: updatedPlayers,
              playerUids: updatedPlayerUids,
              status: updatedPlayers.length === playerCount ? 'playing' : 'waiting'
            });

            setUserColor(assignedColor);
            setRoomId(roomDoc.id);
            setRoomCode(roomData.code);
            setRoomData({ ...roomData, players: updatedPlayers });
            setIsGameActive(true);
            setIsSearching(false);
            joined = true;
            break;
          }
        }
      }

      if (joined) return;

      const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const colors: ('red' | 'blue' | 'yellow' | 'green')[] = ['red', 'blue', 'yellow', 'green'];
      const assignedColor = colors[0];
      setUserColor(assignedColor);

      const newRoom = {
        code: roomCode,
        creatorId: currentUserId,
        playerUids: [currentUserId],
        entryFee: selectedAmount,
        playerCount: playerCount,
        status: 'waiting',
        players: [{
          id: currentUserId,
          uid: currentUserId,
          name: currentUserName,
          photo: currentUserPhoto,
          color: assignedColor
        }],
        createdAt: serverTimestamp(),
        turn: 0,
        diceValue: null,
        isDiceRolling: false,
        lastMove: null,
        winners: []
      };

      const docRef = await addDoc(collection(db, 'rooms'), newRoom);
      createdRoomId = docRef.id;
      setRoomId(createdRoomId);
      setRoomCode(roomCode);

      const unsub = onSnapshot(docRef, async (snapshot) => {
        if (!snapshot.exists() || !isSearchingRef.current) {
          unsub();
          return;
        }

        const data = snapshot.data();
        setRoomData(data);

        if (data.players.length === playerCount) {
          unsub();
          setIsGameActive(true);
          setIsSearching(false);
        }
      });

      const checkInterval = setInterval(async () => {
        if (!isSearchingRef.current) {
          clearInterval(checkInterval);
          unsub();
          return;
        }

        if (Date.now() - startTime >= timeout) {
          clearInterval(checkInterval);
          unsub();
          
          const roomSnap = await getDoc(docRef);
          if (roomSnap.exists()) {
            const data = roomSnap.data();
            if (data.status === 'waiting') {
              const updatedPlayers = [...data.players];
              const colors: ('red' | 'blue' | 'yellow' | 'green')[] = ['red', 'blue', 'yellow', 'green'];
              const aiNames = ["TurboLudo", "DiceMaster", "ProPlayer", "LudoaraPro", "GameBot", "SwiftMove"];
              
              while (updatedPlayers.length < playerCount) {
                const usedColors = updatedPlayers.map((p: any) => p.color);
                const assignedColor = colors.find(c => !usedColors.includes(c))!;
                const randomAiName = aiNames[Math.floor(Math.random() * aiNames.length)] + "_" + Math.floor(Math.random() * 100);
                const allAvatars = [...AVATARS.male, ...AVATARS.female, ...AVATARS.fantasy, ...AVATARS.abstract];
                const randomAvatar = allAvatars[Math.floor(Math.random() * allAvatars.length)];

                updatedPlayers.push({
                  id: `ai_${Math.random().toString(36).substr(2, 5)}`,
                  uid: `ai_${Math.random().toString(36).substr(2, 5)}`,
                  name: randomAiName,
                  photo: randomAvatar,
                  color: assignedColor,
                  isAI: true
                });
              }

              await updateDoc(docRef, {
                players: updatedPlayers,
                playerUids: updatedPlayers.map((p: any) => p.uid),
                status: 'playing'
              });

              setRoomData({ ...data, players: updatedPlayers, status: 'playing' });
              setIsGameActive(true);
              setIsSearching(false);
            }
          }
        }
      }, 1000);

    } catch (error) {
      console.error('Matchmaking error:', error);
      setIsSearching(false);
      setSetupError("MATCHMAKING FAILED. TRY AGAIN.");
    }
  };

  return {
    roomId,
    roomCode,
    roomData,
    isSearching,
    searchingTime,
    setupError,
    isGameActive,
    userColor,
    setRoomId,
    setRoomCode,
    setRoomData,
    setIsSearching,
    setIsGameActive,
    setUserColor,
    setSetupError,
    handleGlobalArenaMatch
  };
}
