import styles from "./winter.module.css";

// Координаты стёкол на зимнем фото до заснеженных подоконников в масштабе 1200 × 893.
// Две вертикальные створки и фрамуга оставляют переплёты тёмными.
const windows = [
    // x, ширина, верх, перекладина, низ, сдвиг цикла
    [152, 30, 281, 296, 324, 7],
    [266, 32, 280, 296, 325, 1],
    [381, 33, 281, 296, 325, 10],
    [487, 34, 280, 295, 325, 4],
    [585, 34, 281, 296, 325, 12],
    [683, 34, 280, 295, 325, 7],
    [790, 33, 281, 296, 325, 2],
    [908, 30, 281, 296, 325, 9],
    [1025, 28, 281, 296, 325, 5],
    [150, 34, 396, 415, 473, 2],
    [264, 37, 395, 415, 473, 11],
    [378, 38, 395, 415, 473, 5],
    [484, 39, 394, 413, 473, 9],
    [580, 44, 391, 408, 473, 1],
    [681, 39, 394, 414, 473, 12],
    [788, 38, 395, 414, 473, 6],
    [905, 37, 395, 414, 473, 3],
    [1022, 35, 395, 413, 473, 10],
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
                viewBox="0 0 1200 893"
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    <linearGradient id="warm-light" x2="0" y2="1">
                        <stop stopColor="#ffb448" />
                        <stop offset=".55" stopColor="#fff2b0" />
                        <stop offset="1" stopColor="#ffad3d" />
                    </linearGradient>
                </defs>
                {windows.map(([x, width, top, bar, bottom, phase]) => {
                    const panes = `M${x} ${bar - 3} V${top} ${x === 580 ? "Q602 372 624 391" : `h${width}`} V${bar - 3} Z
                        M${x} ${bar + 3} h${width / 2 - 3} V${bottom} H${x} Z
                        M${x + width} ${bar + 3} h${3 - width / 2} V${bottom} H${x + width} Z`;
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
