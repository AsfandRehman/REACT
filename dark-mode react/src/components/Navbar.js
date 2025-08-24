import React from "react";
import { Link } from "react-router-dom";

export default function Navbar(props) {
  return (
    <div>
      <nav className={`navbar navbar-expand-lg bg-${props.mode}`}>
        <div className="container-fluid">
          <a className={`navbar-brand text-${props.text}`} href="/">
            TextUtils
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className={`nav-link text-${props.text}`} to="/form">
                  Form
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link text-${props.text}`} to="/text">
                  Text
                </Link>
              </li>
            </ul>
          </div>
          <div className="form-check form-switch mx-6">
            <input
              className="form-check-input"
              type="checkbox"
              onClick={props.toggleStyle}
              role="switch"
              id="flexSwitchCheckDefault"
            />
            <label
              className={`form-check-label text-${props.text}`}
              htmlFor="flexSwitchCheckDefault"
            >
              {props.btn}
            </label>
          </div>
        </div>
      </nav>
    </div>
  );
}
