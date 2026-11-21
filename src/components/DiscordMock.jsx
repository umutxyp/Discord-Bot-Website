import { Hash, Heart, Pause, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Logo } from "./Logo";

/**
 * A Discord window in miniature: someone types /play, Beatra answers with the track, and the
 * voice channel lights up. It is a picture of the product in use, so it wears Discord's own
 * colours; it moves with CSS alone.
 */
export function DiscordMock({ dict }) {
    const m = dict.mockup;
    const members = [
        { name: "Ada", color: "#f0a6c4", speaking: true },
        { name: "Kai", color: "#e8c46a" },
        { name: "Mira", color: "#8fd1a8", speaking: true, delay: "1.1s" }
    ];
    return (
        <div className="mock" aria-hidden="true">
            <div className="mock-top">
                <span className="mock-dots">
                    <i />
                    <i />
                    <i />
                </span>
                <span className="mock-title">
                    <Hash />
                    {m.channel}
                </span>
            </div>
            <div className="mock-body">
                <div className="mock-servers">
                    <span className="mock-server active">
                        <Logo size={20} still />
                    </span>
                    <span className="mock-server">G</span>
                    <span className="mock-server">L</span>
                    <span className="mock-server">R</span>
                </div>
                <div className="mock-channels">
                    <span className="mock-guild">Lo-fi Lounge</span>
                    <span className="mock-channel">
                        <Hash /> general
                    </span>
                    <span className="mock-channel active">
                        <Hash /> {m.channel}
                    </span>
                    <span className="mock-channel voice">
                        <Volume2 /> {m.channel}
                    </span>
                    <ul className="mock-members">
                        <li>
                            <span className="mock-avatar speaking">
                                <Logo size={12} still />
                            </span>
                            Beatra <span className="mock-bot">BOT</span>
                        </li>
                        {members.map((member) => (
                            <li key={member.name}>
                                <span
                                    className={`mock-avatar${member.speaking ? " speaking" : ""}`}
                                    style={{ "--c": member.color, "--sd": member.delay || "0s" }}
                                >
                                    {member.name[0]}
                                </span>
                                {member.name}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mock-chat">
                    <div className="mock-msg">
                        <span className="mock-avatar big" style={{ "--c": "#f0a6c4" }}>
                            A
                        </span>
                        <div>
                            <div className="mock-head">
                                <b>Ada</b>
                                <time>21:04</time>
                            </div>
                            <div className="mock-slash">
                                <b>/play</b>
                                <em>query</em>
                                <span className="mock-typed">night drive lofi</span>
                            </div>
                        </div>
                    </div>
                    <div className="mock-msg mock-reply">
                        <span className="mock-avatar big">
                            <Logo size={18} still />
                        </span>
                        <div>
                            <div className="mock-head">
                                <b>Beatra</b>
                                <span className="mock-bot">BOT</span>
                                <time>21:04</time>
                            </div>
                            <div className="mock-embed">
                                <div className="mock-art">
                                    <Logo size={32} />
                                </div>
                                <div className="mock-info">
                                    <span className="mock-label">{m.nowPlaying}</span>
                                    <span className="mock-track">Night Drive</span>
                                    <span className="mock-artist">Neon Harbor</span>
                                    <div className="mock-progress">
                                        <span />
                                    </div>
                                    <div className="mock-times">
                                        <span>1:12</span>
                                        <span>3:45</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mock-controls">
                                {[Shuffle, SkipBack, Pause, SkipForward, Repeat, Heart].map((Glyph, i) => (
                                    <span key={i} className={i === 2 ? "main" : undefined}>
                                        <Glyph />
                                    </span>
                                ))}
                            </div>
                            <div className="mock-next">
                                <span>{m.upNext}</span> City Lights · Velvet Sky
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
