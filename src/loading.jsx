import React, { useLayoutEffect, useEffect, useRef, useState } from "react";

// Wait on the actual mounted elements. A successful request elsewhere in
// the page doesn't guarantee a previously failed image has recovered.
function decode(image, signal) {
  return new Promise((resolve, reject) => {
    const done = (error) => {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      error ? reject(error) : resolve();
    };
    const abort = () => done(Error("cancelled"));
    const timer = setTimeout(() => done(Error("timeout")), 12000);
    signal.addEventListener("abort", abort, { once: true });
    image.decode().then(() => done(), done);
  });
}

async function ensure(image, signal, round) {
  const url = new URL(image.src);
  for (let attempt = 0; attempt < 3; attempt++) {
    if (signal.aborted) return;
    if (attempt || (round && !image.naturalWidth)) {
      url.searchParams.set("retry", round * 3 + attempt);
      image.src = url.href;
    }
    try {
      await decode(image, signal);
      return;
    } catch (error) {
      if (attempt === 2 || error.message === "timeout" || signal.aborted) throw error;
    }
  }
}

export function useScreen(key) {
  const ref = useRef(null);
  const [state, set] = useState("loading");
  const [round, retry] = useState(0);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const controller = new AbortController();
    const root = ref.current;
    const images = Array.from(root.querySelectorAll("img")).filter(
      (image) => !image.hasAttribute("data-noncritical") &&
        (!image.closest("[data-deferred]") || image.closest("[data-deferred]") === root),
    );
    set(
      images.every((i) => i.complete && i.naturalWidth) ? "ready" : "loading",
    );
    const finish = (value) => {
      if (!controller.signal.aborted) set(value);
    };
    Promise.all(images.map((i) => ensure(i, controller.signal, round))).then(
      () => finish("ready"),
      () => finish("failed"),
    );
    return () => controller.abort();
  }, [key, round]);
  const status =
    state === "ready" ? null : (
      <div className="loadStatus" role="status">
        {state === "failed" ? (
          <button onClick={() => retry((v) => v + 1)}>
            Couldn’t load this screen. Try again
          </button>
        ) : (
          <span>Loading…</span>
        )}
      </div>
    );
  return { ref, status, state };
}

export function useNext(key, state) {
  useEffect(() => {
    if (state !== "ready" || navigator.connection?.saveData) return;
    const next =
      {
        2: [4, 7],
        4: [5],
        5: [6],
        7: [8],
        9: [11],
        12: [13],
        13: [14],
        14: [15],
        15: [16],
        17: [18],
        18: [19],
      }[key] || [];
    const timer = setTimeout(
      () =>
        next.forEach((id) => {
          const image = new Image();
          image.fetchPriority = "low";
          image.src = "screens/" + id + ".webp?v=2";
        }),
      1200,
    );
    return () => clearTimeout(timer);
  }, [key, state]);
}
