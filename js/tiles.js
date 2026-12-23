class SpriteSheet {
    constructor (xOff, yOff, tileWidth, tileHeight, repeatWidth, repeatHeight, gapW = 0, gapH = 0) {
        this.xOff = xOff;
        this.yOff = yOff;
        this.tileWidth = tileWidth;
        this.tileHeight = tileHeight;
        this.repeatWidth = repeatWidth;
        this.repeatHeight = repeatHeight;
        this.gapW = gapW;
        this.gapH = gapH;
        this.image;
        this.imagePath;
        this.tileSelectionX = 0;
        this.tileSelectionY = 0;
    }
}

class Map {
    constructor(w, h, s = spriteSheet) {
        this.bgColor = '#006600';
        this.bgTile = 63;
        this.tileBackground = false;
        this.w = w;
        this.h = h;
        this.s = s;
        this.x = getWidth()/2;
        this.y = getHeight()/2;
        this.cameraX = Math.floor(this.w/2);
        this.cameraY = Math.floor(this.h/2);
        this.tileMap = [];
        this.tileMapL2 = [];
        this.metaMap = [];
        this.exits = [];
        this.doors = [];
        this.keys = [];
        this.editMap = false;
        this.editSelectionX = 0;
        this.editSelectionY = 0;
        this.preventInput = false;
        this.acknowledgedRisk = false;
        this.mapNumber = mapCount;
        mapCount ++;
    }

    genRandMap() {
        let n = this.s.repeatWidth * this.s.repeatHeight;
        for (let i = 0; i < this.w * this.h; i ++) {
            this.tileMap[i] = 0; //getRandInt(n);
            this.tileMapL2[i] = -1;
            this.metaMap[i] = -1;
        }
        if (debug) {console.log(this.tileMap)}
    }

