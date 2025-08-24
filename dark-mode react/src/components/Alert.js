import React from "react";

function Alert(props) {
  return (
    props.alert && (
      <div>
        <div
          className={`alert alert-warning alert-dismissible fade show bg-${props.mode}`}
          role="alert"
        >
          <strong>{props.alert.msg}</strong>
          {props.alert.type}
        </div>
      </div>
    )
  );
}

export default Alert;
