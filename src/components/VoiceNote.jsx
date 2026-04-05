import { useState, useRef } from 'react';

export default function VoiceNote({ onSend }) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [duration, setDuration] = useState(0);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];
      setDuration(0);

      mediaRecorder.current.ondataavailable = (e) => {
        audioChunks.current.push(e.data);
      };

      mediaRecorder.current.onstop = () => {
        const blob = new Blob(audioChunks.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        stream.getTracks().forEach(t => t.stop());
      };

      mediaRecorder.current.start();
      setRecording(true);

      timerRef.current = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);

    } catch (err) {
      alert('Please allow microphone access!');
    }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
    setRecording(false);
    clearInterval(timerRef.current);
  };

  const sendVoice = () => {
    if (audioURL) {
      onSend({ audioURL, duration });
      setAudioURL(null);
      setDuration(0);
    }
  };

  const cancelVoice = () => {
    setAudioURL(null);
    setDuration(0);
  };

  const formatTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  if (audioURL) {
    return (
      <div className="flex items-center gap-2 flex-1 bg-white border border-gray-200 rounded-full px-3 py-1">
        <button onClick={cancelVoice} className="text-red-500 text-lg">✕</button>
        <audio src={audioURL} controls className="flex-1 h-8" />
        <span className="text-xs text-gray-500">{formatTime(duration)}</span>
        <button
          onClick={sendVoice}
          className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
        >➤</button>
      </div>
    );
  }

  return (
    <button
      onMouseDown={startRecording}
      onMouseUp={stopRecording}
      onTouchStart={startRecording}
      onTouchEnd={stopRecording}
      className={`text-2xl transition ${recording ? 'text-red-500 animate-pulse' : 'text-gray-500 hover:text-gray-700'}`}
      title="Hold to record"
    >
      {recording ? `🔴 ${formatTime(duration)}` : '🎤'}
    </button>
  );
}