import { useChatStore } from '../store/chatStore';

export default function ProfilePanel({ onClose }) {
  const { contacts, activeChat, messages } = useChatStore();
  const contact = contacts.find(c => c.id === activeChat);
  const chatMessages = messages[activeChat] || [];
  const mediaMessages = chatMessages.filter(m => m.type === 'image');

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-3 flex items-center gap-3">
        <button onClick={onClose} className="text-white text-xl hover:opacity-70">✕</button>
        <span className="font-semibold">Contact Info</span>
      </div>

      {/* Profile */}
      <div className="bg-gray-50 flex flex-col items-center py-8 border-b">
        <div className="w-24 h-24 rounded-full bg-green-500 text-white flex items-center justify-center text-3xl font-bold mb-3">
          {contact?.avatar}
        </div>
        <h2 className="text-xl font-semibold text-gray-800">{contact?.name}</h2>
        <p className="text-sm text-gray-500 mt-1">
          {contact?.status === 'online' ? '🟢 Online' : '⚫ Last seen today'}
        </p>
      </div>

      {/* Info */}
      <div className="px-4 py-4 border-b">
        <p className="text-xs text-green-600 font-semibold mb-1">About</p>
        <p className="text-sm text-gray-700">Hey there! I am using ChatApp 😊</p>
      </div>

      {/* Media */}
      <div className="px-4 py-4 border-b">
        <p className="text-xs text-green-600 font-semibold mb-3">
          Media ({mediaMessages.length})
        </p>
        {mediaMessages.length === 0 ? (
          <p className="text-sm text-gray-400">No media shared yet</p>
        ) : (
          <div className="grid grid-cols-3 gap-1">
            {mediaMessages.slice(0, 6).map(msg => (
              <img
                key={msg.id}
                src={msg.preview}
                alt="media"
                className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-80"
              />
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 py-4 flex flex-col gap-3">
        <button className="flex items-center gap-3 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition">
          <span className="text-xl">🚫</span>
          <span className="text-sm font-medium">Block {contact?.name}</span>
        </button>
        <button className="flex items-center gap-3 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition">
          <span className="text-xl">🗑️</span>
          <span className="text-sm font-medium">Delete Chat</span>
        </button>
      </div>
    </div>
  );
}