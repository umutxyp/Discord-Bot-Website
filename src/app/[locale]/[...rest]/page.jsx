import { notFound } from "next/navigation";

// Any address under a language that is not a page: show that language's "not found" inside the site.
export const dynamic = "force-dynamic";

export default function Missing() {
    notFound();
}
