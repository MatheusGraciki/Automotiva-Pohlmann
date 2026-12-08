"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useEffect,
  useId,
  useRef,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import "./index.css";

const legacyScrollEndDelay = 120;

type MouseDrag = {
  pointerId: number;
  startX: number;
  startScroll: number;
};

function getLoopWidth(track: HTMLUListElement) {
  const first = track.firstElementChild;
  const copy = track.querySelector("[data-loop-start]");
  if (!first || !copy) return 0;

  return copy.getBoundingClientRect().left - first.getBoundingClientRect().left;
}

function normalizeLoop(track: HTMLUListElement, width = getLoopWidth(track)) {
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
  const isTouching = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const settleLoop = () => {
      if (!mouseDrag.current && !isTouching.current) normalizeLoop(track);
    };

    if ("onscrollend" in document.documentElement) {
      track.addEventListener("scrollend", settleLoop);
      return () => track.removeEventListener("scrollend", settleLoop);
    }

    let timer: number | undefined;
    function scheduleSettle() {
      window.clearTimeout(timer);
      timer = window.setTimeout(settleLoop, legacyScrollEndDelay);
    }

    track.addEventListener("scroll", scheduleSettle, { passive: true });
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener("scroll", scheduleSettle);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const [first, second] = track.children;
    if (!first || !second) return;

    const step =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const width = getLoopWidth(track);
    normalizeLoop(track, width);
    if (direction === -1 && width > 0 && track.scrollLeft < 1) {
      track.scrollTo({ left: width - step, behavior: "instant" });
      return;
    }

    track.scrollBy({ left: direction * step });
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
    isTouching.current = event.touches.length > 0;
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
        {Children.map(children, (card) => (
          <li>{card}</li>
        ))}
        {Children.map(children, (card, index) => (
          <li
            aria-hidden="true"
            data-loop-start={index === 0 ? "" : undefined}
            inert
          >
            {card}
          </li>
        ))}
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
