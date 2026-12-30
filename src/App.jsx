
import { useState } from "react";
import "./App.css";

const screens = [
    { label: "Dashboard", file: "dashboard.html" },
    { label: "Cyber Command", file: "cyber-command.html" },
    { label: "Deep Analysis", file: "deep-analysis.html" },
    { label: "Operations Center", file: "operations-center.html" }
];

export default function App() {
    const [active, setActive] = useState(screens[0]);

    return (
        <div style={{ width: "100%", height: "100vh" }}>
            <nav style={{
                display: "flex",
                gap: "12px",
                padding: "12px",
                background: "#080d18"
            }}>
                {screens.map((screen) => (
                    <button
                        key={screen.file}
                        onClick={() => setActive(screen)}
                        style={{
                            padding: "10px 16px",
                            cursor: "pointer",
                            background: active.file === screen.file
                                ? "#2563eb" : "#172033",
                            color: "white",
                            border: "none",
                            borderRadius: "6px"
                        }}
                    >
                        {screen.label}
                    </button>
                ))}
            </nav>

            <iframe
                key={active.file}
                src={`/screens/${active.file}`}
                title={active.label}
                style={{
                    width: "100%",
                    height: "calc(100vh - 55px)",
                    border: "none",
                    display: "block"
                }}
            />
        </div>
    );
}
