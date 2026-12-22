import React from "react";
import { descriptions, endScreens } from "./flow";
const services = [
  "HDFC.svg",
  "SBI.svg",
  "Groww.png",
  "Zerodha.svg",
  "ICICI.png",
];
export function Intro({ skip }) {
  return (
    <button className="intro" onClick={skip} aria-label="Skip introduction">
      <div className="orbit">
        {services.map((logo, i) => (
          <span key={logo} style={{ "--a": i * 72 - 90 + "deg" }}>
            <i>
              <img src={logo} alt={logo.split(".")[0]} />
            </i>
          </span>
        ))}
      </div>
      <img className="word" src="brand.png" alt="Juspaid" />
    </button>
  );
}
export function Waves() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="aurora" />
      <div className="halo">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ "--index": i }}>
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
export function Notes({ id, back, home }) {
  const [title, detail, y = 445] = descriptions[id];
  const end = endScreens.includes(id);
  return (
    <aside
      className={"notes " + (id % 2 ? "left" : "right")}
      style={{ "--pos": Math.min(72, Math.max(22, y / 8.74)) + "%" }}
    >
      <svg
        viewBox="0 0 92 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
      >
        <path d="M90 4 Q42 0 6 36 M8 24L6 36L19 36" />
      </svg>
      <strong>{title}</strong>
      <p>{detail}</p>
      {end && (
        <div className="end">
          Flow ends here · <button onClick={back}>Back</button> or{" "}
          <button onClick={home}>Home</button>
        </div>
      )}
    </aside>
  );
}
