import kaplay from "https://unpkg.com"

const k = kaplay({
    width: 1280,
    height: 720,
    letterbox: true,
    background: "#1a1a2e",
    debug: true,
});

k.setGravity(1150)