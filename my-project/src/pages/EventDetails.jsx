import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/EventDetails.css";

const eventsData = [
  {
    id: 1,
    title: "WHITE ROOSTER",
    date: "Thu March 05, 2026 - Sun April 12, 2026",
    image: "/images/white.jpg",
  },
  {
    id: 2,
    title: "UNTITLED VAMPIRE PLAY",
    date: "Thu June 04, 2026 - Sun July 12, 2026",
    image: "/images/vampire.jpg",
  },
];

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventsData.find(
    (item) => item.id === Number(id)
  );

  if (!event) return <h2>Event not found</h2>;

  return (
    <div className="event-details">
      <button onClick={() => navigate("/")}>
        ← Back
      </button>

      <h1>{event.title}</h1>
      <p>{event.date}</p>

      <img src={event.image} alt={event.title} />
    </div>
  );
};

export default EventDetails;