import { useState, useRef } from "react";
import { Rnd } from "react-rnd";

const windowStyle = {
    background: "#c0c0c0",
    border: "2px solid",
    borderColor: "#ffffff #808080 #808080 #ffffff",
    boxShadow: "2px 2px 0 #000",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial, sans-serif",
    fontSize: "11px",
};

const titlebarStyle = (focused) => ({
    background: focused
        ? "linear-gradient(to right, #000080, #1084d0)"
        : "#808080",
    color: "white",
    fontWeight: "bold",
    fontSize: "11px",
    padding: "3px 4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "grab",
    userSelect: "none",
});

function Window({
    title,
    icon,
    children,
    onClose,
    focused,
    onFocus,
    defaultPosition,
    defaultSize,
}) {
    return (
        <Rnd
            default={{
                x: defaultPosition.x,
                y: defaultPosition.y,
                width: defaultSize.w,
                height: defaultSize.h,
            }}
            minWidth={200}
            minHeight={100}
            bounds="parent"
            dragHandleClassName="titlebar"
            onMouseDown={onFocus}
            style={{ ...windowStyle, zIndex: focused ? 10 : 5 }}
        >
            <div className="titlebar" style={titlebarStyle(focused)}>
                <span>
                    {icon} {title}
                </span>
                <button
                    onClick={onClose}
                    style={{
                        background: "#c0c0c0",
                        border: "1px solid",
                        borderColor: "#fff #808080 #808080 #fff",
                        color: "#000",
                        fontWeight: "bold",
                        fontSize: "9px",
                        width: 16,
                        height: 14,
                        cursor: "pointer",
                    }}
                >
                    ✕
                </button>
            </div>
            <div style={{ padding: 8, overflow: "auto", flex: 1 }}>
                {children}
            </div>
        </Rnd>
    );
}

