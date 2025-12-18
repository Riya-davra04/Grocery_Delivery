import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Users = () => {
  const { axios, isSeller, navigate } = useAppContext();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/seller/users", { withCredentials: true });
      if (data.success) {
        setUsers(Array.isArray(data.users) ? data.users : []);
      } else {
        toast.error(data.message || "Failed to load users");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("You are not authorized. Please log in again.");
        navigate("/seller-login");
      } else {
        toast.error(error.message || "Error fetching users");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSeller) {
      fetchUsers();
    } else {
      fetchUsers();
    }
  }, [isSeller]);

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll">
      <div className="md:p-10 p-4 space-y-4">
        <h2 className="text-lg font-medium">Registered Users</h2>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : users.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Name</th>
                  <th className="text-left p-3 border-b">Email</th>
                  <th className="text-left p-3 border-b">Registered At</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{u.name}</td>
                    <td className="p-3 border-b">{u.email}</td>
                    <td className="p-3 border-b">
                      {u.createdAt ? new Date(u.createdAt).toLocaleString() : "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;
