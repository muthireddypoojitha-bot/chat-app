import { useChatStore } from '../store/chatStore';

export default function Sidebar() {
  const { contacts, activeChat, setActiveChat } = useChatStore();
  const userName = localStorage.getItem('chatUser') || 'You';

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white text-green-600 flex items-center justify-center font-bold text-sm">
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="font-semibold">{userName}</span>
        </div>
        <span className="text-xl">💬</span>
      </div>

      {/* Search */}
      <div className="px-3 py-2 bg-gray-50 border-b">
        <input
          type="text"
          placeholder="🔍  Search or start new chat"
          className="w-full bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-green-400"
        />
      </div>

      {/* Contacts */}
      <div className="flex-1 overflow-y-auto">
        {contacts.map(contact => (
          <div
            key={contact.id}
            onClick={() => setActiveChat(contact.id)}
            className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 transition ${
              activeChat === contact.id ? 'bg-gray-100' : ''
            }`}
          >
            {/* Avatar */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                {contact.avatar}
              </div>
              {contact.status === 'online' && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-800 text-sm">{contact.name}</span>
                <span className="text-xs text-gray-400">12:30</span>
              </div>
              <p className="text-xs text-gray-500 truncate">{contact.lastMessage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}