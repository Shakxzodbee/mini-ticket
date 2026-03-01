import React from "react";
import "./SubNavbar.css";

const SubNavbar = () => {
  return (
    <div className="subnav">
      <div className="subnav-container">
        <ul className="subnav-menu">
          <li className="active">EVENTS</li>
          <li>MEMBERSHIPS</li>
          <li>GIFT CERTIFICATES</li>
          <li>MONTHLY GIVING</li>
          <li>DONATE NOW</li>
          <li>COME AS YOU AREN'T BALL</li>
        </ul>
      </div>
    </div>
  );
};

export default SubNavbar;