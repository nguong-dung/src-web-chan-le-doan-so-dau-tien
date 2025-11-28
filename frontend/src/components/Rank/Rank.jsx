import API from "../../services/api";
import React, { useState, useEffect } from "react";

function ContentRank() {
  const [leaderboard, setLeaderboard] = useState([]);

  // Lấy dữ liệu leaderboard từ API
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const boardRes = await API.get("/game/leaderboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaderboard(boardRes.data.leaderboard);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  const rewards = [10000000, 5000000, 3000000, 1000000, 500000, 300000, 100000];
  return (
    <>
      {leaderboard.map((u, index) => (
        <tr key={u.username}>
          <th scope="col">{index + 1}</th>
          <th scope="col">{u.username}</th>
          <th scope="col">{u.achievements} điểm</th>
          <th scope="col">{rewards[index]} coinVIP</th>
        </tr>
      ))}
    </>
  );
}

function Rank() {
  return (
    <div className="container mt-5 history-user rounded text-center">
      <h2>
        <i className="fa-solid fa-ranking-star"></i> Bảng xếp hạng
      </h2>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th scope="col">Hạng</th>
            <th scope="col">Tên</th>
            <th scope="col">Thành tích</th>
            <th scope="col">Phần Thưởng</th>
          </tr>
        </thead>
        <tbody>
          <ContentRank />
        </tbody>
      </table>
    </div>
  );
}

export default Rank;
