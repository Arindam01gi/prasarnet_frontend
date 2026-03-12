import { useEffect, useState } from "react";
import { listUsers, deleteUser, updateUser } from "../api/userApi";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await listUsers();
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch users",err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  const handleUpdate = async (id) => {
    const name = prompt("Enter new name:");
    if (!name) return;
    await updateUser(id, { name });
    fetchUsers();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-full lg:max-w-5xl overflow-x-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">User List</h2>
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <table className="table-auto w-full">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Phone</th>
              <th className="py-3 px-6 text-left">Address</th>
              <th className="py-3 px-6 text-left">Verified</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {users.map(u => (
              <tr key={u._id} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 text-left whitespace-nowrap">{u.name}</td>
                <td className="py-3 px-6 text-left whitespace-nowrap">{u.email}</td>
                <td className="py-3 px-6 text-left whitespace-nowrap">{u.phone}</td>
                <td className="py-3 px-6 text-left whitespace-nowrap">{u.addr}</td>
                <td className="py-3 px-6 text-left whitespace-nowrap">{u.verified ? "Yes" : "No"}</td>
                <td className="py-3 px-6 text-center whitespace-nowrap">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2" onClick={() => handleUpdate(u._id)}>
                    Update
                  </button>
                  <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" onClick={() => handleDelete(u._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
