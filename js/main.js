// canvas defined in index.html
let debug = true;
let editMap = false;
let ego;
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
