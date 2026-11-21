"use client";

import { useEffect, useRef } from "react";

/** Fades its content up into place the first time it scrolls into view. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!("IntersectionObserver" in window)) {
            el.classList.add("in");
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("in");
                    observer.disconnect();
                }
            },
            { rootMargin: "0px 0px -10% 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (
        <Tag ref={ref} className={`reveal ${className}`.trim()} style={delay ? { "--delay": `${delay}ms` } : undefined} {...rest}>
            {children}
        </Tag>
    );
}
