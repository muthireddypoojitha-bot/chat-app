import { useState } from 'react';
import { useChatStore } from '../store/chatStore';

export default function NewGroup({ onClose }) {
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const { contacts, createGroup } = useChatStore();

  const regularContacts = contacts.filter(c => !c.isGroup);

  const toggleMember = (id) => {
    setSelectedMembers(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (!groupName.trim() || selectedMembers.length === 0) return;
    createGroup(groupName, selectedMembers);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-96 overflow-hidden">
        {/* Header */}
        <div className="bg-green-600 text-white px-4 py-3 flex items-center gap-3">
          <button onClick={onClose} className="text-white text-xl hover:opacity-70">✕</button>
          <span className="font-semibold">New Group</span>
        </div>

        {/* Group name */}
        <div className="px-4 py-4 border-b">
          <input
            type="text"
            placeholder="Group name..."
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-green-400"
          />
        </div>

        {/* Select members */}
        <div className="px-4 py-2">
          <p className="text-xs text-green-600 font-semibold mb-2">
            SELECT MEMBERS ({selectedMembers.length} selected)
          </p>
          <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
            {regularContacts.map(contact => (
              <div
                key={contact.id}
                onClick={() => toggleMember(contact.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition ${
                  selectedMembers.includes(contact.id)
                    ? 'bg-green-50 border border-green-200'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold text-sm">
                  {contact.avatar}
                </div>
                <span className="text-sm font-medium text-gray-800">{contact.name}</span>
                {selectedMembers.includes(contact.id) && (
                  <span className="ml-auto text-green-500 text-lg">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Create button */}
        <div className="px-4 py-4">
          <button
            onClick={handleCreate}
            disabled={!groupName.trim() || selectedMembers.length === 0}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition"
          >
            Create Group ({selectedMembers.length} members)
          </button>
        </div>
      </div>
    </div>
  );
}