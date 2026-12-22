import React, { useState } from "react";
import { Forecast, PortfolioChart } from "./Charts";
import { money, Slider, Tabs, Action, Line } from "./ui";
import "@fontsource-variable/inter";
import "./live.css";

function Checkout() {
  const [card, pick] = useState(0),
    [paid, finish] = useState(false);
  return (
    <>
      <div className="choices">
        {["HDFC", "ICICI", "SBI"].map((name, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={card === i}
            onClick={() => {
              pick(i);
              finish(false);
            }}
          >
            <span>{card === i ? "✓" : ""}</span>
          </button>
        ))}
      </div>
      <div className="live offer">
        <Line>
          {["Offer applied", "Cashback after payment", "UPI"][card]}
          <b>{["−₹1,500", "₹250", "No offer"][card]}</b>
        </Line>
        <Action onClick={() => finish(true)}>
          {paid ? "Demo complete" : "Pay " + money(card ? 24999 : 23499)}
        </Action>
      </div>
    </>
  );
}
function Trip({ go }) {
  const remaining = 130000 - Number(sessionStorage.allocation || 0);
  const [i, set] = useState(0),
    months = i + 8,
    amount = Math.ceil(remaining / months),
    extra = amount - Math.ceil(remaining / 10);
  return (
    <>
      {remaining !== 130000 && (
        <div className="live remaining">{money(remaining)} still to fund</div>
      )}
      <div className="live date">
        <Tabs
          items={["Aug 2027", "Sep 2027", "Oct 2027"]}
          value={i}
          onChange={set}
        />
        <div className="panel">
          <strong>Jus AI</strong>
          <h3>
            {extra
              ? money(extra) + " more each month"
              : "Your current plan works"}
          </h3>
          I checked your last six months. After current commitments, you
          typically have ₹9,000 left each month.
        </div>
        <div className="panel lines">
          <Line>
            <b>From January</b>
            <b>Oct</b>
            <b>{["Aug", "Sep", "Oct"][i]}</b>
          </Line>
          <Line>
            Monthly transfers<b>10 → {months}</b>
          </Line>
          <Line>
            Monthly amount
            <b>
              {money(remaining / 10)} → {money(amount)}
            </b>
          </Line>
          <Line>
            Typical surplus left<b>₹9,000 → {money(9000 - extra)}</b>
          </Line>
        </div>
        <Action onClick={() => go(18)}>Review new schedule</Action>
        <Action soft onClick={() => go(18)}>
          Keep October
        </Action>
      </div>
    </>
  );
}
function Allocate({ go }) {
  const [n, set] = useState(30000);
  return (
    <div className="live allocation">
      <Slider
        label="Additional allocation"
        value={n}
        set={set}
        step={500}
        limit={35000}
      />
      <Line>
        <small>₹0</small>
        <small>₹35,000</small>
      </Line>
      <div className="panel">
        <strong>Jus AI</strong>
        <h3>
          Japan would be {+((100 * (120000 + n)) / 250000).toFixed(1)}% funded
        </h3>
        Your units stay in Groww. This changes their goal assignment, so your
        total wealth stays the same.
      </div>
      <Action
        onClick={() => {
          sessionStorage.setItem("allocation", n);
          go(18);
        }}
      >
        Link {money(n)} to Japan
      </Action>
    </div>
  );
}
function Saved({ id, from }) {
  const [saved, toggle] = useState(sessionStorage.solar === "yes");
  const [x, y] = {
    2: [204, 443],
    13: [350, 469],
    14: [253, 253],
    15: [360, 94],
  }[id];
  return (
    <button
      aria-label="Save Solara"
      aria-pressed={saved}
      style={{
        left: (x - 18) / 4.02 + "cqw",
        top: (y - 18 - from) / 4.02 + "cqw",
        width: "9cqw",
        height: "9cqw",
      }}
      onClick={() => {
        sessionStorage.solar = saved ? "no" : "yes";
        toggle(!saved);
      }}
    >
      {saved && (
        <svg width="55%" viewBox="0 0 24 24">
          <path fill="#0866ef" d="M4 2H20V23L12 17L4 23Z" />
        </svg>
      )}
    </button>
  );
}
export default function Controls({ id, go, from }) {
  if (id === 8) return <Checkout />;
  if (id === 11)
    return (
      <div className="live forecast">
        <Forecast go={go} />
      </div>
    );
  if (id === 12)
    return (
      <div className="live portfolio">
        <PortfolioChart />
      </div>
    );
  if (id === 19) return <Allocate go={go} />;
  if (id === 24) return <Trip go={go} />;
  const linked = Number(sessionStorage.allocation || 0);
  if (linked && (id === 3 || id === 17))
    return (
      <>
        {id === 17 && (
          <div className="live combined">{money(245000 + linked)}</div>
        )}
        <div
          className="live summary"
          style={{ top: (id === 3 ? 291 : 301) / 4.02 + "cqw" }}
        >
          <Line>
            Japan trip<b>{+(48 + linked / 2500).toFixed(1)}%</b>
          </Line>
          <small>{money(120000 + linked)} of ₹2.5L · Oct 2027</small>
          <div style={{ width: 48 + linked / 2500 + "%" }} />
        </div>
      </>
    );
  if (id === 18 && linked) {
    const n = Number(sessionStorage.allocation);
    return (
      <>
        <div className="live linked">
          <Line>
            <b>{money(120000 + n)}</b>
            {+(48 + n / 2500).toFixed(1)}%
          </Line>
          <div style={{ width: 48 + n / 2500 + "%" }} />
        </div>
        <div className="live newplan">
          With {money(n)} linked from Groww, {money(130000 - n)} remains. That’s{" "}
          {money((130000 - n) / 10)} a month through October.
        </div>
        <div className="live fund">{money(45000 + n)}</div>
      </>
    );
  }
  if ((id === 2 && from) || [13, 14, 15].includes(id))
    return <Saved id={id} from={from} />;
  return null;
}
