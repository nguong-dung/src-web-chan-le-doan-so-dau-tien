import "./HistoryUser.css";
import API from "../../services/api";
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ContentHistoryUser() {
  const [guesses, setGuesses] = useState([]);

  // Lấy dữ liệu leaderboard từ API
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return; // không gọi API nếu chưa login

      const historyRes = await API.get("/game/history", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGuesses(historyRes.data.guesses);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();

    // Lắng nghe backend emit sự kiện khi vòng chơi kết thúc
    socket.on("historyUpdate", (updatedGuesses) => {
      setGuesses(updatedGuesses);
    });

    return () => {
      socket.off("historyUpdate");
    };
  }, []);

  return (
    <>
      {guesses.map((g, index) => (
        <tr key={g.id}>
          <th scope="col">{index + 1}</th>
          <th scope="col">{g.typeGuessed}</th>
          <th scope="col">{g.betCoin}</th>
          <th scope="col">{g.resultNumber}</th>
          <th scope="col">{g.resultGame}</th>
          <th scope="col">{g.status}</th>
          <th scope="col">{g.resultCoin}</th>
          <th scope="col">{g.createdAt}</th>
        </tr>
      ))}
    </>
  );
}

function HistoryUser() {
  return (
    <>
      <div className="container mt-5 history-user rounded text-center">
        <h2>
          <i className="fa-solid fa-clock-rotate-left"></i>Lịch Sử
        </h2>
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th scope="col">stt</th>
              <th scope="col">Đoán</th>
              <th scope="col">Coin đặt cược</th>
              <th scope="col">Kết quả số</th>
              <th scope="col">Kết quả chữ</th>
              <th scope="col">Kết quả</th>
              <th scope="col">Nhận</th>
              <th scope="col">Thời gian</th>
            </tr>
          </thead>
          <tbody>
            <ContentHistoryUser />
          </tbody>
        </table>
      </div>
    </>
  );
}

export default HistoryUser;
