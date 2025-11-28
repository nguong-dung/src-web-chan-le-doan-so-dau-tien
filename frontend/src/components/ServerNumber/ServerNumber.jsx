import "./SeverNumber.css";
import API from "../../services/api";
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ContentServerKetQua() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [gameRoundInfo, setGameRoundInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu game-round-info từ API
  const fetchGameRoundInfo = async () => {
    try {
      const token = localStorage.getItem("token");

      const boardRes = await API.get("/game/game-round-info", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const timeRes = await API.get("/game/current-time-left");
      setTimeLeft(timeRes.data.timeLeft);

      // boardRes.data.rounds là mảng 2 vòng
      const rounds = boardRes.data.rounds || [];
      const currentRound = rounds[0] || null; // vòng hiện tại
      const previousRound = rounds[1] || null; // vòng trước

      setGameRoundInfo(boardRes.data.gameRoundInfo);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    socket.on("timerUpdate", (time) => setTimeLeft(time));

    socket.on("newGameRound", (round) => {
      setGameRoundInfo((prev) => ({
        currentRound: round,
        previousRound: prev?.currentRound || null, // giữ vòng cũ làm vòng trước
      }));
      setTimeLeft(30); // đồng bộ với backend
    });

    fetchGameRoundInfo();

    return () => {
      socket.off("timerUpdate");
      socket.off("newGameRound");
    };
  }, []);
  return (
    <>
      {loading ? <p>Đang tải dữ liệu...</p> : <p></p>}
      <p>Mã phiên: {gameRoundInfo?.currentRound?.roundCode || "?????"}</p>
      <p>Máy chủ: NVCuong</p>
      <p>
        Kết quả giải trước:{" "}
        {gameRoundInfo?.previousRound?.previousResult || "?????"}
      </p>
      <p>Thời gian còn lại: {timeLeft} s</p>
      <p>
        Chẵn:{gameRoundInfo?.currentRound?.even || "0"} - Lẻ:
        {gameRoundInfo?.currentRound?.odd || "0"}
      </p>
      <p>
        Tài: {gameRoundInfo?.currentRound?.tai || "0"} - Xỉu:{" "}
        {gameRoundInfo?.currentRound?.xiu || "0"}
      </p>
      <p>Thời gian hoạt động: 24/24</p>
      <p>
        Lịch sử thưởng:{" "}
        {gameRoundInfo?.previousRound?.rewardHistory?.join(", ") || "chưa có"}
      </p>
    </>
  );
}

function ContentServerDuDoan() {
  const [typeGuessed, setTypeGuessed] = useState("");
  const [betCoin, setBetCoin] = useState("");
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));


  useEffect(() => {
    // Lắng nghe backend emit sự kiện khi vòng chơi kết thúc
    socket.on("userUpdate", (userUpdate) => {
      setUser(userUpdate);
    });

    return () => {
      socket.off("userUpdate");
    };
  }, []);

  const handleGuess = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Bạn chưa đăng nhập hoặc token hết hạn!");
    if (!typeGuessed) return alert("Vui lòng chọn loại cược!");
    if (!betCoin || betCoin <= 0) return alert("Vui lòng nhập số vàng hợp lệ!");

    try {
      await API.post(
        "/game/guess",
        { typeGuessed, betCoin: Number(betCoin) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTypeGuessed("");
      setBetCoin("");
    } catch (err) {
      console.error(err.response?.data?.error);
      alert(err.response?.data?.error || "Có lỗi xảy ra!");
    }
  };

  return (
    <>
      <div className="row mb-3">
        <div className="col-1 border text-center p-2 border-black text-warning rounded-start">
          <i className="fa-solid fa-coins"></i>
        </div>
        <div className="col-11 border p-2 border-black text-success rounded-end">
          {user?.coin || 0} coin
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-1 border text-center p-2 border-black text-warning rounded-start">
          <i className="fa-solid fa-coins"></i>
        </div>
        <div className="col-11 border p-2 border-black text-success rounded-end">
          {user?.achievements || 0} Thành tích
        </div>
      </div>

      <div className="col-12 text-center p-2 text-dudoan">Dự Đoán</div>

      <div className="row mb-3 g-2">
        <div className="col-6">
          <button
            type="button"
            className={`btn w-100 ${
              typeGuessed === "chan" ? "btn-dark" : "btn-success"
            }`}
            onClick={() => setTypeGuessed("chan")}
          >
            Chẵn
          </button>
        </div>
        <div className="col-6">
          <button
            type="button"
            className={`btn w-100 ${
              typeGuessed === "le" ? "btn-dark" : "btn-danger"
            }`}
            onClick={() => setTypeGuessed("le")}
          >
            Lẻ
          </button>
        </div>
        <div className="col-6">
          <button
            type="button"
            className={`btn w-100 ${
              typeGuessed === "tai" ? "btn-dark" : "btn-warning"
            }`}
            onClick={() => setTypeGuessed("tai")}
          >
            Tài
          </button>
        </div>
        <div className="col-6">
          <button
            type="button"
            className={`btn w-100 ${
              typeGuessed === "xiu" ? "btn-dark" : "btn-info"
            }`}
            onClick={() => setTypeGuessed("xiu")}
          >
            Xỉu
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col-1 border text-center p-2 border-black rounded-start d-flex align-items-center justify-content-center">
          <i className="fa-solid fa-gavel"></i>
        </div>
        <div className="col-11 border border-black rounded-end">
          <input
            type="number"
            className="form-control"
            placeholder="Nhập số vàng chơi"
            value={betCoin}
            onChange={(e) => setBetCoin(e.target.value)}
            style={{ border: "none", boxShadow: "none" }}
          />
        </div>
      </div>

      <div className="row text-center mt-3">
        <button
          type="button"
          className="btn btn-success w-100 btn-login"
          onClick={handleGuess}
        >
          CHƠI NGAY (Đặt Cược)
        </button>
      </div>
    </>
  );
}

function ServerNumber() {
  return (
    <>
      <div className="container mt-4 server">
        <div className="row g-2">
          <div className="col-12 col-lg-6">
            <div className="d-flex flex-column gap-3">
              <div className="border rounded bg-white ketqua">
                <h5 className="text-center">
                  <i className="fa-solid fa-rotate-left"></i>KẾT QUẢ
                </h5>
                <div className="content-server">
                  <ContentServerKetQua />
                </div>
              </div>

              <div className="border rounded bg-white dudoan">
                <h5 className="text-center">
                  <i className="fa-solid fa-gavel"></i>DỰ ĐOÁN
                </h5>
                <div className="content-server">
                  <ContentServerDuDoan />
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="border rounded bg-white h-100 chat d-flex flex-column">
              <h5 className="text-center">
                <i className="fa-regular fa-comments"></i>CHAT
              </h5>
              <div className="content-server flex-grow-1">
                <p>botchat: bạn đang hoạt động tại server 1</p>
                <p>botchat: server 1 vẫn đang hoạt động bình thường.</p>
                <p>botchat: chúc các bạn một buổi sáng tốt lành.</p>
                <p>botchat: hãy đặt cược vui vẽ nhé.</p>
              </div>
              <div className="chat-content mt-auto">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <label
                    htmlFor="exampleInputAccount"
                    className="form-label m-0"
                  >
                    Box chat:
                  </label>
                  <button className="btn btn-success btn-sm" type="submit">
                    Gửi
                  </button>
                </div>

                <input
                  type="text"
                  className="form-control"
                  id="exampleInputAccount"
                  placeholder="Nhập nội dung chat"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServerNumber;
