import logo from "../assets/nvcsoixam.png";
import "./Header.css";
import { navItem } from "../../data.js";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function NavItem({ title, src }) {
  return (
    <>
      <li className="nav-item">
        <Link className="nav-link border-bottom border-lg-0" to={src}>
          {title}
        </Link>
      </li>
    </>
  );
}

function Header() {
  const token = localStorage.getItem("token");
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload(); // reload để reset state user
  };

  return (
    <>
      <header className="header fixed-top">
        <nav className="navbar navbar-expand-lg bg-light border-bottom">
          <div className="container">
            {/* nav brand logo */}
            <Link className="navbar-brand" to="/">
              <img src={logo} alt="logo" />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              {/* menu item */}
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <NavItem {...navItem[0]} />
                <NavItem {...navItem[1]} />
                <NavItem {...navItem[2]} />
              </ul>
              {/* btn đăng nhập + đăng ký */}
              <div className="d-flex flex-column gap-1 flex-lg-row">
                {token ? (
                  <button onClick={handleLogout} className="btn btn-danger">
                    <i className="fa-solid fa-right-from-bracket"></i> ĐĂNG XUẤT
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-outline-success">
                      <i className="fa-solid fa-right-to-bracket"></i> ĐĂNG NHẬP
                    </Link>

                    <Link to="/register" className="btn btn-outline-danger">
                      <i className="fa-solid fa-user-plus"></i> ĐĂNG KÝ
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>
      <div className="end-header"></div>
    </>
  );
}

export default Header;
