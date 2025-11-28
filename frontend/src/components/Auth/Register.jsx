import { useState } from "react";
import API from "../../services/api";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", {
        username,
        email,
        password,
      });
      setMessage("Đăng ký thành công! Vui lòng đăng nhập");
    } catch (err) {
      setMessage(err.response?.data?.error || "Đăng ký thất bại");
    }
  };

  return (
    <>
      <div className="container login">
        <div className="form" style={{ paddingTop: "25px" }}>
          <div className="row justify-content-center">
            <h3 className="text-center">Đăng Ký</h3>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputAccount" className="form-label">
                    Tài khoản
                  </label>
                  <input
                    placeholder="Nhập tài khoản của bạn"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    className="form-control"
                    id="exampleInputAccount"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="exampleInputPassword1" className="form-label">
                    Mật khẩu
                  </label>
                  <input
                    placeholder="Nhập mật khẩu"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control"
                    id="exampleInputPassword1"
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="exampleFormControlInput1"
                    className="form-label"
                  >
                    Email address
                  </label>
                  <input
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="form-control"
                    id="exampleFormControlInput1"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-danger w-100 btn-login"
                >
                  Đăng ký
                </button>
                {message && <p>{message}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
