import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

function UserMessages() {
  const [messages, setMessages] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")); // { id, name, email, role }

  useEffect(() => {
    if (!user?.email) return;

    const fetchMessages = async () => {
      try {
        const res = await api.get(`/messages/user/${user.email}`);
        setMessages(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch messages");
      }
    };

    fetchMessages();
  }, [user?.email]);

  return (
    <div className="p-6 min-h-screen bg-gray-900 text-green-400">
      <h1 className="text-3xl font-bold mb-6 text-pink-500 text-center">My Messages</h1>

      <div className="space-y-4 max-w-4xl mx-auto">
        {messages.length === 0 ? (
          <p className="text-center text-gray-400">No messages yet.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700"
            >
              <p><strong>Message:</strong> {msg.message}</p>
              {msg.reply ? (
                <p className="text-blue-400 mt-2"><strong>Admin Reply:</strong> {msg.reply}</p>
              ) : (
                <p className="text-gray-400 mt-2">No reply yet</p>
              )}
              <p className="text-sm text-gray-400 mt-1">
                Sent at: {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserMessages;