    drawMap() {
        // fill background with default tile if enabled
        if (this.tileBackground) {
            // align background tiles with camera
            let tileW = this.s.tileWidth;
            let tileH = this.s.tileHeight;

            let screenW = getWidth();
            let screenH = getHeight();

            // Actual screen position of the map's top-left tile
            let mapX = this.x - (this.cameraX * tileW);
            let mapY = this.y - (this.cameraY * tileH);

            // Align background grid to the base tile grid
            let xRemainder = ((mapX % tileW) + tileW) % tileW;
            let yRemainder = ((mapY % tileH) + tileH) % tileH;

            for (let h = -1; h < (screenH / tileH); h++) {
                for (let w = -1; w < (screenW / tileW); w++) {
                    drawTileNumber(
                        this.bgTile,
                        xRemainder + (tileW * w),
                        yRemainder + (tileH * h)
                    );
                }
            }
        }
        for (let i = 0; i < this.w * this.h; i ++) {
            let ty = 0;
            if (i >= this.w) {
                ty =  (i - (i % this.w)) / this.w;
            }
            // draw Base Tile
            drawTileNumber(
                this.tileMap[i],
                this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * (i % this.w)), // offset + camera offset + i*tileWidth
                this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * ty)
            );
            // draw Layer2 tiles
            if (this.tileMapL2[i] != -1) {
                drawTileNumber(
                    this.tileMapL2[i],
                    this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * (i % this.w)), // offset + camera offset + i*tileWidth
                    this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * ty)
                );
            }
            //shadowedText(i,5 + (this.s.tileWidth * (i % this.s.repeatWidth)), 20 + (this.s.tileHeight * ty));
        }

        if (this.editMap) {
            // draw grid on map
            for (let i = 0; i < this.w * this.h; i ++) {
                let ty = 0;
                if (i >= this.s.repeatWidth) {
                    ty =  (i - (i % this.w)) / this.w;
                }
                ctx.strokeStyle = '#CCCCCC';
                ctx.strokeRect(
                    this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * (i % this.w)), // offset + camera offset + i*tileWidth
                    this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * ty),
                    this.s.tileWidth,
                    this.s.tileHeight
                );
                if (this.metaMap[i] == 1) {
                    ctx.fillStyle = '#FF0000';
                    ctx.fillRect(
                        this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * (i % this.w)), // offset + camera offset + i*tileWidth
                        this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * ty),
                        5,
                        5
                    );
                }
            }
            // draw selected map tile
            ctx.strokeStyle = '#ff0000';
            ctx.lineWidth = 3;
            ctx.strokeRect(
                this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * this.editSelectionX),
                this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * this.editSelectionY),
                this.s.tileWidth,
                this.s.tileHeight
            );
            ctx.lineWidth = 1;

            // drawSelected spritesheet tile
            drawSpritesheet(curMap.s);

            // display the edit controls at top right
            drawEditHelp();
        }

        // Draw ego
        drawTileNumber(
            ego.sprite,
            this.x - (this.cameraX * this.s.tileWidth) + (this.s.tileWidth * (ego.x % this.w)), // offset + camera offset + i*tileWidth
            this.y - (this.cameraY * this.s.tileHeight) + (this.s.tileHeight * ego.y)
        );

    }

    checkMovement(mobile, e) {
        // 1 = blocked
        // 2 = locked door
        let mLoc = mobile.x + (mobile.y * curMap.w);
        let target;
        let meta;
        let bonk = "You walk into an immovable object. BONK!";
        switch (e.key) {
            case "ArrowUp":
                target = mLoc - curMap.w;
                meta = curMap.metaMap[target];
                if (meta != 1 && meta != 2 && mobile.y > 0) {
                    if (mobile.type == 'ego') {
                        curMap.cameraY--;
                        if (curMap.cameraY < 0) curMap.cameraY = 0;
                    }
                    mobile.y--;
                } else if (meta == 1) {
                    textBoxes.push(bonk);
                }
                break;

            case "ArrowDown":
                target = mLoc + curMap.w;
                meta = curMap.metaMap[target];
                if (meta != 1 && meta != 2 && mobile.y < curMap.h - 1) {
                    if (mobile.type == 'ego') {
                        curMap.cameraY++;
                        if (curMap.cameraY >= curMap.h) curMap.cameraY = curMap.h - 1;
                    }
                    mobile.y++;
                } else if (meta == 1) {
                    textBoxes.push(bonk);
                }
                break;

            case "ArrowLeft":
                target = mLoc - 1;
                meta = curMap.metaMap[target];
                if (meta != 1 && meta != 2 && mobile.x > 0) {
                    if (mobile.type == 'ego') {
                        curMap.cameraX--;
                        if (curMap.cameraX < 0) curMap.cameraX = 0;
                    }
                    mobile.x--;;
                } else if (meta == 1) {
                    textBoxes.push(bonk);
                }
                break;

            case "ArrowRight":
                target = mLoc + 1;
                meta = curMap.metaMap[target];
                if (meta != 1 && meta != 2 && mobile.x < curMap.w - 1) {
                    if (mobile.type == 'ego') {
                        curMap.cameraX++;
                        if (curMap.cameraX >= curMap.w) curMap.cameraX = curMap.w - 1;
                    }
                    mobile.x++;
                } else if (meta == 1) {
                    textBoxes.push(bonk);
                }
                break;
            default:
        }
        //console.log("moving to meta tile:", meta)
        this.doMeta(meta, mobile, target);
    }

    doMeta(meta, mobile, target) {
        if (meta == 2) {
            // find wich door
            let door = -1;
            for (let d of curMap.doors) {
                if (d.tileNumber == target) {
                    door = d;
                }
            }
            console.log("door",door)
            if (door != -1) {
                for (let k of ego.inv) {
                    console.log("k.type",k.type);
                    if (k.type == "Key") {
                        console.log(k.mapNumber == curMap.mapNumber, k.doorNumber == door.doorNumber, k.doorNumber, door.doorNumber)
                        if (k.mapNumber == curMap.mapNumber && k.doorNumber == door.doorNumber) {
                            curMap.tileMapL2[target] = -1;
                            curMap.metaMap[target] = -1;
                            
                            ego.inv = ego.inv.filter(f => f.tileNumber == target);
                        }
                    }
                }
            }
        } else if (meta == 3) {
            console.log("stepped on keys ","curMap.keys",curMap.keys,curMap)
            for (let k of curMap.keys) {
                if (k.notCollected) {
                    let mLoc = mobile.x + (mobile.y * curMap.w);
                    console.log(k.mapNumber, k.doorNumber);
                    if (k.tileNumber == mLoc) {
                        curMap.tileMapL2[mLoc] = -1;
                        curMap.metaMap[mLoc] = -1;
                        ego.inv.push(k);
                        k.notCollected = false;
                    }
                    console.log("curMap.keys is now ", curMap.keys, "ego.inv",ego.inv)
                }
            } 
        } else if (meta > 999 && meta < 2000) {
            // change maps
            console.log("real meta is ",meta)
            meta = meta - 1000;
            if (mobile.type = 'ego') {
                let e = curMap.exits[meta];
                loadMapFromFile(e.path, e.destX, e.destY);
            } else {
                // TODO: allow mobs to move across maps
                mobile.mapPath = curMap.exits[meta];
            }
        } else if (meta > 1999 && meta < 2000) {
            // pickup item
            meta = meta - 2000;
            if (mobile.type = 'ego') {
                
            }
        }
    }
}


