import { useState } from 'react';
import { useChatStore } from '../store/chatStore';
import NewGroup from './NewGroup';

export default function Sidebar({ darkMode, toggleDark }) {
  const { contacts, activeChat, setActiveChat } = useChatStore();
  const [showNewGroup, setShowNewGroup] = useState(false);
  const userName = localStorage.getItem('chatUser') || 'You';

  return (
    <div className="sidebar w-80 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white text-green-600 flex items-center justify-center font-bold text-sm">
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="font-semibold">{userName}</span>
        </div>
        <div className="flex items-center gap-3">
          {/* New group button */}
          <button
            onClick={() => setShowNewGroup(true)}
            className="text-xl hover:opacity-70 transition"
            title="New Group"
          >
            👥
          </button>
          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="text-xl hover:opacity-70 transition"
            title="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="search-box px-3 py-2 bg-gray-50 border-b">
        <input
          type="text"
          placeholder="🔍  Search or start new chat"
          className="search-input w-full bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-green-400"
        />
      </div>

      {/* Contacts */}
      <div className="flex-1 overflow-y-auto">
        {contacts.map(contact => (
          <div
            key={contact.id}
            onClick={() => setActiveChat(contact.id)}
            className={`contact-item flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 transition ${
              activeChat === contact.id ? 'active bg-gray-100' : ''
            }`}
          >
            {/* Avatar */}
            <div className="relative">
              <div className={`w-12 h-12 rounded-full text-white flex items-center justify-center font-semibold text-sm flex-shrink-0 ${
                contact.isGroup ? 'bg-blue-500' : 'bg-green-500'
              }`}>
                {contact.isGroup ? '👥' : contact.avatar}
              </div>
              {!contact.isGroup && contact.status === 'online' && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className="contact-name font-semibold text-gray-800 text-sm">
                  {contact.name}
                </span>
                <span className="text-xs text-gray-400">12:30</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <p className="text-xs text-gray-500 truncate">{contact.lastMessage}</p>
                {contact.unread > 0 && (
                  <div className="min-w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center px-1 ml-2 flex-shrink-0">
                    {contact.unread}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Group Modal */}
      {showNewGroup && (
        <NewGroup onClose={() => setShowNewGroup(false)} />
      )}
    </div>
  );
}