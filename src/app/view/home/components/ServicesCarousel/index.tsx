"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import "./index.css";

type MouseDrag = {
  pointerId: number;
  startX: number;
  startScroll: number;
};

function scrollOneCard(track: HTMLUListElement, direction: -1 | 1) {
  const [first, second] = track.children;
  if (!first || !second) return;

  const step =
    second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  track.scrollBy({ left: direction * step });
}

function getLoopWidth(track: HTMLUListElement) {
  const first = track.firstElementChild;
  const copy = track.querySelector("[data-loop-start]");
  if (!first || !copy) return 0;

  return copy.getBoundingClientRect().left - first.getBoundingClientRect().left;
}

function normalizeLoop(track: HTMLUListElement) {
  const width = getLoopWidth(track);
  if (width > 0 && track.scrollLeft >= width - 0.5) {
    track.scrollTo({
      left: Math.max(0, track.scrollLeft - width),
      behavior: "instant",
    });
  }
}

export function ServicesCarousel({ children }: { children: ReactNode }) {
  const trackId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const mouseDrag = useRef<MouseDrag | null>(null);
  const touching = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let settleTimer: number | undefined;
    const settleLoop = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (!mouseDrag.current && !touching.current) normalizeLoop(track);
      }, 120);
    };

    track.addEventListener("scroll", settleLoop, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      track.removeEventListener("scroll", settleLoop);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    normalizeLoop(track);
    if (direction === -1 && track.scrollLeft < 1) {
      track.scrollTo({ left: getLoopWidth(track), behavior: "instant" });
    }
    scrollOneCard(track, direction);
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    const track = event.currentTarget;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    event.preventDefault();
    track.setPointerCapture(event.pointerId);
    mouseDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
    track.setAttribute("data-dragging", "");
    track.scrollTo({ left: track.scrollLeft, behavior: "instant" });
  }

  function drag(event: PointerEvent<HTMLUListElement>) {
    const current = mouseDrag.current;
    if (!current || current.pointerId !== event.pointerId) return;

    event.currentTarget.scrollLeft =
      current.startScroll + current.startX - event.clientX;
  }

  function stopDrag(event: PointerEvent<HTMLUListElement>) {
    if (mouseDrag.current?.pointerId !== event.pointerId) return;

    mouseDrag.current = null;
    event.currentTarget.removeAttribute("data-dragging");
    normalizeLoop(event.currentTarget);
  }

  function trackTouch(event: TouchEvent<HTMLUListElement>) {
    if (event.type === "touchstart") {
      const track = event.currentTarget;
      track.scrollTo({ left: track.scrollLeft, behavior: "instant" });
    }
    touching.current = event.touches.length > 0;
  }

  return (
    <div className="services-carousel">
      <ul
        aria-label="Serviços disponíveis"
        className="services-carousel-cards"
        id={trackId}
        onLostPointerCapture={stopDrag}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onTouchCancel={trackTouch}
        onTouchEnd={trackTouch}
        onTouchStart={trackTouch}
        ref={trackRef}
        role="list"
        tabIndex={0}
      >
        {children}
      </ul>
      <button
        aria-controls={trackId}
        aria-label="Ver serviços anteriores"
        className="services-carousel-arrow services-carousel-previous"
        onClick={() => move(-1)}
        type="button"
      >
        <ChevronLeft aria-hidden="true" size={22} />
      </button>
      <button
        aria-controls={trackId}
        aria-label="Ver próximos serviços"
        className="services-carousel-arrow services-carousel-next"
        onClick={() => move(1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" size={22} />
      </button>
    </div>
  );
}
