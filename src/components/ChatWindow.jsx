import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import EmojiPicker from 'emoji-picker-react';
import MediaUpload from './MediaUpload';
import ProfilePanel from './ProfilePanel';

export default function ChatWindow() {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const messagesEndRef = useRef(null);
  const { contacts, activeChat, messages, addMessage } = useChatStore();

  const contact = contacts.find(c => c.id === activeChat);
  const chatMessages = messages[activeChat] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const simulateReply = () => {
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addMessage({
          id: Date.now().toString(),
          chatId: activeChat,
          text: 'Thanks for your message! 😊',
          type: 'text',
          preview: null,
          sender: 'them',
          status: 'delivered',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        });
      }, 2000);
    }, 1000);
  };

  const handleSend = () => {
    if (!text.trim()) return;
    addMessage({
      id: Date.now().toString(),
      chatId: activeChat,
      text,
      type: 'text',
      preview: null,
      sender: 'me',
      status: 'sent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setText('');
    setShowEmoji(false);
    simulateReply();
  };

  const handleMediaSelect = ({ file, preview, type, name }) => {
    addMessage({
      id: Date.now().toString(),
      chatId: activeChat,
      text: type === 'file' ? name : '',
      type,
      preview,
      sender: 'me',
      status: 'sent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    simulateReply();
  };

  const getStatusTick = (status) => {
    if (status === 'sent') return <span className="text-gray-400 text-xs">✓</span>;
    if (status === 'delivered') return <span className="text-gray-400 text-xs">✓✓</span>;
    if (status === 'seen') return <span className="text-blue-500 text-xs">✓✓</span>;
    return null;
  };

  return (
    <div className="flex-1 flex h-screen overflow-hidden">
      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-green-600 text-white px-4 py-3 flex items-center gap-3 shadow">
          <div
            className="w-10 h-10 rounded-full bg-white text-green-600 flex items-center justify-center font-bold text-sm cursor-pointer hover:opacity-80"
            onClick={() => setShowProfile(!showProfile)}
          >
            {contact?.avatar}
          </div>
          <div
            className="flex-1 cursor-pointer"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="font-semibold">{contact?.name}</div>
            <div className="text-xs text-green-100">
              {contact?.status === 'online' ? '🟢 online' : '⚫ offline'}
            </div>
          </div>
          <button className="text-white text-xl hover:opacity-70">🔍</button>
          <button className="text-white text-xl hover:opacity-70">⋮</button>
        </div>

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto p-4 flex flex-col gap-2"
          style={{ backgroundColor: '#e5ddd5' }}
          onClick={() => setShowEmoji(false)}
        >
          {chatMessages.length === 0 && (
            <div className="text-center text-gray-500 mt-10 text-sm">
              No messages yet. Say hi! 👋
            </div>
          )}

          {chatMessages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-3 py-2 rounded-lg shadow-sm text-sm ${
                  msg.sender === 'me'
                    ? 'bg-green-100 rounded-br-none'
                    : 'bg-white rounded-bl-none'
                }`}
              >
                {/* Image message */}
                {msg.type === 'image' && msg.preview && (
                  <img
                    src={msg.preview}
                    alt="shared"
                    className="rounded-lg max-w-full mb-1 cursor-pointer hover:opacity-90"
                    style={{ maxHeight: '200px', objectFit: 'cover' }}
                  />
                )}

                {/* File message */}
                {msg.type === 'file' && (
                  <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 mb-1">
                    <span className="text-2xl">📄</span>
                    <span className="text-xs text-gray-700 truncate">{msg.text}</span>
                  </div>
                )}

                {/* Text message */}
                {msg.type === 'text' && msg.text && (
                  <p className="text-gray-800">{msg.text}</p>
                )}

                {/* Timestamp + ticks */}
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-xs text-gray-400">{msg.timestamp}</span>
                  {msg.sender === 'me' && getStatusTick(msg.status)}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex gap-1 items-center">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Emoji Picker */}
        {showEmoji && (
          <div className="absolute bottom-16 left-0 z-50">
            <EmojiPicker
              onEmojiClick={(e) => setText(t => t + e.emoji)}
              height={350}
              width={300}
            />
          </div>
        )}

        {/* Input */}
        <div className="bg-gray-100 px-3 py-2 flex items-center gap-2 border-t relative">
          <button
            onClick={(e) => { e.stopPropagation(); setShowEmoji(!showEmoji); }}
            className="text-2xl text-gray-500 hover:text-gray-700 transition"
          >
            😊
          </button>
          <MediaUpload onFileSelect={handleMediaSelect} />
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-green-400"
          />
          <button
            onClick={handleSend}
            className="bg-green-500 hover:bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
          >
            ➤
          </button>
        </div>
      </div>

      {/* Profile Panel */}
      {showProfile && (
        <ProfilePanel onClose={() => setShowProfile(false)} />
      )}
    </div>
  );
}