import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChatStore } from '../store/chatStore';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';

export default function Chat({ darkMode, toggleDark }) {
  const navigate = useNavigate();
  const { activeChat } = useChatStore();

  useEffect(() => {
    const user = localStorage.getItem('chatUser');
    if (!user) navigate('/');
  }, []);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar darkMode={darkMode} toggleDark={toggleDark} />
      {activeChat ? (
        <ChatWindow darkMode={darkMode} />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="text-8xl mb-4">💬</div>
            <h2 className="text-2xl font-light text-gray-500">
              Select a chat to start messaging
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}