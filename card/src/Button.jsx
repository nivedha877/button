
import React from 'react';

function Button({ label, textColor, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        color: textColor,
        padding: '10px 20px',
        fontSize: '14px',
        cursor: 'pointer',
        border: '1px solid #ccc',
        borderRadius: '5px',
        backgroundColor: 'white'
      }} >
      {label}
    </button>

  );
}

export default Button;
