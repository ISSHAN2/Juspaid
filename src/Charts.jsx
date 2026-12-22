import React, { useState } from "react";
import { money, Tabs, Slider, Action, Stat, Line } from "./ui";
const periods = ["1D", "1W", "1M", "6M", "1Y", "All"];
export function PortfolioChart() {
  const [range, select] = useState(4),
    [index, move] = useState(null);
  const values = Array.from({ length: 41 }, (_, i) => {
    let j = i - 40;
    return Math.round(
      500000 +
        [4280, 6620, 10500, 28900, 42600, 80000][range] *
          (j / 40 +
            0.09 * Math.sin(j * (0.4 + 0.08 * range)) +
            0.055 * Math.sin(j * 2.38)),
    );
  });
  const min = Math.min(...values),
    max = Math.max(...values);
  const point = (i) => [i * 9, 118 - ((values[i] - min) / (max - min)) * 107];
  const path = values
    .map((_, i) => (i ? "L" : "M") + point(i).join(" "))
    .join(" ");
  const track = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    move(
      Math.max(
        0,
        Math.min(40, Math.round(((e.clientX - rect.x) * 40) / rect.width)),
      ),
    );
  };
  const dates = [
    ["9:15", "11:00", "13:00", "15:30"],
    ["Wed", "Thu", "Fri", "Tue"],
    ["Nov 22", "Dec 1", "Dec 12", "Dec 22"],
    ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ["Jan", "Mar", "May", "Jul", "Sep", "Dec"],
    ["2023", "2024", "2025", "2026"],
  ];
  return (
    <>
      <small>Portfolio value · Zerodha + Groww</small>
      <div className="price">{money(values[index ?? 40])}</div>
      <b className="gain">
        {index === null ? (
          "+₹4,280 (0.86%) today"
        ) : (
          <>
            ↗ {money(values[index] - values[0])} (
            {((values[index] / values[0] - 1) * 100).toFixed(2)}%){" "}
            {periods[range]}
          </>
        )}
      </b>
      <svg
        className="plot"
        viewBox="0 0 360 130"
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={() => move(null)}
        onPointerUp={() => move(null)}
      >
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stopColor="#187dff" stopOpacity=".22" />
            <stop offset="1" stopColor="#187dff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 65, 100].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "H360"}
            stroke="#dce5f5"
            strokeDasharray="3 4"
          />
        ))}
        <path d={path + "L360 128H0Z"} fill="url(#area)" />
        <path
          key={range}
          d={path}
          stroke="#0763ee"
          fill="none"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength="1"
          className="trace"
        />
        {index !== null && (
          <g>
            <path d={"M" + index * 9 + " 0v130"} stroke="#839cc7" />
            <circle
              cx={point(index)[0]}
              cy={point(index)[1]}
              r="5"
              fill="#006fff"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>
      <Line>
        {dates[range].map((x) => (
          <small key={x}>{x}</small>
        ))}
      </Line>
      <Tabs items={periods} value={range} onChange={select} />
    </>
  );
}
export function Forecast({ go }) {
  const [duration, D] = useState(1),
    [deposit, P] = useState(12000),
    [increase, I] = useState(10),
    [rate, R] = useState(10);
  const years = [1, 2, 5, 10][duration],
    balance = [500000],
    cash = [500000];
  for (let i = 0; i < years * 12; i++) {
    let amt = deposit * (1 + increase / 100) ** Math.floor(i / 12);
    balance.push(balance[i] * (1 + rate / 100) ** (1 / 12) + amt);
    cash.push(cash[i] + amt);
  }
  const end = balance.at(-1),
    draw = (arr) =>
      arr
        .map(
          (v, i) =>
            (i ? "L" : "M") +
            (126 + (i * 230) / (arr.length - 1)) +
            " " +
            (89 - (70 * (v - 500000)) / Math.max(1, end - 500000)),
        )
        .join(" ");
  return (
    <>
      <small>Estimated portfolio · December {2026 + years}</small>
      <div className="price">₹{(end / 100000).toFixed(2)} lakh</div>
      <p>From ₹5 lakh today, including monthly deposits.</p>
      <svg viewBox="0 0 360 130" className="plot">
        <path
          d="M0 119l8 -5 6 3 13 -9 5 2 9 -7 16 7 14 -9 13 2 9 -6 10 4 12 -10 11 -2"
          stroke="#1266fb"
          fill="none"
          strokeWidth="2"
        />
        <path d="M126 8V123" stroke="#b4c0ce" />
        <path
          d={draw(cash)}
          stroke="#94a5be"
          strokeDasharray="5 4"
          fill="none"
        />
        <path
          d={draw(balance)}
          stroke="#0069eb"
          strokeWidth="3"
          strokeDasharray="6 4"
          fill="none"
        />
        <circle cx="126" cy="89" r="5" fill="#086cf5" />
      </svg>
      <Line>
        <small>Jan 26</small>
        <small>Today</small>
        <small>Dec {2026 + years}</small>
      </Line>
      <Tabs
        items={["1 year", "2 years", "5 years", "10 years"]}
        value={duration}
        onChange={D}
      />
      <Slider
        value={deposit}
        set={P}
        step={500}
        limit={30000}
        label="Monthly investment"
      />
      <Slider
        value={increase}
        set={I}
        unit="%"
        limit={20}
        label="Annual SIP increase"
      />
      <Slider
        value={rate}
        set={R}
        unit="%"
        limit={18}
        label="Assumed annual return"
      />
      <Line cls="panel">
        <Stat label="New deposits" value={money(cash.at(-1) - 500000)} />
        <Stat label="Estimated gain" value={money(end - cash.at(-1))} />
      </Line>
      <small>Illustrative returns · Actual results can vary.</small>
      <Action onClick={() => go(12)}>Review investment plan</Action>
    </>
  );
}
