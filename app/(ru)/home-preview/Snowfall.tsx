import styles from "./winter.module.css";

const flakeCount = 64;

export default function Snowfall() {
    return (
        <div className={styles.snow} aria-hidden="true">
            {Array.from({ length: flakeCount }, (_, i) => {
                const left = ((i + 0.5) / flakeCount) * 100;
                return (
                    <span
                        key={left}
                        className={styles.flake}
                        style={{
                            left: `${left}%`,
                            width: 2 + ((i * 7) % 11) / 4,
                            animationDuration: `${8 + ((i * 11) % 19) / 3}s`,
                            animationDelay: `-${((i * 37) % 149) / 10}s`,
                        }}
                    />
                );
            })}
        </div>
    );
}
