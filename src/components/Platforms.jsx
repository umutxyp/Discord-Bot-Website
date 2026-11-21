import { SiApplemusic, SiDeezer, SiSoundcloud, SiSpotify, SiTidal, SiYoutube, SiYoutubemusic } from "react-icons/si";

// The nine sources Beatra plays from (see /play in the bot). Audius and Qobuz have no mark in
// the icon set, so they are set as names only.
const platforms = [
    ["YouTube", SiYoutube],
    ["Spotify", SiSpotify],
    ["Apple Music", SiApplemusic],
    ["SoundCloud", SiSoundcloud],
    ["YouTube Music", SiYoutubemusic],
    ["Deezer", SiDeezer],
    ["Tidal", SiTidal],
    ["Audius", null],
    ["Qobuz", null]
];

function Row({ hidden = false }) {
    return (
        <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
            {platforms.map(([name, Glyph]) => (
                <li key={name} className="flex items-center gap-2.5 px-7 text-[15px] font-medium text-muted-foreground">
                    {Glyph && <Glyph className="size-5" aria-hidden="true" />}
                    {name}
                </li>
            ))}
        </ul>
    );
}

export function Platforms({ label }) {
    return (
        <div className="marquee" role="region" aria-label={label}>
            <div className="marquee-track">
                <Row />
                <Row hidden />
            </div>
        </div>
    );
}
