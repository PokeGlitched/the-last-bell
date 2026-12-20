//#region imports, levels, consts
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
const allLevels = [level1, level2, level3, level4, level5, level6, level7, level8]
let levelData = []

for (let i = 0; i < allLevels.length; i++) {
    let currentLevelData = allLevels[i].split("\n")
    levelData.push(currentLevelData)
}

let currentLevel = 0
const horzSpeed = 150
const jumpForce = 500
const gravity = 1200
const canvas = {
    width: 1280,
    height: 720
}

const fadeOut = k.add([
        k.rect(canvas.width, canvas.height),
        k.pos(0, 0),
        k.color(255, 255, 255),
        k.opacity(0),
])

const allDialogs = [
    ["Today's the day.", 40, 520],
    ["Their last day in town.", 80, 480],
    ["I have to tell them.", 80, 160],
    ["I have to tell them that I ... I", 680, 520],
    ["love them.", 120, 240],
    ["Oh. A train ... it just left. Did I miss the last bell?", 160, 490],
    ["'Hello *****! Looking for someone?'", 360, 40],
    ["'Yes, I ... I am! I'm looking for, well ... um, you.'", 320, 600],
//  ["'Oh? What for? Quick, the last train bell is ringing soon! My train is over there!'", 80, 160],
//  ["'Right! Um, I just wanted to say that I ... well, I ...'", 80, 160],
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

k.setGravity(gravity)

// k.add([
//    k.rect(canvas.width, 40),
//    k.pos(0, canvas.height - 40),
//    k.area(),
//  k.body({isStatic: true}),
//  k.color(45, 47, 55)
// ])

const player = k.add([
    k.rect(28, 28),
    k.pos(100, 400),
    k.area(),
    k.body({jumpForce: jumpForce}),
    k.color(190, 190, 185),
    "player"
])
//#endregion
//#region movement
player.onUpdate(() => {
    if (k.isKeyDown(["left", "a"])) {
        player.move(-horzSpeed, 0)
    } else if (k.isKeyDown(["right", "d"])) {
        player.move(horzSpeed, 0)
    }
})

k.onKeyPress(["space", "w", "up"], () => {
    if (player.isGrounded()) {
        player.jump()
    }
})
//#endregion
//#region level creation funcs
function createPlatform(x, y, width, height) {
    k.add([
        k.rect(width, height),
        k.pos(x, y),
        k.area(),
        k.body({isStatic: true}),
        k.color(75, 80, 95),
        "platform"
    ])
}

const key = k.add([
        k.rect(40, 40),
        k.pos(200, 400),
        k.area(),
        k.color(255, 215, 0),
        "key"
    ])

function createDoor(x, y, width, height){
    k.add([
        k.rect(width, height),
        k.pos(x, y),
        k.area(),
        k.body({isStatic: true}),
        k.color(120, 75, 40),
        "door"
    ])
}

const endZone = k.add([
    k.rect(40, 40),
    k.pos(100, 400),
    k.area(),
    k.color(184, 92, 92),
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
    let allDoors = k.get("door")
    for (let i = 0; i < allDoors.length; i++) {
        allDoors[i].destroy()
    }
    endZone.pos = k.vec2(-endZone.width - 10, 800)
    key.pos = k.vec2(-key.width - 10, 800)
    player.pos = k.vec2(-endZone.width - 10, 800)
}

k.onClick("startButton", () => {
            let allstartScreenMats = k.get("startScreen")
            for (let i = 0; i < allstartScreenMats.length; i++) {
                allstartScreenMats[i].destroy()
            }
            let allPlats = k.get("platform")
            for (let i = 0; i < allPlats.length; i++) {
                allPlats[i].destroy()
            }
            currentLevel = 7 //CHANGE LEVEL HERE FOR PLAYTESTING
            loadLevel()
        })

k.onClick("endButton", () => {
            let allendScreenMats = k.get("endScreen")
            for (let i = 0; i < allendScreenMats.length; i++) {
                allendScreenMats[i].destroy()
            }
            let allPlats = k.get("platform")
            for (let i = 0; i < allPlats.length; i++) {
                allPlats[i].destroy()
            }
            currentLevel = 0
            loadStartScreen()
        })

k.onKeyPress("r", loadLevel)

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
    endZone.pos = k.vec2(-endZone.width - 10, 0)
    key.pos = k.vec2(-key.width - 10, 0)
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
    await k.tween(
        fadeOut.opacity,
        1,
        0.2,
        (value) => fadeOut.opacity = value,
        k.easings.easeOutQuad
    )
    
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
    await k.tween(
        fadeOut.opacity,
        0,
        0.2,
        (value) => fadeOut.opacity = value,
        k.easings.easeOutQuad
    )

    await addStoryText(allDialogs[currentLevel][0], allDialogs[currentLevel][1], allDialogs[currentLevel][2])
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

endZone.onCollide("player", () => {
    let allPlats = k.get("platform")
    let allDoors = k.get("door")
    for (let i = 0; i < allPlats.length; i++) {
        allPlats[i].destroy()
    }
    for (let i = 0; i < allDoors.length; i++) {
        allDoors[i].destroy()
    }
   
    if (currentLevel === allLevels.length - 1) {
        loadEndScreen()
    } else {
        currentLevel += 1
        loadLevel()
    }
    
})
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
})
//#endregion