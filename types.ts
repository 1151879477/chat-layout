
export enum ChatType {
  SINGLE = 'SINGLE',
  GROUP = 'GROUP',
  POI = 'POI'
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  isAi?: boolean;
}

export interface ChatItem {
  id: string;
  type: ChatType;
  name: string;
  avatar: string;
  lastMessage?: string;
  status?: 'online' | 'offline' | 'away';
  description?: string;
  location?: string;
  rating?: number;
}

export interface ChatGroup {
  id: string;
  title: string;
  items: ChatItem[];
}