function drawSpritesheet(s) {
    // highlight transparancy with colored background
    ctx.fillStyle = '#ff00ee';
    ctx.fillRect(s.xOff, s.yOff, (s.repeatWidth + s.gapW) * s.tileWidth, (s.repeatHeight + s.gapH) * s.tileHeight);

    ctx.drawImage(s.image, 0, 0);
    ctx.strokeStyle = '#ff0000';
    for (let h = 0; h < s.repeatHeight; h ++) {
        for (let w = 0; w < s.repeatWidth; w ++) {
            //console.log((s.tileWidth + s.gap * w))
            ctx.strokeRect(
                s.xOff + (s.tileWidth + s.gapW) * w,
                s.yOff + (s.tileHeight + s.gapH) * h,
                s.tileWidth,
                s.tileHeight
            );
        }
    }
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 3;
    ctx.strokeRect(
        s.xOff + (s.tileWidth + s.gapW) * s.tileSelectionX,
        s.yOff + (s.tileHeight + s.gapH) * s.tileSelectionY,
        s.tileWidth,
        s.tileHeight
    );
    ctx.lineWidth = 1;
}

function drawTileNumber(n, x, y, s = spriteSheet) {
    let w = n % s.repeatWidth;
    let h = 0;

    if (n >= s.repeatWidth) {
        h =  (n - (n % s.repeatWidth)) / s.repeatWidth;
    }

    ctx.drawImage(
        s.image,
        s.xOff + (s.tileWidth + s.gapW) * w,
        s.yOff + (s.tileHeight + s.gapH) * h,
        s.tileWidth,
        s.tileHeight,
        x, //dest x
        y,
        s.tileWidth,
        s.tileHeight
    );
}

function drawEditHelp() {
    let x = getWidth() - 220;
    ctx.fillStyle = '#777777'
    ctx.fillRect(x, 0, 220,400);
    let strArray = [
        'q - toggle edit mode',
        'wasd - spritesheet tile selector',
        'Arrow Keys - Map tile selector',
        'e - place selected on base layer',
        'r - place selected on L2 layer',
        't - prompts to enter meta value',
        '1 - toggle movement blocked tile',
        'x - export the curMap as .JSON file',
        '] - grow map around the outer edge',
        '[ - shrink map around the outer edge'
    ]
    ctx.font = '14px Ariel';
    ctx.fillStyle = '#FFFFFF'
    for (let i = 0; i < 9; i++) {
        ctx.fillText(strArray[i], x + 10, 20 + (i * 40));
    }
}

function growShrinkMap(e) {
    if (e.key == "[") {
        // warn once per map
        if (!curMap.acknowledgedRisk) {
            if (!confirm(`You're able to delete the outer edge of the entire map, losing the tile info. Are you sure you want to proceed? ${curMap.acknowledgedRisk}`)) {
                return;
            } else {
                curMap.acknowledgedRisk = true;
            }
        }

        // shrink map by removing the outer edge
        const oldW = curMap.w;
        const oldH = curMap.h;
        const oldMap = curMap.tileMap;
        const oldMap2 = curMap.tileMapL2;
        const oldMeta = curMap.metaMap;

        curMap.w -= 2;
        curMap.h -= 2;
        let p = curMap.w * curMap.h;
        const newMap = new Array(p).fill(1);
        const newMap2 = new Array(p).fill(-1);
        const newMeta = new Array(p).fill(-1);

        curMap.cameraX--;
        curMap.cameraY--;

        for (let y = 0; y < curMap.h; y++) {
            for (let x = 0; x < curMap.w; x++) {
                let n = y * curMap.w + x;
                newMap[n] = oldMap[(y + 1) * oldW + (x + 1)];
                newMap2[n] = oldMap2[(y + 1) * oldW + (x + 1)];
                newMeta[n] = oldMeta[(y + 1) * oldW + (x + 1)];
            }
        }
        curMap.tileMap = newMap;
        curMap.tileMapL2 = newMap2;
        curMap.metaMap = newMeta;

    } else if (e.key == "]") {
        // grow map
        const oldW = curMap.w;
        const oldH = curMap.h;
        const oldMap = curMap.tileMap;
        const oldMap2 = curMap.tileMapL2;
        const oldMeta = curMap.metaMap;

        curMap.w += 2;
        curMap.h += 2;
        let n = curMap.w * curMap.h;
        const newMap = new Array(n).fill(1);
        const newMap2 = new Array(n).fill(-1);
        const newMeta = new Array(n).fill(-1);

        curMap.cameraX ++;
        curMap.cameraY ++;
        
        for (let y = 0; y < oldH; y++) {
            for (let x = 0; x < oldW; x++) {
                newMap[(y + 1) * curMap.w + (x + 1)] = oldMap[y * oldW + x];
                newMap2[(y + 1) * curMap.w + (x + 1)] = oldMap2[y * oldW + x];
                newMeta[(y + 1) * curMap.w + (x + 1)] = oldMeta[y * oldW + x];
            }
        }

        curMap.tileMap = newMap;
        curMap.tileMapL2 = newMap2;
        curMap.metaMap = newMeta;
    }
}