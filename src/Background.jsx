import React from "react";
import "./Background.css";

const emojis = ["😂", "🔥", "💀", "🎉", "👾", "💥"];

const Background = () => {
  return (
    <div className="bg-container">
      {emojis.map((emoji, i) => (
        <span key={i} className="floating-emoji">{emoji}</span>
      ))}
    </div>
  );
};

export default Background;
