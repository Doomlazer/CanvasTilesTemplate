function draw() {
    // clear
    //ctx.clearRect(0, 0, c.width, c.height);

    // fill background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, c.width, c.height);

    /////////
    // test
    /////////
    //ctx.strokeStyle = '#FF0000';
    //ctx.fillStyle = '#FF0000';
    //drawLines([0,0,30,80,80,30]);
    //drawCircle(40, 40, 20);
    //drawCircle(100, 100, 50, 0, Math.PI * 180, true, false);
    //drawCircle(200, 100, 50, 0, Math.PI * 1, true, false);

    // shadowedText(text, x, y, mode = -1, distance = 1, txtColor = '#FFFFFF', bgColor = '#888888', stroke = true)
    //ctx.font = "24px Arial";
    //shadowedText("this is a test!", 500, 500,-1)
    
    //if (debug) {drawSpritesheet(spriteSheet);}
    curMap.drawMap();

    //drawTextBox('Tony:\n\n\t"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vitae semper elit, quis ultricies dolor. Donec non neque sed nisl feugiat consequat sit amet nec ipsum. Nulla facilisi. Fusce sed posuere leo. Morbi a nisl bibendum, interdum velit eget, mollis est. Proin consectetur massa ac nisl egestas, vel facilisis nisl lobortis. Suspendisse mattis, quam ac fermentum consectetur, mi nisi aliquam enim, sit amet molestie nulla eros ac tortor. Vestibulum consectetur eros eros, eget volutpat nisl faucibus at. Aenean mattis viverra rutrum. Praesent tincidunt non purus sit amet malesuada. Sed blandit sapien felis, quis lacinia ipsum eleifend ut. Suspendisse eu elit nibh."');
    if (textBoxes.length > 0) {
        for (let i = 0; i < textBoxes.length; i ++) {
            // drawTextBox([TEXT], [X], [Y], [boxWidth], [spritesheet]]
            drawTextBox(textBoxes[i]);
        }
    }

    //drawCursor();
}

function drawTextBox(text, xx = -1, yy = -1, boxW = -1, s = systemSpriteSheet) {
    ctx.font = `${s.tileHeight}px Courier Prime`;
    ctx.fillStyle = '#000000';
    let boxWidth; // decides text wrap width
    if (boxW == -1) {
        boxWidth = 30;
    } else {
        boxWidth = boxW;
    }
    let textArray = textWrapLines(ctx, text, (boxWidth - 2) * s.tileWidth);
    let boxHeight = 3 + textArray.length;
    let x,y;
    if (xx == -1 && yy == -1) {
        x = (getWidth()/2) - (boxWidth / 2 * s.tileWidth);
        // appears one tile space above bottom
        y = (getHeight() - s.tileHeight - (boxHeight * s.tileHeight));
    } else {
        x = xx;
        y = yy;
    }

    // draw box backdrop
    for (let h = 0; h < boxHeight; h ++) {
        for (let w = 0; w < boxWidth; w ++) {
            let tNum = 9; // center text box tile is default
            if (h == 0 && w == 0) {
                tNum = 0; // top left corner
            } else if (h == 0 && w == boxWidth - 1) {
                tNum = 2; // top right corner
            } else if (h == boxHeight - 1 && w % boxWidth == 0) {
                tNum = 16; // bottom left corner
            } else if (h == boxHeight - 1 && w == boxWidth - 1) {
                tNum = 18; // bottom right corner
            } else if (h == 0) {
                tNum = 1; // top middle
            } else if (h == boxHeight - 1) {
                tNum = 17; // bottom middle
            } else if (w % boxWidth == 0) {
                tNum = 8; // left center
            } else if (w % boxWidth == boxWidth - 1) {
                tNum = 10; // right center
            }
            drawTileNumber(
                tNum,
                x + (w * s.tileWidth),
                y + (h * s.tileHeight),
                s
            );
        }
    }

    // draw the text
    for (let i = 0; i < textArray.length; i ++) {
        ctx.fillText(
            textArray[i],
            x + s.tileWidth,
            y + (s.tileHeight*2.4) + (s.tileHeight * i)
        );
    }
}

function drawCursor() {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    let x = mouseX, y = mouseY;
    const line = [x,y,x,y+10,x+5,y+10,x+8,y+15,x+5,y+10,x+10,y+10,x,y];
    drawLines(line);

    if (debug) {
        ctx.font = scaleFont(0.015, "arial");
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText("x:" + x + ", y:" + y, x + 10, y+20);
    }
}

function drawCircle(x, y, radius, start = 0, end = 360, counterclockwise = false, fill = false) {
    ctx.beginPath();
    ctx.arc(x, y, radius, start, end, counterclockwise);
    if (fill) {
        ctx.fill();   
    } else {
        ctx.stroke();
    }
}

function drawLines(l) {
    ctx.beginPath();
    ctx.moveTo(l[0], l[1]);
    for (let i = 2; i < l.length; i += 2) {
        ctx.lineTo(l[i], l[i+1]);
    }
    ctx.stroke();
}

function shadowedText(text, x, y, mode = -1, distance = 2, txtColor = '#000000', bgColor = '#0000FF', stroke = false) {
    // modes 0:outline, 1:top-left
    let a = [
        {x:-distance,y:-distance},{x:0,y:-distance},{x:distance,y:-distance},
        {x:-distance,y:0},{x:distance,y:0},
        {x:-distance,y:distance},{x:0,y:distance},{x:-distance,y:distance}
    ];

    // shadow text
    if (mode === -1) {
        for (let i = 0; i < 8; i ++) {
            if (stroke) {
                ctx.strokeStyle = bgColor;
                ctx.strokeText(text, x + a[i].x, y + a[i].y);
            } else {
                ctx.fillStyle = bgColor;
                ctx.fillText(text, x + a[i].x, y + a[i].y);
            }
        }
    } else {
        if (stroke) {
            ctx.strokeStyle = bgColor;
            ctx.strokeText(text, x + a[mode].x, y + a[mode].y);
        } else {
            ctx.fillStyle = bgColor;
            ctx.fillText(text, x + a[mode].x, y + a[mode].y);
        }
    }

    // foreground text
    if (stroke) {
        ctx.strokeStyle = txtColor;
        ctx.strokeText(text, x, y);
    } else {
        ctx.fillStyle = txtColor;
        ctx.fillText(text, x, y);
    }
}

