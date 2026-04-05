import { create } from 'zustand';

export const useChatStore = create((set, get) => ({
  messages: {},
  contacts: [
    { id: '1', name: 'Sarah Ahmed', status: 'online', avatar: 'SA', lastMessage: 'Hey! How are you?' },
    { id: '2', name: 'John Smith', status: 'offline', avatar: 'JS', lastMessage: 'See you tomorrow!' },
    { id: '3', name: 'Priya Patel', status: 'online', avatar: 'PP', lastMessage: 'The meeting is at 3pm' },
  ],
  activeChat: null,
  typingUsers: {},
  onlineStatus: {},
  currentUser: { id: 'me', name: 'You' },

  addMessage: (msg) => set(state => ({
    messages: {
      ...state.messages,
      [msg.chatId]: [...(state.messages[msg.chatId] || []), msg]
    }
  })),

  setActiveChat: (chatId) => set({ activeChat: chatId }),

  setTyping: (userId, isTyping) => set(state => ({
    typingUsers: { ...state.typingUsers, [userId]: isTyping }
  })),

  setOnline: (userId, status) => set(state => ({
    onlineStatus: { ...state.onlineStatus, [userId]: status }
  })),

  getMessages: (chatId) => get().messages[chatId] || [],
}));