export default function Desktop({ band }) {
    const [windows, setWindows] = useState({
        bio: true,
        shows: true,
        player: true,
    });
    const [focused, setFocused] = useState("bio");
    const [currentTrack, setCurrentTrack] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef(null);

    const tracks = band?.albums?.[0]?.tracks ?? [];

    const close = (id) => setWindows((w) => ({ ...w, [id]: false }));
    const open = (id) => setWindows((w) => ({ ...w, [id]: true }));
    const focus = (id) => setFocused(id);

    const playTrack = (index) => {
        setCurrentTrack(index);
        setPlaying(true);
        setTimeout(() => {
            audioRef.current?.play();
        }, 100);
    };

    const togglePlay = () => {
        if (playing) {
            audioRef.current?.pause();
            setPlaying(false);
        } else {
            audioRef.current?.play();
            setPlaying(true);
        }
    };

    const onTimeUpdate = () => {
        const audio = audioRef.current;
        if (!audio) return;
        setProgress((audio.currentTime / audio.duration) * 100);
    };

    const seekTo = (e) => {
        e.stopPropagation();
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        if (audioRef.current && !isNaN(audioRef.current.duration)) {
            audioRef.current.currentTime = audioRef.current.duration * pct;
            setProgress(pct * 100);
        }
    };

    return (
        <div
            style={{
                width: "100vw",
                height: "100vh",
                background: "#008080",
                backgroundImage: "url('/images/sinombre.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* Íconos del escritorio */}
            <div
                style={{
                    position: "absolute",
                    left: 12,
                    top: 10,
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                }}
            >
                {[
                    { id: "bio", icon: "📄", label: "Bio.txt" },
                    { id: "shows", icon: "🎸", label: "Shows.exe" },
                    { id: "player", icon: "🎵", label: "Winamp" },
                ].map((item) => (
                    <div
                        key={item.id}
                        onClick={() => open(item.id)}
                        style={{
                            width: 64,
                            textAlign: "center",
                            cursor: "pointer",
                        }}
                    >
                        <div style={{ fontSize: 28 }}>{item.icon}</div>
                        <div
                            style={{
                                color: "white",
                                fontSize: 11,
                                textShadow: "1px 1px 1px #000",
                            }}
                        >
                            {item.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* Ventana Bio */}
            {windows.bio && (
                <Window
                    title="Bio.txt"
                    icon="📄"
                    onClose={() => close("bio")}
                    focused={focused === "bio"}
                    onFocus={() => focus("bio")}
                    defaultPosition={{ x: 80, y: 40 }}
                    defaultSize={{ w: 300, h: 200 }}
                >
                    <p style={{ fontSize: 11, lineHeight: 1.6 }}>
                        <b>{band?.name}</b> nació en {band?.founded_year} en{" "}
                        {band?.city}.<br />
                        <br />
                        {band?.bio}
                    </p>
                </Window>
            )}

            {/* Ventana Shows */}
            {windows.shows && (
                <Window
                    title="Shows.exe"
                    icon="🎸"
                    onClose={() => close("shows")}
                    focused={focused === "shows"}
                    onFocus={() => focus("shows")}
                    defaultPosition={{ x: 420, y: 80 }}
                    defaultSize={{ w: 280, h: 200 }}
                >
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {band?.shows?.map((show, i) => (
                            <li
                                key={i}
                                style={{
                                    padding: "4px",
                                    borderBottom: "1px solid #808080",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: 11,
                                }}
                            >
                                <span>{show.date}</span>
                                <span>
                                    {show.venue} — {show.city}
                                </span>
                            </li>
                        ))}
                    </ul>
                </Window>
            )}

            {/* Ventana Winamp */}
            {windows.player && (
                <Window
                    title="Winamp"
                    icon="🎵"
                    onClose={() => close("player")}
                    focused={focused === "player"}
                    onFocus={() => focus("player")}
                    defaultPosition={{ x: 200, y: 300 }}
                    defaultSize={{ w: 260, h: 220 }}
                >
                    <audio
                        ref={audioRef}
                        src={tracks[currentTrack]?.preview_url}
                        onTimeUpdate={onTimeUpdate}
                        onEnded={() => {
                            if (currentTrack < tracks.length - 1)
                                playTrack(currentTrack + 1);
                            else setPlaying(false);
                        }}
                    />
                    <div
                        style={{
                            background: "#000",
                            color: "#00ff00",
                            fontFamily: "monospace",
                            padding: 6,
                            fontSize: 10,
                            marginBottom: 4,
                        }}
                    >
                        <div>
                            ► {tracks[currentTrack]?.title ?? "Sin canción"}
                        </div>
                        <div style={{ color: "#00cc00", fontSize: 9 }}>
                            {band?.albums?.[0]?.title}
                        </div>
                        <div
                            style={{
                                background: "#000",
                                marginTop: 4,
                                height: 10,
                                border: "1px solid #00ff00",
                                cursor: "pointer",
                                position: "relative",
                            }}
                            onMouseDown={seekTo}
                        >
                            <div
                                style={{
                                    background: "#00ff00",
                                    height: "100%",
                                    width: `${progress}%`,
                                    transition: "width 0.3s",
                                    pointerEvents: "none",
                                }}
                            />
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 3 }}>
                        <button
                            onClick={() =>
                                playTrack(Math.max(0, currentTrack - 1))
                            }
                            style={{
                                background: "#c0c0c0",
                                border: "2px solid",
                                borderColor: "#fff #808080 #808080 #fff",
                                padding: "3px 6px",
                                cursor: "pointer",
                                fontSize: 11,
                            }}
                        >
                            ⏮
                        </button>
                        <button
                            onClick={togglePlay}
                            style={{
                                background: "#c0c0c0",
                                border: "2px solid",
                                borderColor: "#fff #808080 #808080 #fff",
                                padding: "3px 6px",
                                cursor: "pointer",
                                fontSize: 11,
                            }}
                        >
                            {playing ? "⏸" : "▶"}
                        </button>
                        <button
                            onClick={() => {
                                audioRef.current?.pause();
                                setPlaying(false);
                                setProgress(0);
                                if (audioRef.current)
                                    audioRef.current.currentTime = 0;
                            }}
                            style={{
                                background: "#c0c0c0",
                                border: "2px solid",
                                borderColor: "#fff #808080 #808080 #fff",
                                padding: "3px 6px",
                                cursor: "pointer",
                                fontSize: 11,
                            }}
                        >
                            ⏹
                        </button>
                        <button
                            onClick={() =>
                                playTrack(
                                    Math.min(
                                        tracks.length - 1,
                                        currentTrack + 1,
                                    ),
                                )
                            }
                            style={{
                                background: "#c0c0c0",
                                border: "2px solid",
                                borderColor: "#fff #808080 #808080 #fff",
                                padding: "3px 6px",
                                cursor: "pointer",
                                fontSize: 11,
                            }}
                        >
                            ⏭
                        </button>
                    </div>
                    <div style={{ marginTop: 6 }}>
                        {tracks.slice(0, 4).map((track, i) => (
                            <div
                                key={i}
                                onClick={() => playTrack(i)}
                                style={{
                                    fontSize: 10,
                                    padding: "2px 0",
                                    borderBottom: "1px solid #808080",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    cursor: "pointer",
                                    background:
                                        i === currentTrack
                                            ? "#000080"
                                            : "transparent",
                                    color:
                                        i === currentTrack
                                            ? "white"
                                            : "inherit",
                                }}
                            >
                                <span style={{ paddingLeft: 4 }}>
                                    {i + 1}. {track.title}
                                </span>
                                <span style={{ paddingRight: 4 }}>
                                    {Math.floor(track.duration_seconds / 60)}:
                                    {String(
                                        track.duration_seconds % 60,
                                    ).padStart(2, "0")}
                                </span>
                            </div>
                        ))}
                    </div>
                </Window>
            )}

            {/* Taskbar */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 28,
                    background: "#c0c0c0",
                    borderTop: "2px solid #fff",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 4px",
                    gap: 4,
                    zIndex: 100,
                }}
            >
                <button
                    style={{
                        background: "#c0c0c0",
                        border: "2px solid",
                        borderColor: "#fff #808080 #808080 #fff",
                        padding: "2px 8px",
                        fontWeight: "bold",
                        fontSize: 11,
                        cursor: "pointer",
                    }}
                >
                    ⊞ Inicio
                </button>
                <div style={{ width: 2, background: "#808080", height: 20 }} />
                <span
                    style={{
                        marginLeft: "auto",
                        background: "#c0c0c0",
                        border: "1px solid",
                        borderColor: "#808080 #fff #fff #808080",
                        padding: "2px 8px",
                        fontSize: 11,
                    }}
                >
                    {new Date().getHours().toString().padStart(2, "0")}:
                    {new Date().getMinutes().toString().padStart(2, "0")}
                </span>
            </div>
        </div>
    );
}
