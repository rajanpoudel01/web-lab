import React from "react";

function Input(props) {
  return (
    <div>
      <input
        type={props.type}
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
      />
      <br /><br />
    </div>
  );
}

export default Input;