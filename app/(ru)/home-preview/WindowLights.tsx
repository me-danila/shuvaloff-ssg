import styles from "./winter.module.css";

// Координаты стекла на новом фото 3000 × 1286, приведённые к ширине 1000.
const windows = [
    // слева, справа, верх фрамуги, перекладина, низ, сдвиг цикла
    [250, 270, 181, 191, 218, 7],
    [313, 333, 181, 191, 218, 1],
    [376, 395, 182, 191, 218, 10],
    [435, 454, 182, 191, 218, 4],
    [491, 513, 177, 187, 218, 12],
    [546, 565, 182, 191, 218, 7],
    [606, 626, 182, 191, 218, 2],
    [668, 688, 182, 191, 218, 9],
    [728, 747, 182, 191, 218, 5],
    [250, 271, 270, 282, 311, 2],
    [312, 335, 270, 282, 311, 11],
    [377, 398, 270, 282, 311, 5],
    [435, 457, 270, 282, 308, 9],
    [484, 520, 273, 283, 283, 1],
    [545, 565, 270, 282, 311, 12],
    [605, 626, 270, 282, 311, 6],
    [666, 687, 270, 282, 311, 3],
    [728, 749, 270, 282, 311, 10],
];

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
                viewBox="0 0 1000 428.6667"
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    <linearGradient id="warm-light" x2="0" y2="1">
                        <stop stopColor="#ffb448" />
                        <stop offset=".55" stopColor="#fff2b0" />
                        <stop offset="1" stopColor="#ffad3d" />
                    </linearGradient>
                </defs>
                {windows.map(([x, right, top, bar, bottom, phase]) => {
                    const mid = (x + right) / 2;
                    const transom = `M${x} ${bar - 2} V${top} H${right} V${bar - 2} Z`;
                    const panes =
                        bottom > bar + 2
                            ? `${transom}
                        M${x} ${bar + 2} H${mid - 1.5} V${bottom} H${x} Z
                        M${right} ${bar + 2} H${mid + 1.5} V${bottom} H${right} Z`
                            : transom;
                    return (
                        <path
                            key={x}
                            d={panes}
                            className={styles.glow}
                            fill="url(#warm-light)"
                            style={{ animationDelay: `-${phase}s` }}
                        />
                    );
                })}
            </svg>
        </>
    );
}
