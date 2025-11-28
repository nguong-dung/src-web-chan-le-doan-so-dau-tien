import { useState } from "react";
import API, { setToken } from "../../services/api";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { username, password });
      const { token, user } = res.data;
      setToken(token);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user);
    } catch (err) {
      setError(err.response?.data?.error || "Đăng nhập thất bại");
    }
  };

  return (
    <>
      <div className="container login">
        <div className="form" style={{ paddingTop: "25px" }}>
          <div className="row justify-content-center">
            <h3 className="text-center">Đăng Nhập</h3>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputAccount" className="form-label">
                    Tài khoản
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Nhập tài khoản của bạn"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    id="exampleInputAccount"
                    aria-describedby="accountHelp"
                  />
                  <div id="accountHelp" className="form-text">
                    Chúng tôi sẽ không chia sẻ tài khoản của bạn với bất kỳ ai.
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputPassword1" className="form-label">
                    Mật khẩu
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id="exampleInputPassword1"
                  />
                </div>
                <div className="mb-3 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="exampleCheck1"
                  />
                  <label className="form-check-label" htmlFor="exampleCheck1">
                    Ghi nhớ đăng nhập
                  </label>
                </div>
                <button
                  type="submit"
                  className="btn btn-success w-100 btn-login"
                >
                  Đăng nhập
                </button>
              </form>
              {error}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
