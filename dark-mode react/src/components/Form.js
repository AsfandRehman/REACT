import React from "react";

export default function Form(props) {
  return (
    <div className="container my-32">
      <div className="mb-3 row container my-32">
        <label
          htmlFor="staticEmail"
          className={`col-sm-2 col-form-label text-${props.text}`}
        >
          Email
        </label> 
        <div className="col-sm-6">
          <input
            type="text"
            className={`form-control bg-${props.mode} text-${props.text}`}
            placeholder="@gmail.com"
          />
        </div>
      </div>
      <div className="mb-3 row container">
        <label
          htmlFor="inputPassword"
          className={`col-sm-2 col-form-label text-${props.text} `}
        >
          Password
        </label>
        <div className="col-sm-6">
          <input
            type="password"
            className={`form-control bg-${props.mode} text-${props.text}`}
            id="inputPassword"
          />
        </div>
      </div>
    </div>
  );
}
