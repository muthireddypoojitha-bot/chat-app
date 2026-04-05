import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import EmojiPicker from 'emoji-picker-react';
import MediaUpload from './MediaUpload';
import ProfilePanel from './ProfilePanel';
import SearchBar from './SearchBar';
import VoiceNote from './VoiceNote';
import { playNotificationSound } from '../notification';

const REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

export default function ChatWindow({ darkMode }) {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [reactions, setReactions] = useState({});
  const [activeReactionMsg, setActiveReactionMsg] = useState(null);
  const [menuMsg, setMenuMsg] = useState(null);
  const messagesEndRef = useRef(null);
  const { contacts, activeChat, messages, addMessage, deleteMessage } = useChatStore();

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
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit', minute: '2-digit'
          }),
        });
        playNotificationSound();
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
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit'
      }),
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
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit'
      }),
    });
    simulateReply();
  };

  const handleVoiceSend = ({ audioURL, duration }) => {
    addMessage({
      id: Date.now().toString(),
      chatId: activeChat,
      text: '',
      type: 'voice',
      audioURL,
      duration,
      sender: 'me',
      status: 'sent',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit'
      }),
    });
    simulateReply();
  };

  const handleReaction = (msgId, emoji) => {
    setReactions(prev => ({
      ...prev,
      [msgId]: prev[msgId] === emoji ? null : emoji
    }));
    setActiveReactionMsg(null);
  };

  const handleDelete = (msgId) => {
    deleteMessage(activeChat, msgId);
    setMenuMsg(null);
  };

  const formatTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  const getStatusTick = (status) => {
    if (status === 'sent') return <span className="text-gray-400 text-xs">✓</span>;
    if (status === 'delivered') return <span className="text-gray-400 text-xs">✓✓</span>;
    if (status === 'seen') return <span className="text-blue-500 text-xs">✓✓</span>;
    return null;
  };

  return (
    <div className="flex-1 flex h-screen overflow-hidden">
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
          <button
            onClick={() => setShowSearch(true)}
            className="text-white text-xl hover:opacity-70"
          >🔍</button>
          <button className="text-white text-xl hover:opacity-70">⋮</button>
        </div>

        {/* Messages */}
        <div
          className="chat-bg flex-1 overflow-y-auto p-4 flex flex-col gap-2"
          style={{ backgroundColor: darkMode ? '#0d1418' : '#e5ddd5' }}
          onClick={() => {
            setShowEmoji(false);
            setActiveReactionMsg(null);
            setMenuMsg(null);
          }}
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
              <div className="relative group">

                {/* Reaction picker */}
                {activeReactionMsg === msg.id && !msg.deleted && (
                  <div
                    className={`absolute ${msg.sender === 'me' ? 'right-0' : 'left-0'} -top-12 bg-white rounded-full shadow-xl px-3 py-2 flex gap-2 z-20 border border-gray-100`}
                    onClick={e => e.stopPropagation()}
                  >
                    {REACTIONS.map(emoji => (
                      <button
                        key={emoji}
                        onClick={() => handleReaction(msg.id, emoji)}
                        className="text-xl hover:scale-125 transition-transform cursor-pointer"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}

                {/* Message options menu */}
                {menuMsg === msg.id && msg.sender === 'me' && !msg.deleted && (
                  <div
                    className="absolute right-0 -top-16 bg-white rounded-xl shadow-xl z-20 border border-gray-100 overflow-hidden"
                    onClick={e => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        setActiveReactionMsg(msg.id);
                        setMenuMsg(null);
                      }}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 w-full text-left"
                    >
                      😊 React
                    </button>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-500 w-full text-left border-t border-gray-100"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}

                <div
                  className={`max-w-xs px-3 py-2 rounded-lg shadow-sm text-sm ${
                    msg.sender === 'me'
                      ? 'msg-out bg-green-100 rounded-br-none'
                      : 'msg-in bg-white rounded-bl-none'
                  } ${msg.deleted ? 'opacity-60' : ''}`}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    if (!msg.deleted) {
                      if (msg.sender === 'me') {
                        setMenuMsg(menuMsg === msg.id ? null : msg.id);
                      } else {
                        setActiveReactionMsg(
                          activeReactionMsg === msg.id ? null : msg.id
                        );
                      }
                    }
                  }}
                >
                  {msg.deleted ? (
                    <p className="text-gray-400 italic text-xs">
                      🚫 This message was deleted
                    </p>
                  ) : (
                    <>
                      {msg.type === 'image' && msg.preview && (
                        <img
                          src={msg.preview}
                          alt="shared"
                          className="rounded-lg max-w-full mb-1 cursor-pointer hover:opacity-90"
                          style={{ maxHeight: '200px', objectFit: 'cover' }}
                        />
                      )}
                      {msg.type === 'file' && (
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 mb-1">
                          <span className="text-2xl">📄</span>
                          <span className="text-xs text-gray-700 truncate">{msg.text}</span>
                        </div>
                      )}
                      {msg.type === 'voice' && (
                        <div className="flex items-center gap-2">
                          <span className="text-lg">🎤</span>
                          <audio src={msg.audioURL} controls className="h-8 max-w-xs" />
                          <span className="text-xs text-gray-400">{formatTime(msg.duration)}</span>
                        </div>
                      )}
                      {msg.type === 'text' && msg.text && (
                        <p className="text-gray-800">{msg.text}</p>
                      )}
                    </>
                  )}

                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-xs text-gray-400">{msg.timestamp}</span>
                    {msg.sender === 'me' && !msg.deleted && getStatusTick(msg.status)}
                  </div>
                </div>

                {reactions[msg.id] && !msg.deleted && (
                  <div
                    className={`absolute -bottom-3 ${msg.sender === 'me' ? 'right-2' : 'left-2'} bg-white rounded-full shadow-md px-2 py-0.5 text-sm border border-gray-100`}
                  >
                    {reactions[msg.id]}
                  </div>
                )}
              </div>
            </div>
          ))}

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
        <div className="chat-input bg-gray-100 px-3 py-2 flex items-center gap-2 border-t relative">
          <button
            onClick={(e) => { e.stopPropagation(); setShowEmoji(!showEmoji); }}
            className="text-2xl text-gray-500 hover:text-gray-700 transition"
          >
            😊
          </button>
          <MediaUpload onFileSelect={handleMediaSelect} />
          {text.length > 0 ? (
            <>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="input-box flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-green-400"
              />
              <button
                onClick={handleSend}
                className="bg-green-500 hover:bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
              >
                ➤
              </button>
            </>
          ) : (
            <>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="input-box flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-green-400"
              />
              <VoiceNote onSend={handleVoiceSend} />
            </>
          )}
        </div>
      </div>

      {showProfile && (
        <ProfilePanel onClose={() => setShowProfile(false)} />
      )}

      {showSearch && (
        <SearchBar onClose={() => setShowSearch(false)} />
      )}
    </div>
  );
}