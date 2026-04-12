export const INITIAL_COINS = 2500;
export const INITIAL_DIAMONDS = 10;
export const REFERRAL_BONUS = 500;
export const DAILY_SPIN_LIMIT = 3;

export const AVATARS = {
  male: [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Noah",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mason",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas"
  ],
  female: [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Aria",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Chloe",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Daisy",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Ava",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
  ],
  fantasy: [
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Dragon",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Knight",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Wizard",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Elf",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Orc",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Rogue",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Paladin",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Mage",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Archer",
    "https://api.dicebear.com/7.x/adventurer/svg?seed=Healer"
  ],
  abstract: [
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract1",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract2",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract3",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract4",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract5",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract6",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract7",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract8",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract9",
    "https://api.dicebear.com/7.x/shapes/svg?seed=Abstract10"
  ]
};

export const SOUNDS = {
  dice: 'https://www.soundjay.com/misc/sounds/dice-roll-1.mp3',
  move: 'https://www.soundjay.com/button/sounds/button-20.mp3',
  kill: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3'
};

export const AI_NAMES = [
  "Aarohi_99", "Ishaan_Pro", "Saanvi_Ludo", "Arjun_Elite", "Ananya_Star", 
  "Vivaan_007", "Aditi_Queen", "Kabir_Don", "Diya_Gamer", "Reyansh_X",
  "Rahul_Kumar", "Priya_Sharma", "Amit_Singh", "Sneha_Patel", "Vikram_Rathore",
  "Nisha_Verma", "Sanjay_Gupta", "Kavita_Reddy", "Manoj_Yadav", "Pooja_Mishra"
];

export const SAFE_ZONES = [3, 11, 16, 24, 29, 37, 42, 50];
export const STAR_CELLS = [
  [12, 6], [8, 12], [2, 8], [6, 2]
];

export const BOARD_PATH = [
  [6,0], [7,0], [8,0], [8,1], [8,2], [8,3], [8,4], [8,5],
  [9,6], [10,6], [11,6], [12,6], [13,6], [14,6], [14,7], [14,8],
  [13,8], [12,8], [11,8], [10,8], [9,8], [8,9], [8,10], [8,11], [8,12], [8,13], [8,14],
  [7,14], [6,14], [6,13], [6,12], [6,11], [6,10], [6,9],
  [5,8], [4,8], [3,8], [2,8], [1,8], [0,8], [0,7], [0,6],
  [1,6], [2,6], [3,6], [4,6], [5,6], [6,5], [6,4], [6,3], [6,2], [6,1]
];

export const START_INDICES: Record<string, number> = {
  yellow: 3,
  green: 16,
  red: 29,
  blue: 42
};

export const HOME_PATHS: Record<string, number[][]> = {
  yellow: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
  green: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7], [8, 7]],
  red: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]],
  blue: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]]
};

export const START_CELLS: Record<string, number[]> = {
  yellow: [8, 1],
  green: [13, 8],
  red: [6, 13],
  blue: [1, 6]
};
