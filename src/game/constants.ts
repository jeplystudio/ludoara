import { PlayerColor } from './types';

export const START_INDICES: Record<PlayerColor, number> = {
  yellow: 3,
  green: 16,
  red: 29,
  blue: 42
};

export const HOME_PATHS: Record<PlayerColor, number[][]> = {
  yellow: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
  green: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7], [8, 7]],
  red: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]],
  blue: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]]
};

export const SAFE_ZONES = [3, 11, 16, 24, 29, 37, 42, 50];

export const STAR_CELLS = [
  [12, 6], [8, 12], [2, 8], [6, 2]
];

export const START_CELLS: Record<PlayerColor, number[]> = {
  yellow: [8, 1],
  green: [13, 8],
  red: [6, 13],
  blue: [1, 6]
};

export const AI_NAMES = [
  "Aarohi_99", "Ishaan_Pro", "Saanvi_Ludo", "Arjun_Elite", "Ananya_Star", 
  "Vivaan_007", "Aditi_Queen", "Kabir_Don", "Diya_Gamer", "Reyansh_X",
  "Rahul_Kumar", "Priya_Sharma", "Amit_Singh", "Sneha_Patel", "Vikram_Rathore",
  "Nisha_Verma", "Sanjay_Gupta", "Kavita_Reddy", "Manoj_Yadav", "Pooja_Mishra",
  "Deepak_Joshi", "Riya_Kapoor", "Aryan_Khan", "Meera_Bose", "Rohan_Mehta",
  "Simran_Kaur", "Akash_Dubey", "Tanya_Malhotra", "Karan_Johar", "Sonia_Gandhi",
  "Rahul_Dravid", "Sachin_T", "Virat_K", "MS_Dhoni", "Rohit_S",
  "Hardik_P", "Jasprit_B", "KL_Rahul", "Shikhar_D", "Rishabh_P",
  "Sunil_C", "Bhaichung_B", "Sania_M", "Saina_N", "PV_Sindhu",
  "Mary_Kom", "Neeraj_C", "Abhinav_B", "Viswanathan_A", "Pankaj_A"
];

// Master Board Path (52 cells circular)
export const BOARD_PATH = [
  [6,0], [7,0], [8,0], [8,1], [8,2], [8,3], [8,4], [8,5],
  [9,6], [10,6], [11,6], [12,6], [13,6], [14,6], [14,7], [14,8],
  [13,8], [12,8], [11,8], [10,8], [9,8], [8,9], [8,10], [8,11], [8,12], [8,13], [8,14],
  [7,14], [6,14], [6,13], [6,12], [6,11], [6,10], [6,9],
  [5,8], [4,8], [3,8], [2,8], [1,8], [0,8], [0,7], [0,6],
  [1,6], [2,6], [3,6], [4,6], [5,6], [6,5], [6,4], [6,3], [6,2], [6,1]
];

export const colorMap = {
  red: { base: '#ef4444', light: '#f87171', dark: '#b91c1c', accent: '#fee2e2' },
  yellow: { base: '#eab308', light: '#facc15', dark: '#a16207', accent: '#fef9c3' },
  blue: { base: '#3b82f6', light: '#60a5fa', dark: '#1d4ed8', accent: '#dbeafe' },
  green: { base: '#22c55e', light: '#4ade80', dark: '#15803d', accent: '#dcfce7' },
};

export const SOUNDS = {
  dice: '/Sounds/Dice.mp3',
  move: '/Sounds/Token_move.mp3',
  kill: '/Sounds/Token_kill.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
  safe: '/Sounds/Token_safe.mp3',
  homeEnter: '/Sounds/Token_home_enter.mp3',
  spin: '/Sounds/Spin.wav',
  bgMusic: '/Sounds/music.mp3'
};
