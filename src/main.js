//#region imports, levels, consts
//#region imports
import kaplay from "kaplay"
import level1 from '../levels/level1.txt?raw'
import level2 from '../levels/level2.txt?raw'
import level3 from '../levels/level3.txt?raw'
import level4 from '../levels/level4.txt?raw'
import level5 from '../levels/level5.txt?raw'
import level6 from '../levels/level6.txt?raw'
import level7 from '../levels/level7.txt?raw'
import level8 from '../levels/level8.txt?raw'
import level9 from '../levels/level9.txt?raw'
import level10 from '../levels/level10.txt?raw'
const allLevels = [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10]
//#endregion
let levelData = []

for (let i = 0; i < allLevels.length; i++) {
    let currentLevelData = allLevels[i].split("\n")
    levelData.push(currentLevelData)
}

let currentAnimation = "idle"

let currentLevel = 0
const horzSpeed = 150
const jumpForce = 500
const gravity = 1200
const canvas = {
    width: 1280,
    height: 720
}
let isTransition = false
const allDialogs = [
    ["Today's the day.", 40, 520],
    ["Their last day in town.", 80, 480],
    ["I have to tell them.", 80, 160],
    ["I have to tell them that I ... I", 640, 520],
    ["love them.", 120, 240],
    ["Oh. A train ... it just left. Did I miss the last bell?", 160, 490],
    ["'Hello *****! Looking for someone?'", 360, 40],
    ["'Yes, I ... I am! I'm looking for, well ... um, you.'", 320, 600],
    ["'Oh? What for? Hurry, the last bell is ringing and my train's here!'", 40, 410],
    ["'Right! Um, I just wanted to say that I ... well, I ...'", 40, 650],
    ]
//#endregion
//#region kaplay stuff
const k = kaplay({
    width: canvas.width,
    height: canvas.height,
    letterbox: true,
    background: [15, 16, 20],
    debug: true,
});

const fadeOut = k.add([
        k.rect(canvas.width, canvas.height),
        k.pos(0, 0),
        k.color(0, 0, 0),
        k.opacity(0),
])

k.setGravity(gravity)
//#region loadSprites
loadSprite("player", "sprites/characterSprites.png", {
    sliceX: 6,
    sliceY: 1,
    anims: {
        "idle": { from: 0, to: 1, speed: 2, loop: true },
        "run":  { from: 2, to: 3, speed: 4, loop: true },
        "jump": { from: 4, to: 4, speed: 4, loop: true },
        "fall": { from: 5, to: 5, speed: 5, loop: true },
    },
});

loadSprite("key", "sprites/key.png")

loadSprite("exit", "sprites/exit.png")

loadSprite("door", "sprites/door.png")

loadSprite("concrete", "sprites/concrete.png", {
    sliceX: 3,
    sliceY: 1,
    anims: {
        "worn": 0,
        "new": 1,
        "cracked": 2
    }
})
//#endregion
const player = k.add([
    k.sprite("player", {anim: "idle"}),
    k.pos(100, 400),
    k.area(),
    k.body({jumpForce: jumpForce}),
    "player"
])
//#endregion
//#region movement
player.onUpdate(() => {
    if (k.isKeyDown(["left", "a"])) {
        player.move(-horzSpeed, 0)
        player.flipX = true
        if (currentAnimation !== "run"){
            player.play("run", {speed: 3, loop: true})
            currentAnimation = "run"
        }
    } else if (k.isKeyDown(["right", "d"])) {
        player.move(horzSpeed, 0)
        player.flipX = false
        if (currentAnimation !== "run"){
            player.play("run", {speed: 3, loop: true})
            currentAnimation = "run"
        }
    } else {
        if (currentAnimation !== "idle"){
            player.play("idle", {speed: 3, loop: true})
            currentAnimation = "idle"
        }
    }
    })

k.onKeyPress(["space", "w", "up"], () => {
    if (player.isGrounded()) {
        player.jump()
    }
})
//#endregion
//#region level creation funcs
function createPlatform(x, y) {
    let currentPlat = k.add([
        k.sprite("concrete"),
        k.pos(x + 20, y + 20),
        k.area(),
        k.body({isStatic: true}),
        k.rotate(),
        k.anchor("center"),
        "platform"
    ])

    let spriteOdds = Math.round(Math.random() * 100)

    if (spriteOdds > 90) {
        currentPlat.play("cracked")
    } else if (spriteOdds > 70) {
        currentPlat.play("new")
    } else {
        currentPlat.play("worn")
    }

    let rotateOdds = (Math.round(Math.random() * 3)) * 90
    currentPlat.angle = rotateOdds
}

