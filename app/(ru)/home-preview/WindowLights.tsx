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

// Measured glass insets on the actual winter WebP (2560 × 1097 pixels).
// Keep the solid frames, both horizontal bars and the lower garlands outside
// every pane. The 18 independent animation phases are unchanged.
const windows = [
    // Upper row, left to right.
    [
        7,
        rect([647, 694, 458, 475]),
        sashes([647, 664], [678, 694], [489, 523], [530, 561]),
    ],
    [
        1,
        rect([805, 856, 458, 475]),
        sashes([805, 825], [837, 856], [489, 523], [530, 561]),
    ],
    [
        10,
        rect([967, 1018, 458, 475]),
        sashes([967, 984], [999, 1018], [489, 523], [530, 561]),
    ],
    [
        4,
        rect([1118, 1170, 457, 474]),
        sashes([1118, 1138], [1150, 1170], [487, 523], [530, 561]),
    ],
    [
        12,
        arch(1256, 1315, 447, 466, 470),
        sashes([1259, 1279], [1291, 1314], [483, 523], [530, 561]),
    ],
    [
        7,
        rect([1397, 1451, 457, 475]),
        sashes([1397, 1419], [1430, 1451], [488, 523], [530, 561]),
    ],
    [
        2,
        rect([1554, 1602, 458, 475]),
        sashes([1554, 1573], [1583, 1602], [489, 523], [530, 561]),
    ],
    [
        9,
        rect([1711, 1760, 458, 475]),
        sashes([1711, 1729], [1740, 1760], [489, 523], [530, 561]),
    ],
    [
        5,
        rect([1863, 1910, 458, 476]),
        sashes([1863, 1879], [1892, 1910], [490, 523], [530, 561]),
    ],
    // Lower row. Arches follow the glazing rather than the stone surrounds.
    [
        2,
        arch(655, 703, 685, 694, 718),
        sashes([647, 669], [682, 702], [731, 768], [774, 786]),
    ],
    [
        11,
        arch(803, 862, 681, 693, 718),
        sashes([803, 827], [839, 861], [731, 768], [774, 785]),
    ],
    [
        5,
        arch(965, 1022, 684, 693, 718, 991),
        sashes([966, 988], [1000, 1021], [731, 768], [774, 785]),
    ],
    [
        9,
        arch(1113, 1174, 681, 693, 718, 1143),
        sashes([1113, 1138], [1149, 1173], [731, 768], [774, 781]),
    ],
    // Entrance transom: four distinct glazed panels and wooden door below.
    [
        1,
        "M1250 726V700Q1258 694 1267 692V726Z M1271 726V690Q1277 688 1282 688V726Z M1287 726V688Q1299 688 1307 692V726Z M1312 726V694Q1318 697 1324 701V726Z",
        "",
    ],
    [
        12,
        arch(1397, 1459, 681, 693, 718, 1426),
        sashes([1397, 1422], [1433, 1458], [731, 768], [774, 781]),
    ],
    [
        6,
        arch(1550, 1604, 682, 693, 718, 1580),
        sashes([1551, 1573], [1583, 1603], [731, 768], [774, 786]),
    ],
    [
        3,
        arch(1708, 1761, 684, 693, 718, 1733),
        sashes([1708, 1729], [1741, 1760], [731, 768], [774, 785]),
    ],
    [
        10,
        arch(1861, 1916, 683, 693, 718, 1888),
        sashes([1862, 1882], [1893, 1915], [731, 768], [774, 785]),
    ],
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
                viewBox="0 0 2560 1097"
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
