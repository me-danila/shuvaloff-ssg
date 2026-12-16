import styles from "./winter.module.css";

// Координаты стёкол на фото HOTEL_FACADE_IMAGE в масштабе 1200 × 893.
// Две вертикальные створки и фрамуга оставляют переплёты тёмными.
const windows = [
    // x, ширина, верх, перекладина, низ, сдвиг цикла
    [153, 30, 281, 295, 326, 7],
    [268, 32, 280, 294, 326, 1],
    [383, 33, 281, 295, 326, 10],
    [488, 33, 280, 294, 326, 4],
    [586, 33, 281, 295, 326, 12],
    [684, 33, 279, 293, 326, 7],
    [791, 33, 281, 295, 327, 2],
    [908, 30, 281, 295, 327, 9],
    [1025, 28, 281, 295, 327, 5],
    [151, 34, 396, 415, 477, 2],
    [264, 37, 395, 415, 477, 11],
    [379, 38, 395, 415, 477, 5],
    [484, 39, 394, 413, 476, 9],
    [580, 44, 391, 408, 475, 1],
    [681, 39, 394, 414, 476, 12],
    [788, 38, 395, 414, 477, 6],
    [905, 37, 395, 414, 477, 3],
    [1022, 35, 395, 413, 477, 10],
];

export default function WindowLights() {
    return (
        <>
            <label className={styles.toggle}>
                <input type="checkbox" />
                Включить мерцание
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
