import img1 from "./assets/1.png";
import img2 from "./assets/2.png";
import img3 from "./assets/3.png";
import img4 from "./assets/4.png";
import img5 from "./assets/5.png";

import React, { useState } from "react";
import { FaStar } from "react-icons/fa"; // ⭐ import
import "./App.css";

function App() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const emojis = [img1, img2, img3, img4, img5];

  const messages = [
    "Rate your experience",
    "I just hate it",
    "I don't like it",
    "It is awesome",
    "I just like it",
    "I love it",
  ];

  return (
    <div className="container">
      <div className="content">
        <div className="outer">
          <div
            className="emojis"
            style={{
              transform: `translateY(-${
                rating > 0 ? (rating - 1) * 135 : 0
              }px)`,
            }}
          >
            {emojis.map((img, index) => (
              <li key={index}>
                <img src={img} alt="" className="eh" />
              </li>
            ))}
          </div>
        </div>

        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              size={30}
              style={{
                color: star <= (hover || rating) ? "#FED151" : "#ccc",
                cursor: "pointer",
                margin: "0 3px",
              }}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            />
          ))}
        </div>
      </div>

      <div className="footer">
        <span className="text">{messages[rating]}</span>
        <span className="numb">{rating} out of 5</span>
      </div>
    </div>
  );
}

export default App;