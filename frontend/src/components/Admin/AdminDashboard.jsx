import { useEffect, useState } from "react";
import API from "../../services/api";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleLock = async (id, lock) => {
    await API.post(`/admin/user/${id}/lock`, { lock });
    fetchUsers();
  };

  const changeCoin = async (id, amount) => {
    await API.post(`/admin/user/${id}/coin`, {
      amount,
      description: "Admin update",
    });
    fetchUsers();
  };


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    
    <div className="container py-4">
      <h2 className="text-center mb-4">CHÀO ANH CƯỜNG DZ</h2>
      <div className="table-responsive">
        <table className="table table-bordered shadow-sm table-striped">
          <thead className="table-light">
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th className="text-center">số Coin</th>
              <th className="text-center">số coinVIP</th>
              <th className="text-center">Khóa acc</th>
              <th className="text-center">Quyền hạn</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td className="text-center">{u.coin}</td>
                <td className="text-center">{u.coinVIP}</td>
                <td className="text-center">{u.isLocked ? "Yes" : "No"}</td>
                <td className="text-center">
                  <button
                    className="btn btn-warning btn-sm me-1"
                    onClick={() => toggleLock(u.id, !u.isLocked)}
                  >
                    {u.isLocked ? "Unlock" : "Lock"}
                  </button>
                  <button
                    className="btn btn-success btn-sm me-1"
                    onClick={() => changeCoin(u.id, 100)}
                  >
                    +100
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => changeCoin(u.id, -50)}
                  >
                    -50
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
