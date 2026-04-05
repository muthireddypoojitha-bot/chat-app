import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChatStore } from '../store/chatStore';

export default function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useChatStore();

  const handleLogin = () => {
    if (!name.trim()) return;
    localStorage.setItem('chatUser', name);
    navigate('/chat');
  };

  return (
    <div className="min-h-screen bg-green-600 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">💬</div>
          <h1 className="text-3xl font-bold text-gray-800">ChatApp</h1>
          <p className="text-gray-500 mt-2">Connect with anyone, anywhere</p>
        </div>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base mb-4 outline-none focus:border-green-500"
        />
        <button
          onClick={handleLogin}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}