import { useRef } from 'react';

export default function MediaUpload({ onFileSelect }) {
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onFileSelect({
        file,
        preview: reader.result,
        type: file.type.startsWith('image') ? 'image' : 'file',
        name: file.name,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <input
        type="file"
        ref={fileRef}
        onChange={handleFile}
        accept="image/*,.pdf,.doc,.docx"
        className="hidden"
      />
      <button
        onClick={() => fileRef.current.click()}
        className="text-2xl text-gray-500 hover:text-gray-700 transition"
      >
        📎
      </button>
    </>
  );
}