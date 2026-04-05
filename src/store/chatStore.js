import { create } from 'zustand';

export const useChatStore = create((set, get) => ({
  messages: {},
  contacts: [
    { id: '1', name: 'Sarah Ahmed', status: 'online', avatar: 'SA', lastMessage: 'Hey! How are you?', unread: 3, isGroup: false },
    { id: '2', name: 'John Smith', status: 'offline', avatar: 'JS', lastMessage: 'See you tomorrow!', unread: 1, isGroup: false },
    { id: '3', name: 'Priya Patel', status: 'online', avatar: 'PP', lastMessage: 'The meeting is at 3pm', unread: 0, isGroup: false },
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

  deleteMessage: (chatId, msgId) => set(state => ({
    messages: {
      ...state.messages,
      [chatId]: state.messages[chatId].map(m =>
        m.id === msgId ? { ...m, deleted: true, text: 'This message was deleted' } : m
      )
    }
  })),

  setActiveChat: (chatId) => set(state => ({
    activeChat: chatId,
    contacts: state.contacts.map(c =>
      c.id === chatId ? { ...c, unread: 0 } : c
    )
  })),

  createGroup: (name, memberIds) => set(state => {
    const newGroup = {
      id: Date.now().toString(),
      name,
      avatar: name.charAt(0).toUpperCase(),
      lastMessage: 'Group created',
      unread: 0,
      isGroup: true,
      members: memberIds,
    };
    return { contacts: [newGroup, ...state.contacts] };
  }),

  setTyping: (userId, isTyping) => set(state => ({
    typingUsers: { ...state.typingUsers, [userId]: isTyping }
  })),

  setOnline: (userId, status) => set(state => ({
    onlineStatus: { ...state.onlineStatus, [userId]: status }
  })),

  getMessages: (chatId) => get().messages[chatId] || [],
}));