export type PlayerColor = 'red' | 'blue' | 'yellow' | 'green';

export interface ChatMessage {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  senderColor: PlayerColor;
  timestamp: number;
}