const key = k.add([
        k.sprite("key"),
        k.pos(200, 400),
        k.area(),
        k.anchor("center"),
        "key"
    ])

function createDoor(x, y){
    k.add([
        k.sprite("door"),
        k.pos(x, y),
        k.area(),
        k.body({isStatic: true}),
        
        "door"
    ])
}

const endZone = k.add([
    k.sprite("exit"),
    k.pos(100, 400),
    k.area(),
])
//#endregion
//#region level maker

function deleteEverything() {
    let allstartScreenMats = k.get("startScreen")
            for (let i = 0; i < allstartScreenMats.length; i++) {
                allstartScreenMats[i].destroy()
    }
    let allPlats = k.get("platform")
            for (let i = 0; i < allPlats.length; i++) {
                allPlats[i].destroy()
    }
    let allendScreenMats = k.get("endScreen")
            for (let i = 0; i < allendScreenMats.length; i++) {
                allendScreenMats[i].destroy()
    }
    let allcontrolScreenMats = k.get("controlScreen")
            for (let i = 0; i < allcontrolScreenMats.length; i++) {
                allcontrolScreenMats[i].destroy()
    }
    let allDoors = k.get("door")
    for (let i = 0; i < allDoors.length; i++) {
        allDoors[i].destroy()
    }
    
    endZone.pos = k.vec2(100, 800)
    key.pos = k.vec2(100, 800)
    player.pos = k.vec2(-endZone.width - 10, 800)
    player.vel = k.vec2(0, 0)
}

k.onClick("startButton", () => {
    deleteEverything()
    currentLevel = 0 //CHANGE LEVEL HERE FOR PLAYTESTING
    loadLevel()
})

k.onClick("controlsButton", () => {
    deleteEverything()
    loadControlScreen()
})

k.onClick("menuButton", () => {
    deleteEverything()
    loadStartScreen()
})

k.onClick("endButton", () => {
    deleteEverything()
    currentLevel = 0
    isTransition = false
    loadStartScreen()
})

k.onKeyPress("r", () => {
    if (isTransition) return; 
    deleteEverything()
    loadLevel()
})

function loadStartScreen() {
    k.add([
        k.text("The Last Bell", {
            size: 72,
            letterSpacing: 8,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 250),
        k.color(190, 190, 185),
        "startScreen"
    ])
    k.add([
        k.text("Made by taeprs. Open Source on Github", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 330),
        k.color(75, 80, 95),
        "startScreen"
    ])
    let startBTN = k.add([
        k.rect(200, 60, {radius: 10}),
        k.pos(540, 410),
        k.area(),
        k.color(75, 80, 95),
        "startButton",
        "startScreen"
    ])
    let controlBTN = k.add([
        k.rect(200, 60, {radius: 10}),
        k.pos(540, 510),
        k.area(),
        k.color(75, 80, 95),
        "controlsButton",
        "startScreen"
    ])
    
    k.add([
        k.text("Begin?", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: 200,
        }),
        k.color(190, 190, 185),
        k.pos(540, 430),
        "startScreen"
    ])

    k.add([
        k.text("Controls?", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: 200,
        }),
        k.color(190, 190, 185),
        k.pos(540, 530),
        "startScreen"
    ])
    endZone.pos = k.vec2(900, 1000)
    key.pos = k.vec2(0, 1000)
    player.pos = k.vec2(0, canvas.height + 10)
}

function loadControlScreen() {
    k.add([
        k.text("Controls", {
            size: 72,
            letterSpacing: 8,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 250),
        k.color(190, 190, 185),
        "controlScreen"
    ])
    k.add([
        k.text("Left/Right or A/D to move. Space, W, or Up to jump.", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 330),
        k.color(190, 190, 185),
        "controlScreen"
    ])
    let controlBTN = k.add([
        k.rect(200, 60, {radius: 10}),
        k.pos(540, 410),
        k.area(),
        k.color(75, 80, 95),
        "menuButton",
        "controlScreen"
    ])
    k.add([
        k.text("Menu?", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: 200,
        }),
        k.color(190, 190, 185),
        k.pos(540, 430),
        "controlScreen"
    ])
    endZone.pos = k.vec2(900, 1000)
    key.pos = k.vec2(0, 1000)
    player.pos = k.vec2(0, canvas.height + 10)
}

