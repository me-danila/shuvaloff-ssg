import styles from "./winter.module.css";

type GlassBox = readonly [
    left: number,
    right: number,
    top: number,
    bottom: number,
];

function rect([left, right, top, bottom]: GlassBox) {
    return `M${left} ${top}H${right}V${bottom}H${left}Z`;
}

/** The window's two sashes each have a horizontal glazing bar. */
function sashes(
    left: readonly [number, number],
    right: readonly [number, number],
    upper: readonly [number, number],
    lower: readonly [number, number],
) {
    return [left, right]
        .flatMap(([x1, x2]) => [
            rect([x1, x2, ...upper]),
            rect([x1, x2, ...lower]),
        ])
        .join(" ");
}

/** The arched transom has a curved top; optionally leave its central bar dark. */
function arch(
    left: number,
    right: number,
    crown: number,
    shoulder: number,
    bottom: number,
    split?: number,
) {
    const mid = split ?? (left + right) / 2;
    const controlLeft = left + (mid - left) * 0.35;
    const controlRight = right - (right - mid) * 0.35;
    if (split === undefined) {
        return `M${left} ${bottom}V${shoulder}Q${controlLeft} ${crown} ${mid} ${crown}Q${controlRight} ${crown} ${right} ${shoulder}V${bottom}Z`;
    }
    return `M${left} ${bottom}V${shoulder}Q${controlLeft} ${crown} ${mid - 2} ${crown}V${bottom}Z M${mid + 2} ${bottom}V${crown}Q${controlRight} ${crown} ${right} ${shoulder}V${bottom}Z`;
}

// Measured on the restored, original winter facade with pipes
// (1920 × 1428 AVIF, glass coordinate system 1200 × 893).
// Keep masonry, solid frames, horizontal glazing bars, mullions and snow out.
// Phases and clipping are preserved from the previous release.
const upper = [
    [152, 30, 281, 296, 324, 7],
    [266, 32, 280, 296, 325, 1],
    [381, 33, 281, 296, 325, 10],
    [487, 34, 280, 295, 325, 4],
    [585, 34, 281, 296, 325, 12],
    [683, 34, 280, 295, 325, 7],
    [790, 33, 281, 296, 325, 2],
    [908, 30, 281, 296, 325, 9],
    [1025, 28, 281, 296, 325, 5],
] as const;
const lower = [
    [150, 34, 396, 415, 473, 2],
    [264, 37, 395, 415, 473, 11],
    [378, 38, 395, 415, 473, 5],
    [484, 39, 394, 413, 473, 9],
    [580, 44, 391, 408, 473, 1],
    [681, 39, 394, 414, 473, 12],
    [788, 38, 395, 414, 473, 6],
    [905, 37, 395, 414, 473, 3],
    [1022, 35, 395, 413, 473, 10],
] as const;

const windows = [
    ...upper.map(([x, width, top, bar, bottom, phase]) => {
        const left = x + 2;
        const right = x + width - 2;
        const mid = (left + right) / 2;
        return [
            phase,
            rect([left, right, top + 1, bar - 5]),
            sashes(
                [left, mid - 4],
                [mid + 4, right],
                [bar + 3, 308],
                [312, bottom - 3],
            ),
        ] as const;
    }),
    ...lower.map(([x, width, top, bar, bottom, phase]) => {
        const left = x + 3;
        const right = x + width - 3;
        const mid = (left + right) / 2;
        const transom =
            x === 580
                ? arch(left, right, 382, 393, bar - 5, mid)
                : rect([left, right, top + 2, bar - 5]);
        return [
            phase,
            transom,
            sashes(
                [left, mid - 4],
                [mid + 4, right],
                [bar + 4, 440],
                [444, bottom - 4],
            ),
        ] as const;
    }),
] as const;

export default function WindowLights({
    label = "Включить мерцание",
}: {
    label?: string;
}) {
    return (
        <>
            <label className={styles.toggle}>
                <input type="checkbox" />
                {label}
            </label>
            <svg
                aria-hidden="true"
                className={styles.lights}
                viewBox="0 0 1200 893"
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    <linearGradient id="warm-light" x2="0" y2="1">
                        <stop stopColor="#ffb448" />
                        <stop offset=".55" stopColor="#fff2b0" />
                        <stop offset="1" stopColor="#ffad3d" />
                    </linearGradient>
                    {windows.map(([_, transom, panes], index) => (
                        <clipPath
                            key={transom}
                            id={`window-glass-${index}`}
                            clipPathUnits="userSpaceOnUse"
                        >
                            <path d={`${transom} ${panes}`} />
                        </clipPath>
                    ))}
                </defs>
                {windows.map(([phase, transom, panes], index) => (
                    <path
                        key={transom}
                        d={`${transom} ${panes}`}
                        className={styles.glow}
                        fill="url(#warm-light)"
                        clipPath={`url(#window-glass-${index})`}
                        style={{ animationDelay: `-${phase}s` }}
                    />
                ))}
            </svg>
        </>
    );
}
