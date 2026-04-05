import { useState } from 'react';
import { useChatStore } from '../store/chatStore';

export default function SearchBar({ onClose }) {
  const [query, setQuery] = useState('');
  const { messages, contacts, setActiveChat } = useChatStore();

  const results = [];
  if (query.trim()) {
    Object.entries(messages).forEach(([chatId, msgs]) => {
      msgs.forEach(msg => {
        if (msg.text?.toLowerCase().includes(query.toLowerCase())) {
          const contact = contacts.find(c => c.id === chatId);
          results.push({ ...msg, chatId, contactName: contact?.name });
        }
      });
    });
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 pt-20">
      <div className="bg-white rounded-2xl shadow-xl w-96 overflow-hidden">
        {/* Header */}
        <div className="bg-green-600 text-white px-4 py-3 flex items-center gap-3">
          <button onClick={onClose} className="text-white text-xl hover:opacity-70">✕</button>
          <span className="font-semibold">Search Messages</span>
        </div>

        {/* Search input */}
        <div className="px-4 py-3 border-b">
          <input
            type="text"
            placeholder="Search messages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-green-400"
          />
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {query.trim() === '' && (
            <div className="text-center text-gray-400 py-8 text-sm">
              Type to search messages...
            </div>
          )}
          {query.trim() !== '' && results.length === 0 && (
            <div className="text-center text-gray-400 py-8 text-sm">
              No messages found 😕
            </div>
          )}
          {results.map((result, index) => (
            <div
              key={index}
              onClick={() => { setActiveChat(result.chatId); onClose(); }}
              className="flex flex-col px-4 py-3 border-b hover:bg-gray-50 cursor-pointer transition"
            >
              <span className="text-xs text-green-600 font-semibold mb-1">
                {result.contactName}
              </span>
              <p className="text-sm text-gray-700 truncate">{result.text}</p>
              <span className="text-xs text-gray-400 mt-1">{result.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}