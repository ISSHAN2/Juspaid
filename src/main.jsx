import { useScreen, useNext } from "./loading";
import Controls from "./Controls";
import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { flow, active, tabs, descriptions, endScreens } from "./flow";
import { Intro, Waves, Notes } from "./Presentation";
import "./style.css";

const src = (id) => "screens/" + id + ".webp?v=2";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const names = ["Home", "Pay", "Jus AI", "Wealth", "Activity"];
function Navigation({ id, go }) {
  const canvas = useRef(null);
  const [navReady, setNavReady] = useState(false);
  useLayoutEffect(() => {
    const ctx = canvas.current.getContext("2d");
    const img = canvas.current.parentNode.querySelector("img");
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      // Recolour the existing tab glyphs without changing their stroke weights.
      const pixels = ctx.getImageData(0, 0, 804, 172),
        d = pixels.data;
      [106, 254, 402, 550, 696].forEach((x, i) => {
        if (i === 2) return;
        const to = tabs[i] === active(id) ? [6, 76, 220] : [76, 91, 120];
        for (let y = 60; y < 148; y++)
          for (let j = x - 58; j < x + 58; j++) {
            let pos = 4 * (804 * y + j),
              alpha = Math.max(
                0,
                Math.min(1, (245 - d[pos]) / (i === 0 ? 239 : 169)),
              );
            if (alpha > 0.05)
              to.forEach(
                (v, c) =>
                  (d[pos + c] = [249, 250, 253][c] * (1 - alpha) + alpha * v),
              );
          }
      });
      ctx.putImageData(pixels, 0, 0);
      setNavReady(true);
    };
    if (img.complete && img.naturalWidth) img.onload();
    return () => (img.onload = null);
  }, [id]);
  return (
    <nav data-nav-ready={navReady}>
      <img data-noncritical hidden style={{ display: "none" }} src="nav.png" alt="" />
      <canvas width="804" height="172" ref={canvas} />
      {tabs.map((t, i) => (
        <button
          aria-label={names[i]}
          aria-current={active(id) === t ? "page" : undefined}
          key={t}
          onClick={() => go(t)}
        >{!navReady && <span className="nav-fallback">{names[i]}</span>}</button>
      ))}
    </nav>
  );
}
function Art({ id, go, back, from = 0, to = 788, deferred = false }) {
  const zones = (flow[id] || []).filter((a) => a[2] >= from && a[2] < to);
  const region = ([dest, x, y, w, h], i) => (
    <button
      key={i}
      aria-label={dest === -1 ? "Back" : descriptions[dest][0]}
      onClick={dest === -1 ? back : () => go(dest)}
      style={{
        left: x / 4.02 + "%",
        top: (y - from) / 4.02 + "cqw",
        width: w / 4.02 + "%",
        height: h / 4.02 + "cqw",
      }}
    />
  );
  return (
    <div className="art" style={{ height: (to - from) / 4.02 + "cqw" }}>
      <img
        draggable="false"
        fetchPriority={deferred ? "low" : "high"}
        src={src(id)}
        alt={descriptions[id][0]}
        style={{ top: -from / 4.02 + "cqw" }}
      />
      {zones.map(region)}
      <Controls id={id} go={go} from={from} />
      {![2, 3, 7, 9, 12, 13, 17, 20, 21].includes(id) &&
        region([-1, 0, 43, 65, 85], "back")}
    </div>
  );
}
// The second home frame has its own loading boundary: it must never block
// the visible home screen, navigation, or recovery of another image.
function DeferredHome({ go, back }) {
  const { ref, status, state } = useScreen("home-lower");
  return (
    <div className="deferred-art" ref={ref} data-deferred data-load={state}>
      <Art id={3} from={110} to={786} go={go} back={back} deferred />
      {status}
    </div>
  );
}
function Story({ id, go, back }) {
  const [paused, pause] = useState(false);
  const previous = () => (id === 4 ? back() : go(id - 1));
  const next = () => (id === 6 ? back() : go(id + 1));
  const start = useRef(0);
  return (
    <div
      className="story"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 55) dx > 0 ? previous() : next();
      }}
    >
      <img src={src(id)} alt={descriptions[id][0]} />
      <div className="progress">
        {[4, 5, 6].map((n) => (
          <span key={n}>
            <i
              className={n === id ? "running" : ""}
              style={{
                width: n < id ? "100%" : 0,
                animationPlayState: paused ? "paused" : "running",
              }}
              onAnimationEnd={n === id ? next : undefined}
            />
          </span>
        ))}
      </div>
      <button
        className="pause"
        aria-label={paused ? "Resume" : "Pause"}
        onClick={() => pause(!paused)}
      >
        {paused ? "▶" : ""}
      </button>
      <button className="close" aria-label="Close story" onClick={back} />
      <button className="prev" aria-label="Previous story" onClick={previous} />
      <button
        className="next"
        aria-label={id === 6 ? "Finish story" : "Next story"}
        onClick={next}
      />
    </div>
  );
}
function Splash({ open }) {
  return (
    <button className="splash" aria-label="Open Juspaid" onClick={open}>
      <img className="splash-mark" src={src(1)} alt="Juspaid" />
      <img className="splash-type" src={src(1)} alt="" />
      <img className="splash-card" src={src(1)} alt="" />
    </button>
  );
}
function App() {
  // Open the interactive prototype immediately. The full cinematic opening is still replayable.
  const [phase, setPhase] = useState("app");
  const [id, setId] = useState(2),
    [lower, lowerSet] = useState(false);
  const scroll = useRef(null),
    saved = useRef(0);
  function replay() {
    sessionStorage.removeItem("allocation");
    sessionStorage.removeItem("solar");
    saved.current = 0;
    history.replaceState({ id: 2 }, "");
    setId(2);
    lowerSet(false);
    setPhase("intro");
  }
  function navigate(next, dir) {
    document.documentElement.dataset.direction = dir;
    if (!document.startViewTransition || motion.matches) {
      setId(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setId(next)));
  }
  const screenKey = phase === "app" ? id : phase;
  const { ref, status, state } = useScreen(screenKey);
  useNext(screenKey, state);
  const story = id >= 4 && id <= 6;
  const visible = phase === "splash" ? 1 : id === 2 && lower ? 3 : id;
  useEffect(() => {
    history.replaceState({ id: 2 }, "");
    const change = () => {
      setPhase("app");
      navigate(history.state?.id || 2, "back");
    };
    const key = (e) => {
      if (e.key === "r" && !e.metaKey && !e.ctrlKey) replay();
      if (e.key === "Escape")
        history.state?.id !== 2 ? history.back() : setPhase("app");
    };
    window.addEventListener("popstate", change);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("popstate", change);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (phase === "app") return;
    const timer = setTimeout(
      () => setPhase(phase === "intro" ? "splash" : "app"),
      phase === "intro" ? 1450 : 1350,
    );
    return () => clearTimeout(timer);
  }, [phase]);
  useLayoutEffect(() => {
    if (scroll.current) {
      scroll.current.scrollTop = id === 2 ? saved.current : 0;
      lowerSet(id === 2 && saved.current > 180);
    }
  }, [id, phase]);
  function go(target) {
    if (id === target) {
      scroll.current?.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (id === 2) saved.current = scroll.current.scrollTop;
    if (target === 2) saved.current = 0;
    if (story && target >= 4 && target <= 6)
      history.replaceState({ id: target }, "");
    else history.pushState({ id: target }, "");
    navigate(target, tabs.includes(target) ? "tab" : "forward");
  }
  function back() {
    if (id !== 2) history.back();
  }
  return (
    <div className={"stage phase-" + phase}>
      <Waves />
      {phase === "app" && (
        <button className="replay" onClick={replay} title="Replay intro (R)">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M3 4v6h6 M3.5 9A9 9 0 1 1 4 16" />
          </svg>{" "}
          Replay intro
        </button>
      )}
      {phase === "intro" ? (
        <Intro skip={() => setPhase("app")} />
      ) : (
        <div className="device">
          <div className="display" ref={ref} data-load={state}>
            {status}
            {phase === "splash" ? (
              <Splash open={() => setPhase("app")} />
            ) : story ? (
              <Story key={id} id={id} go={go} back={back} />
            ) : (
              <>
                <div
                  className="scroll"
                  key={id}
                  ref={scroll}
                  onScroll={(e) =>
                    id === 2 && lowerSet(e.currentTarget.scrollTop > 180)
                  }
                >
                  {id === 2 ? (
                    <>
                      <div className="sticky">
                        <Art id={2} to={127} go={go} back={back} />
                        <button
                          className="restart"
                          aria-label="Replay intro from logo"
                          onClick={replay}
                        />
                      </div>
                      <Art id={2} from={127} to={742} go={go} back={back} />
                      <DeferredHome go={go} back={back} />
                    </>
                  ) : (
                    <Art
                      id={id}
                      to={id === 26 ? 793 : 787}
                      go={go}
                      back={back}
                    />
                  )}
                </div>
                <Navigation id={id} go={go} />
              </>
            )}
          </div>
          <Notes key={visible} id={visible} back={back} home={() => go(2)} />
          {endScreens.includes(visible) && (
            <div className="mobileEnd">
              Flow ends here · <button onClick={back}>Back</button> or{" "}
              <button onClick={() => go(2)}>Home</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
