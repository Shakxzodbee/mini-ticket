import React from "react";
import EventCard from "../components/EventCard/EventCard";
import "../components/EventCard/EventCard.css";
import img1 from '../assets/0959392e-61ca-4d74-89a4-b304977ce5b0.jpg'
import img2 from '../assets/016b1375-6277-4c6a-9d3a-23a133a3615b.jpg'
import { desc } from "framer-motion/client";

const eventsData = [
  {
    id: 1,
    title: "WHITE ROOSTER",
    date: "Thu March 05, 2026 - Sun April 12, 2026",
    image: img1,
    description:
      `Thu March 05, 2026 - Sun April 12, 2026

WHITE ROOSTER is a darkly funny tale of love, loss and the strange things we inherit. After a family tragedy, Min is pulled into a world of restless spirits, old curses and mysterious traditions. Her fiancé won’t stay dead, her sister won’t stay buried and a rooster won’t be ignored. Blending spooky folklore with offbeat humor, WHITE ROOSTER is a haunting tale of grief, family and the messiness of moving on. Show less`
  },
  {
    id: 2,
    title: "UNTITLED VAMPIRE PLAY",
    date: "Thu June 04, 2026 - Sun July 12, 2026",
    image: img2,
    description: `Thu June 04, 2026 - Sun July 12, 2026

Hilarity (and tragedy) ensue in the world premiere of UNTITLED VAMPIRE PLAY when Val, a vampire, is in a new relationship with a mortal, Dom, each having different ideas about where their relationship should go. Rose, Val’s progeny, wants Val to consider leaving the country, and on top of that, Val’s estranged brother has returned, coincidentally, as a serial killer terrorizes the streets of Chicago. UNTITLED VAMPIRE PLAY explores love, codependency, unwavering convictions and vampires. Show less`
  },
];

const Events = () => {
  return (
    <div className="events-page">
      <div className="events-container">
        <h1 className="events-title">EVENTS</h1>

        <div className="events-grid">
          {eventsData.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;