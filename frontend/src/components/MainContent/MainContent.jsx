import { Link } from "react-router-dom";

function MainContent() {
  return (
    <>
      <main>
        <div className="container">
          <div className="body-top">
            <h5 className="text-center">NVCSOIXAM</h5>
            <p className="text-center h6">Đỉnh cao của sự sáng tạo</p>
            <div className="row">
              <div className="col-4 mx-auto border-bottom border-3 border-black"></div>
            </div>
            <div className="mt-2 text-center">
              <div
                className="nav-item dropdown btn btn-danger"
                style={{ width: "145px" }}
              >
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Chức năng
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/napnvc">
                      nạp nvc
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/rutnvc">
                      rút nvc
                    </Link>
                  </li>
                </ul>
              </div>
              <div
                className="btn btn-warning m-1"
                style={{ width: "145px" }}
              >
                Hướng dẫn
              </div>

              <div
                className="btn btn-success m-1"
                style={{ width: "145px" }}
              >
                Hỗ trợ
              </div>
            </div>
            <div className="row">
              <div className="col mx-auto border-bottom border-1 border-black mt-2"></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default MainContent;
