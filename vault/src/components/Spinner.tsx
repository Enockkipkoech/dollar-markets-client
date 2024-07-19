import React from "react";

const Spinner = () => {
  const spinnerStyle = {
    display: "inline-block",
    width: "30px",
    height: "30px",
    border: "4px solid rgba(0, 0, 0, 0.1)",
    borderRadius: "50%",
    borderTopColor: "#eee",
    animation: "spin 1s linear infinite",
  };

  const spinAnimation = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  return (
    <>
      <style>{spinAnimation}</style>
      <div style={spinnerStyle}></div>
    </>
  );
};

export default Spinner;
