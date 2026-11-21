import Link from "next/link";
import { Button } from "@/components/ui/button";

/** The kit's button as a link: plain <a> for other sites, Next's <Link> for our own pages. */
export function LinkButton({ href, children, ...props }) {
    const external = /^https?:\/\//.test(href);
    return (
        <Button asChild {...props}>
            {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer">
                    {children}
                </a>
            ) : (
                <Link href={href}>{children}</Link>
            )}
        </Button>
    );
}
