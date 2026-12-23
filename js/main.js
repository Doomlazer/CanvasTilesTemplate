// canvas defined in index.html
let debug = true;
let editMap = false;
let ego;
let textBoxes = ["Welcome fool to your ultimate demise:\n\n\tSUPER KAWIAI SUPTECH NIGHT MARE!!"]
let systemSpriteSheet;
let spriteSheet;
let curMap;
let mapCount = 0;

async function init() {
    window.addEventListener('click', doClick);
    window.addEventListener('contextmenu', function (e) {
        // disable right-click menu
        e.preventDefault();
    });
    window.addEventListener("keyup", doKeyUp);
    window.addEventListener('keydown', doKeyDown);  
    window.addEventListener('mousemove', doMouseMove);
    window.addEventListener('resize', doResize);
    // SpriteSheet constructor (xOff, yOff, tileWidth, tileHeight, repeatWidth, repeatHeight, gap = 0)
    // system tiles - contains text box tiles at locations 0,1,2,9,10,11,17,18,19
    systemSpriteSheet = new SpriteSheet(0, 0, 16, 16, 8, 8, 0, 0);
    systemSpriteSheet.image = await preloadImage("./images/defaultGameAssets.png");
    systemSpriteSheet.imagePath = "./images/defaultGameAssets.png";
    // curSpriteSheet
    spriteSheet = new SpriteSheet(0, 0, 16, 16, 8, 8, 0, 0);
    spriteSheet.image = await preloadImage("./images/tileset_1bit.png");
    spriteSheet.imagePath = "./images/tileset_1bit.png";
    // Map(w, h, s = spriteSheet)
    curMap = new Map(16, 16);
    let name = (getRandInt(2) == 1) ? "Karen" : 'Gavin';
    ego = new Mobile(name, 'ego', curMap.cameraX, curMap.cameraY);
    curMap.genRandMap();
    doResize();
    requestAnimationFrame(frame);
}

function frame(timestamp) {
    draw();
    requestAnimationFrame(frame);
}
