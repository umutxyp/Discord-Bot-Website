import { Clock, LifeBuoy, ListMusic, Music, ShieldCheck, SlidersHorizontal, Sparkles, Users, Volume2, Zap } from "lucide-react";

// The icon names the dictionaries use, drawn with Lucide.
const icons = {
    bolt: Zap,
    sliders: SlidersHorizontal,
    shieldCheck: ShieldCheck,
    lifebuoy: LifeBuoy,
    clock: Clock,
    queue: ListMusic,
    volume: Volume2,
    music: Music,
    users: Users,
    sparkles: Sparkles
};

export function Icon({ name, ...props }) {
    const Glyph = icons[name] || Sparkles;
    return <Glyph aria-hidden="true" {...props} />;
}
