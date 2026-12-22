let mouseX = 0, mouseY = 0;

function doMouseMove(e) {
    mouseX = e.x;
    mouseY = e.y;
}

function doClick(e) {

}

function doKeyDown(e) {
    if (curMap.preventInput) {return;}
    if (textBoxes.length > 0) {
        textBoxes.pop();
        return;
    }

    // toggle curMap.mapEdit
    if (e.key == "q") {
        curMap.editMap = (curMap.editMap) ? false : true;
    }

    // Map Edit controls

    if (curMap.editMap) {
        // grow/shrink map
        if (e.key == "[" || e.key == "]") {
            growShrinkMap(e);
        }
        
        // spritesheet tile selection controls
        if (e.key == "a") {
            curMap.s.tileSelectionX --;
            if (curMap.s.tileSelectionX < 0) {curMap.s.tileSelectionX = 0;}
        }
        if (e.key == "d") {
            curMap.s.tileSelectionX ++;
            if (curMap.s.tileSelectionX >= curMap.s.repeatWidth) {curMap.s.tileSelectionX = curMap.s.repeatWidth - 1;}
        }
        if (e.key == "w") {
            curMap.s.tileSelectionY --;
            if (curMap.s.tileSelectionY < 0) {curMap.s.tileSelectionY = 0;}
        }
        if (e.key == "s") {
            curMap.s.tileSelectionY ++;
            if (curMap.s.tileSelectionY >= curMap.s.repeatWidth) {curMap.s.tileSelectionY = curMap.s.repeatWidth - 1;}
        }

        // map tile selection controls
        if (e.key == "ArrowUp") {
            curMap.editSelectionY --;
            if (curMap.editSelectionY < 0) {curMap.editSelectionY = 0;}
        }
        if (e.key == "ArrowDown") {
            curMap.editSelectionY ++;
            if (curMap.editSelectionY >= curMap.h) {curMap.editSelectionY = curMap.h - 1}
        }
        if (e.key == "ArrowLeft") {
            curMap.editSelectionX --;
            if (curMap.editSelectionX < 0) {curMap.editSelectionX = 0;}
        }
        if (e.key == "ArrowRight") {
            curMap.editSelectionX ++;
            if (curMap.editSelectionX >= curMap.w) {curMap.editSelectionX = curMap.w - 1;}
        }

        // assignment controls
        if (e.key == "e") {
            // put spritesheet selection on base tile layer
            let sel = curMap.editSelectionX + (curMap.editSelectionY * curMap.w);
            curMap.tileMap[sel] = curMap.s.tileSelectionX + (curMap.s.tileSelectionY * curMap.s.repeatWidth);
        }
        if (e.key == "r") {
            // put spritesheet selection on second tile layer
            let sel = curMap.editSelectionX + (curMap.editSelectionY * curMap.w);
            curMap.tileMapL2[sel] = curMap.s.tileSelectionX + (curMap.s.tileSelectionY * curMap.s.repeatWidth);
        }
        if (e.key == "t") {
            // assign meta layer
            let sel = curMap.editSelectionX + (curMap.editSelectionY * curMap.w);
            const newTileNum = prompt(`Current number ${curMap.metaMap[sel]} enter new tile number`);
            curMap.metaMap[sel] = newTileNum;
            if (newTileNum == 2) {
                let d = new Door(sel);
                curMap.tileMapL2[sel] = d.defaultSprite;
                curMap.doors.push(d);
            } else if (newTileNum == 3) {
                let k = new Key(sel)
                curMap.tileMapL2[sel] = k.defaultSprite;
                curMap.keys.push(k);
            }
        }

        if (e.key == "1") {
            // fast assign blocked tile movement
            let sel = curMap.editSelectionX + (curMap.editSelectionY * curMap.w);
            if (curMap.metaMap[sel] == 1) {
                curMap.metaMap[sel] = -1;
            } else {
                curMap.metaMap[sel] = 1;
            }
        }

        // move camera/ego
        if (e.key == "i") {
            curMap.cameraY --;
        }
        if (e.key == "k") {
            curMap.cameraY ++;
        }
        if (e.key == "j") {
            curMap.cameraX --;
        }
        if (e.key == "l") {
            curMap.cameraX ++;
        }

        if (e.key == 'x') {
            // save current map as file
            saveMapAsFile(curMap,'exportedMap.json');
        }

        if (e.key == 'z') {
            loadMapFromFile('./maps/exportedMap.json');
        }
    } else {

        // Player controls
        if (
            e.key == "ArrowUp" ||
            e.key == "ArrowDown" ||
            e.key == "ArrowLeft" ||
            e.key == "ArrowRight"
        ) {
            let meta = curMap.checkMovement(ego, e);
            if (meta == 3) {
                // pickup key

            }
        }
    }
}

function doKeyUp(e) {
    if (e.key == " ") {

    }
}