import React from "react";
export const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export function Line({ children, onClick, cls = "", label }) {
  let E = onClick ? "button" : "div";
  return (
    <E aria-label={label} onClick={onClick} className={"flex " + cls}>
      {children}
    </E>
  );
}
export function Action({ children, onClick, soft = false }) {
  return (
    <button className={"cta " + (soft ? "soft" : "")} onClick={onClick}>
      {children}
    </button>
  );
}
export function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs">
      {items.map((name, i) => (
        <button
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          key={name}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
export const Stat = ({ label, value }) => (
  <div>
    <small>{label}</small>
    <h3>{value}</h3>
  </div>
);
export function Slider({ value, set, limit, step = 1, unit = "", label }) {
  return (
    <label className="range">
      <Line>
        {label}
        <b>{unit ? value + unit : money(value)}</b>
      </Line>
      <input
        aria-label={label}
        type="range"
        min="0"
        max={limit}
        value={value}
        step={step}
        onChange={(e) => set(+e.target.value)}
        style={{ "--filled": (value / limit) * 100 + "%" }}
      />
    </label>
  );
}
