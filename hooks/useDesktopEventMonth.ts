"use client";

import { useCallback, useEffect, useRef } from "react";
import { getEventMonthAtScrollLine } from "@/lib/eventCalendarScroll";

// Same breakpoint as the two-column event grid and sticky calendar.
const DESKTOP = "(min-width: 80rem)";
const CARD_SELECTOR = "[data-event-date]";

function layoutTop(element: HTMLElement) {
    let top = 0;
    let current: HTMLElement | null = element;
    while (current) {
        top += current.offsetTop;
        current = current.offsetParent as HTMLElement | null;
    }
    return top;
}

export function useDesktopEventMonth(onMonth: (month: string) => void) {
    const manual = useRef(false);
    const releaseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const stopManual = useCallback(() => {
        manual.current = false;
        if (releaseTimer.current !== null) {
            clearTimeout(releaseTimer.current);
            releaseTimer.current = null;
        }
    }, []);

    // A calendar click already selected the intended month. Don't flip
    // through intermediate months while its smooth scroll is in progress.
    const releaseAfterScroll = useCallback(() => {
        if (releaseTimer.current !== null) clearTimeout(releaseTimer.current);
        releaseTimer.current = setTimeout(stopManual, 200);
    }, [stopManual]);

    useEffect(() => {
        const desktop = window.matchMedia(DESKTOP);
        let frame = 0;
        const update = () => {
            frame = 0;
            if (!desktop.matches || manual.current) return;
            const cards = Array.from(
                document.querySelectorAll<HTMLElement>(CARD_SELECTOR),
                (card) => ({
                    date: card.dataset.eventDate ?? "",
                    // Offset positions ignore the stagger animation transforms.
                    top: layoutTop(card),
                }),
            );
            const line =
                window.scrollY + Math.min(window.innerHeight * 0.4, 240);
            const month = getEventMonthAtScrollLine(cards, line);
            if (month) onMonth(month);
        };
        const schedule = () => {
            if (desktop.matches && !frame)
                frame = requestAnimationFrame(update);
        };
        const scroll = () => {
            if (!desktop.matches) return;
            if (manual.current) releaseAfterScroll();
            schedule();
        };
        const interrupt = () => {
            if (!manual.current) return;
            stopManual();
            schedule();
        };
        const onKey = (event: KeyboardEvent) => {
            if (
                [
                    "ArrowDown",
                    "ArrowUp",
                    "PageDown",
                    "PageUp",
                    "Home",
                    "End",
                    " ",
                ].includes(event.key)
            )
                interrupt();
        };
        const breakpoint = () => {
            stopManual();
            schedule();
        };
        window.addEventListener("scroll", scroll, { passive: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("wheel", interrupt, { passive: true });
        window.addEventListener("touchstart", interrupt, { passive: true });
        window.addEventListener("keydown", onKey);
        desktop.addEventListener("change", breakpoint);
        schedule();
        return () => {
            cancelAnimationFrame(frame);
            stopManual();
            window.removeEventListener("scroll", scroll);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("wheel", interrupt);
            window.removeEventListener("touchstart", interrupt);
            window.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", breakpoint);
        };
    }, [onMonth, releaseAfterScroll, stopManual]);

    return useCallback(
        (selector: string) => {
            const target = document.querySelector<HTMLElement>(selector);
            if (!target) return;
            if (window.matchMedia(DESKTOP).matches) {
                const month = target.dataset.eventDate?.slice(0, 7);
                if (month) onMonth(month);
                manual.current = true;
                releaseAfterScroll();
            }
            target.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                block: "start",
                inline: "start",
            });
        },
        [onMonth, releaseAfterScroll],
    );
}
