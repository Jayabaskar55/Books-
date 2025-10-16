import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

function AdminMessages() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/messages/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch users");
      }
    };
    fetchUsers();
  }, []);

  // Fetch messages for selected user
  useEffect(() => {
    if (!selectedUser) return;

    const fetchMessages = async () => {
      try {
        const res = await api.get(`/messages/admin/user/${selectedUser}`);
        setMessages(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch messages");
      }
    };
    fetchMessages();
  }, [selectedUser]);

  const handleReply = async (msgId) => {
    if (!reply) return toast.error("Enter a reply");
    try {
      const res = await api.post(`/messages/reply/${msgId}`, { reply });
      toast.success(res.data.message);
      // Update messages state
      setMessages((prev) =>
        prev.map((msg) => (msg._id === msgId ? { ...msg, reply } : msg))
      );
      setReply("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send reply");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-900 text-green-400">
      <h1 className="text-3xl font-bold mb-6 text-pink-500 text-center">Admin Messages</h1>

      <div className="max-w-4xl mx-auto mb-4">
        <select
          className="p-2 rounded bg-gray-800 border border-gray-700 text-white w-full"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Select User</option>
          {users.map((userEmail) => (
            <option key={userEmail} value={userEmail}>
              {userEmail}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4 max-w-4xl mx-auto">
        {messages.map((msg) => (
          <div key={msg._id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <p><strong>Message:</strong> {msg.message}</p>
            {msg.reply ? (
              <p className="text-blue-400 mt-2"><strong>Reply:</strong> {msg.reply}</p>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Type reply..."
                  className="mt-2 p-2 w-full rounded bg-gray-700 text-white"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                />
                <button
                  onClick={() => handleReply(msg._id)}
                  className="mt-2 px-4 py-2 bg-pink-500 rounded text-white"
                >
                  Send Reply
                </button>
              </>
            )}
            <p className="text-sm text-gray-400 mt-1">
              Sent at: {new Date(msg.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminMessages;