async function addStoryText(input, x, y) {
    let dialog = k.add([
        k.text(`${input}`, {
            size: 24,
            letterSpacing: 4,
            align: "center",
        }),
        k.color(220, 218, 208),
        k.opacity(0),
        k.pos(x, y),
    ])
    
    await k.tween(
        dialog.opacity,
        1,
        0.8,
        (value) => dialog.opacity = value,
        k.easings.easeOutQuad
    )

    await new Promise(resolve => k.wait(2, resolve))

    await k.tween(
        dialog.opacity,
        0,
        0.8,
        (value) => dialog.opacity = value,
        k.easings.easeOutQuad
    )

    dialog.destroy()
}

async function loadLevel() {
    if (isTransition) return; else isTransition = true
    await fade()
    for (let i = 0; i < levelData[currentLevel].length; i++) {
            for (let j = 0; j < levelData[currentLevel][i].length; j++) {
                let currentChar = levelData[currentLevel][i][j]
                if (currentChar === "o") {
                    createPlatform(j * 40, i * 40, 40, 40)
                } if (currentChar === "K") {
                    key.pos = k.vec2(j * 40, i * 40)
                } if (currentChar === "D") {
                    createDoor(j * 40, i * 40, 40, 40)
                } else if (currentChar === "P") {
                    player.pos = k.vec2(j * 40, i * 40)
                    player.vel = k.vec2(0, 0)
                } else if (currentChar === "E") {
                    endZone.pos = k.vec2(j * 40, i * 40)
                }
            }
            }
    await addStoryText(allDialogs[currentLevel][0], allDialogs[currentLevel][1], allDialogs[currentLevel][2])
    isTransition = false
}

function loadEndScreen() {
    k.add([
        k.text("The End.", {
            size: 72,
            letterSpacing: 8,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 250),
        k.color(190, 190, 185),
        "endScreen"
    ])
    k.add([
        k.text("Thanks for playing The Last Bell! I hope you enjoyed! :)", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: canvas.width,
        }),
        k.pos(0, 330),
        k.color(75, 80, 95),
        "endScreen"
    ])
    let restartBTN = k.add([
        k.rect(200, 60, {radius: 10}),
        k.pos(540, 410),
        k.area(),
        k.color(75, 80, 95),
        "endButton",
        "endScreen"
    ])
    k.add([
        k.text("Menu?", {
            size: 24,
            letterSpacing: 4,
            align: "center",
            width: 200,
        }),
        k.color(190, 190, 185),
        k.pos(540, 430),
        "endScreen"
    ])
    endZone.pos = k.vec2(-endZone.width - 10, 0)
    key.pos = k.vec2(-key.width - 10, 0)
    player.pos = k.vec2(0, canvas.height + 10)
}

loadStartScreen()

key.onCollide("player", () => {
    let allDoors = k.get("door")
    for (let i = 0; i < allDoors.length; i++) {
        allDoors[i].destroy()
        key.pos = k.vec2(canvas.width + 100, canvas.height + 100)
    }
})

async function fade() {
    await k.tween(
        fadeOut.opacity,
        1,
        0.2,
        (value) => fadeOut.opacity = value,
        k.easings.easeOutQuad
    )

    await k.tween(
        fadeOut.opacity,
        0,
        0.2,
        (value) => fadeOut.opacity = value,
        k.easings.easeOutQuad
    )
}

async function endZoneStuff() {
    deleteEverything()
    if (currentLevel === allLevels.length - 1) {
        await fade()
        loadEndScreen()
    } else {
        currentLevel += 1
        loadLevel()
    }
}

endZone.onCollide("player", endZoneStuff)

//#endregion
//#region update
k.onUpdate(() => {
    if (player.pos.x < 0) {
        player.pos.x = 0
        player.vel.x = 0
    }
    
    if (player.pos.x + player.width > canvas.width) {
        player.pos.x = canvas.width - player.width
        player.vel.x = 0
    }

    if (player.vel.y === 0) {
        return
    } else if (player.vel.y < 0) {
        player.play("jump")
        currentAnimation = "jump"
    } else if (player.vel.y > 0) {
        player.flipX = true
        player.play("fall")
        currentAnimation = "fall"
    }
})
//#endregion