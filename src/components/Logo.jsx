/** Beatra's mark: seven bars of an equalizer, moving as if something were playing. */
export function Logo({ size = 28, still = false }) {
    const bars = [0.42, 0.62, 0.86, 0.72, 1, 0.66, 0.4];
    return (
        <span className={`eq${still ? " still" : ""}`} style={{ "--size": `${size}px` }} aria-hidden="true">
            {bars.map((h, i) => (
                <i key={i} style={{ "--h": h, "--d": `${(i * 0.13).toFixed(2)}s` }} />
            ))}
        </span>
    );
}
