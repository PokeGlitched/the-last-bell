import kaplay from "https://unpkg.com"

const k = kaplay({
    width: 1280,
    height: 720,
    letterbox: true,
    background: [15, 16, 20],
    debug: true,
});

k.setGravity(1150)

k.add([
    k.rect(1280, 40),
    k.pos(0, 500),
    k.area(),
    k.body({isStatic: true}),
    k.color(45, 47, 55)
])