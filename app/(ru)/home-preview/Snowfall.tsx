"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./winter.module.css";

// Открытый контур: SVG сам замыкает заливку, а снежинки не попадают на нижнюю грань.
const contour =
    "M0 32V28 C3 18 27 23 43 16 S72 7 88 8 C113 0 136 6 157 13 S187 16 198 18 C231 26 248 14 279 17 S325 26 363 21 C381 19 387 12 407 13 C421 14 436 7 460 11 C482 15 482 19 516 19 C555 19 560 25 601 22 C631 20 639 16 661 17 C694 18 701 5 738 6 C760 -1 790 4 805 9 C828 16 833 12 851 15 C890 25 914 23 947 19 C972 16 978 18 997 21 C1035 26 1055 18 1078 18 C1111 17 1116 7 1142 9 C1168 9 1183 20 1214 19 S1276 15 1280 28 V32";

export default function Snowfall() {
    const ridge = useRef<SVGPathElement>(null);
    const [points, setPoints] = useState<DOMPoint[]>([]);

    useEffect(() => {
        const path = ridge.current;
        if (!path) return;
        // Точки посадки и сугроб масштабируются вместе с формой.
        const length = path.getTotalLength();
        const count = 64;
        setPoints(
            Array.from({ length: count }, (_, i) =>
                path.getPointAtLength((length * (i + 0.5)) / count),
            ),
        );
    }, []);

    return (
        <div className={styles.snow} aria-hidden="true">
            <svg
                aria-hidden="true"
                viewBox="0 0 1280 32"
                preserveAspectRatio="none"
                className={styles.drift}
            >
                <defs>
                    <linearGradient id="drift-shade" x2="0" y2="1">
                        <stop offset="0.1" stopColor="white" />
                        <stop offset="0.48" stopColor="#f9fbff" />
                        <stop
                            offset="0.88"
                            stopColor="var(--color-brand-light)"
                        />
                    </linearGradient>
                </defs>
                <path ref={ridge} d={contour} />
            </svg>
            {points.map(({ x, y }, i) => (
                <span
                    key={x}
                    className={styles.flake}
                    style={{
                        left: `${(x / 1280) * 100}%`,
                        top: `${(y / 32) * 100}%`,
                        width: 2 + ((i * 7) % 11) / 4,
                        animationDuration: `${8 + ((i * 11) % 19) / 3}s`,
                        animationDelay: `-${((i * 37) % 149) / 10}s`,
                    }}
                />
            ))}
        </div>
    );
}
