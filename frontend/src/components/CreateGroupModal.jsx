import { useState } from "react";
import { useChatStore } from "../store/useChatStore";

const CreateGroupModal = ({ users, onClose }) => {
  const { createGroup } = useChatStore();
  const [groupName, setGroupName] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);

  const toggleUser = (id) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((u) => u !== id) : [...prev, id]
    );
  };

  const handleCreate = async () => {
    await createGroup(groupName, selectedUsers);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-base-200 p-6 rounded-lg w-80">
        <h2 className="text-lg font-semibold mb-3">Create Group</h2>

        <input
          type="text"
          className="input input-bordered w-full mb-4"
          placeholder="Group Name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

        <div className="max-h-40 overflow-y-auto mb-4">
          {users.map((u) => (
            <label key={u._id} className="flex items-center gap-2 py-1">
              <input
                type="checkbox"
                className="checkbox checkbox-sm"
                onChange={() => toggleUser(u._id)}
              />
              {u.fullName}
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleCreate}>Create</button>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupModal;
