import { create } from 'zustand';

export const useChatStore = create((set, get) => ({
  messages: {},
  contacts: [
    { id: '1', name: 'Sarah Ahmed', status: 'online', avatar: 'SA', lastMessage: 'Hey! How are you?', unread: 3 },
    { id: '2', name: 'John Smith', status: 'offline', avatar: 'JS', lastMessage: 'See you tomorrow!', unread: 1 },
    { id: '3', name: 'Priya Patel', status: 'online', avatar: 'PP', lastMessage: 'The meeting is at 3pm', unread: 0 },
  ],
  activeChat: null,
  typingUsers: {},
  onlineStatus: {},
  currentUser: { id: 'me', name: 'You' },

  addMessage: (msg) => set(state => ({
    messages: {
      ...state.messages,
      [msg.chatId]: [...(state.messages[msg.chatId] || []), msg]
    },
    contacts: state.contacts.map(c =>
      c.id === msg.chatId && msg.sender !== 'me'
        ? { ...c, lastMessage: msg.text || '📎 Media', unread: (c.unread || 0) + 1 }
        : c
    )
  })),

  setActiveChat: (chatId) => set(state => ({
    activeChat: chatId,
    contacts: state.contacts.map(c =>
      c.id === chatId ? { ...c, unread: 0 } : c
    )
  })),

  setTyping: (userId, isTyping) => set(state => ({
    typingUsers: { ...state.typingUsers, [userId]: isTyping }
  })),

  setOnline: (userId, status) => set(state => ({
    onlineStatus: { ...state.onlineStatus, [userId]: status }
  })),

  getMessages: (chatId) => get().messages[chatId] || [],
}));