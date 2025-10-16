import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // user being edited
  const [editData, setEditData] = useState({ name: "", email: "", role: "", password: "" });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to delete user");
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user._id);
    setEditData({ name: user.name, email: user.email, role: user.role, password: "" });
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/users/${editingUser}`, editData);
      toast.success("User updated successfully");
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to update user");
    }
  };

  return (
    <div className="bg-gray-900 p-6 rounded shadow-md min-h-screen">
      <h2 className="text-2xl text-white mb-6">Users List</h2>

      {loading ? (
        <p className="text-white">Loading...</p>
      ) : users.length === 0 ? (
        <p className="text-[#2F31B1]">No users found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="text-blue-900 bg-[#BEE5EB] border border-gray-700 min-w-full">
            <thead>
              <tr className="border-b border-gray-700 text-blue-900">
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Role</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-gray-700 text-black hover:bg-gray-50"
                >
                  <td className="px-4 py-2">{user._id}</td>

                  <td className="px-4 py-2">
                    {editingUser === user._id ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="px-2 py-1 border rounded w-full"
                      />
                    ) : (
                      user.name
                    )}
                  </td>

                  <td className="px-4 py-2">
                    {editingUser === user._id ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="px-2 py-1 border rounded w-full"
                      />
                    ) : (
                      user.email
                    )}
                  </td>

                  <td className="px-4 py-2">
                    {editingUser === user._id ? (
                      <select
                        value={editData.role}
                        onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                        className="px-2 py-1 border rounded w-full"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    ) : (
                      user.role
                    )}
                  </td>

                  <td className="px-4 py-2 space-x-2">
                    {editingUser === user._id ? (
                      <>
                        <button
                          onClick={handleUpdate}
                          className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingUser(null)}
                          className="px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(user)}
                          className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UsersList;
