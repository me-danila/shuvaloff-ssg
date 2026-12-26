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

// The restored facade is the 1920 × 1428 decor AVIF. Measurements are
// expressed in the same 1200 × 893 coordinates as the displayed image.
// Each row records phase, left/right glass edge, central mullion, upper
// transom top/bottom, and lower sash top/bottom. The lower floor additionally
// has a real horizontal glazing bar. Do not fabricate a bar on the upper row.
const upper = [
    [7, 153, 181, 167, 280, 293, 299, 324],
    [1, 267, 297, 282, 280, 293, 299, 324],
    [10, 382, 413, 397, 281, 293, 299, 324],
    [4, 488, 520, 504, 280, 292, 298, 324],
    [12, 586, 618, 602, 281, 293, 299, 324],
    [7, 684, 716, 700, 280, 292, 298, 324],
    [2, 791, 822, 807, 281, 293, 299, 324],
    [9, 909, 937, 923, 281, 293, 299, 324],
    [5, 1026, 1052, 1039, 281, 293, 299, 324],
] as const;

const lower = [
    [2, 152, 182, 167, 396, 412, 419, 472],
    [11, 266, 299, 282, 396, 412, 419, 472],
    [5, 380, 414, 397, 396, 412, 419, 472],
    [9, 486, 522, 504, 395, 410, 417, 472],
    [1, 582, 622, 602, 382, 405, 414, 472],
    [12, 683, 718, 701, 395, 411, 418, 472],
    [6, 790, 824, 807, 396, 411, 418, 472],
    [3, 907, 940, 923, 396, 411, 418, 472],
    [10, 1024, 1055, 1039, 396, 410, 417, 472],
] as const;

const windows = [
    ...upper.map(
        ([phase, left, right, mid, top, transomBottom, sashTop, bottom]) =>
            [
                phase,
                rect([left, right, top, transomBottom]),
                [
                    rect([left, mid - 2.5, sashTop, bottom]),
                    rect([mid + 2.5, right, sashTop, bottom]),
                ].join(" "),
            ] as const,
    ),
    ...lower.map(
        ([phase, left, right, mid, top, transomBottom, sashTop, bottom]) =>
            [
                phase,
                mid === 602
                    ? arch(left, right, top, 393, transomBottom, mid)
                    : rect([left, right, top, transomBottom]),
                sashes(
                    [left, mid - 2.5],
                    [mid + 2.5, right],
                    [sashTop, 440],
                    [444, bottom],
                ),
            ] as const,
    ),
] as const;

export default function WindowLights() {
    return (
        <>
            <svg
                aria-hidden="true"
                className={styles.lights}
                viewBox="0 0 1200 893"
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    {/* Warm ambient illumination, not a solid rectangular
                        overlay. Erode the alpha inward before feathering;
                        clip paths still guarantee zero spill on the frames. */}
                    <radialGradient id="warm-light" cx=".5" cy=".58" r=".72">
                        <stop stopColor="#fff0bd" stopOpacity=".92" />
                        <stop
                            offset=".56"
                            stopColor="#ffcb72"
                            stopOpacity=".68"
                        />
                        <stop
                            offset="1"
                            stopColor="#ffad3d"
                            stopOpacity=".28"
                        />
                    </radialGradient>
                    <filter
                        id="window-feather"
                        x="-10%"
                        y="-10%"
                        width="120%"
                        height="120%"
                        colorInterpolationFilters="sRGB"
                    >
                        <feMorphology
                            in="SourceAlpha"
                            operator="erode"
                            radius="1.2"
                            result="inset"
                        />
                        <feGaussianBlur
                            in="inset"
                            stdDeviation="1.55"
                            result="soft"
                        />
                        <feComposite
                            in="SourceGraphic"
                            in2="soft"
                            operator="in"
                        />
                    </filter>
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
                        filter="url(#window-feather)"
                        clipPath={`url(#window-glass-${index})`}
                        style={{ animationDelay: `-${phase}s` }}
                    />
                ))}
            </svg>
        </>
    );
}
