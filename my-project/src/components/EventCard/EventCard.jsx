import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EventCard.css";

const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const toggleText = (e) => {
    e.stopPropagation(); // detail pagega o‘tib ketmasligi uchun
    setExpanded(!expanded);
  };

  return (
    <div
      className="event-card"
      onClick={() => navigate(`/event/${event.id}`)}
    >
      <div className="card-image">
        <img src={event.image} alt={event.title} />
        <div className="overlay"></div>
        <button className="book-btn">BOOK NOW</button>
      </div>

      <div className="card-content">
        <p className="date">{event.date}</p>
        <h3>{event.title}</h3>

        <p className={`desc ${expanded ? "expanded" : ""}`}>
          {event.description}
        </p>

        <span className="toggle-text" onClick={toggleText}>
          {expanded ? "Show less" : "Show more"}
        </span>
      </div>
    </div>
  );
};

export default EventCard;