function doResize() {
    c.width = getWidth();
    c.height = getHeight();
}

function getWidth() {
    // multi-browser support
    if (self.innerWidth) {
        return self.innerWidth;
    }
    if (document.documentElement && document.documentElement.clientWidth) {
        return document.documentElement.clientWidth;
    }
    if (document.body) {
        return document.body.clientWidth;
    }
}

function getHeight() {
    if (self.innerHeight) {
        return self.innerHeight;
    }
    if (document.documentElement && document.documentElement.clientHeight) {
        return document.documentElement.clientHeight;
    }
    if (document.body) {
        return document.body.clientHeight;
    }
}

function getRandInt(i) {
    // getRandInt(3) returns 0, 1 or 2
    return Math.floor(Math.random() * i);
}

function scaleFont(s, f) {
    return (c.width * s) + "px " + f;                     
}

function shuffle(array) {
    // Fisher-Yates shuffle
    let t,r,l;
    l = array.length-1;
    while (l) {
        r = getRandInt(l);
        t = array[r];
        array[r] = array[l];
        array[l] = t;
        l--;
    }
}

function preloadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = () => {
            resolve(img);
        };

        img.onerror = () => {
            reject(new Error(`Failed to load image: ${url}`));
        };

        img.src = url;
    });
}

function saveMapAsFile(jsonObject, filename) {
    const jsonString = JSON.stringify(jsonObject);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
}

async function loadMapFromFile(filePath, meta = 0) {
    const res = await fetch(filePath);
    console.log(res)
    const f = await res.json();

    // load spritesheet
    spriteSheet.image = await preloadImage(f.s.imagePath);
    spriteSheet.xOff = f.s.xOff;
    spriteSheet.yOff = f.s.yOff;
    spriteSheet.tileWidth = f.s.tileWidth;
    spriteSheet.tileHeight = f.s.tileHeight;
    spriteSheet.repeatWidth = f.s.repeatWidth;
    spriteSheet.repeatHeight = f.s.repeatHeight;
    spriteSheet.gapW = f.s.gapW;
    spriteSheet.gapH = f.s.gapH;
    spriteSheet.imagePath = f.s.imagePath;
    spriteSheet.tileSelectionX = f.s.tileSelectionX;
    spriteSheet.tileSelectionY = f.s.tileSelectionY;
    // load map
    curMap.bgColor = f.bgColor;
    curMap.bgTile = f.bgTile;
    curMap.tileBackground = f.tileBackground;
    curMap.w = f.w;
    curMap.h = f.h;
    curMap.s = spriteSheet;
    curMap.x = getWidth()/2;
    curMap.y = getHeight()/2;
    curMap.cameraX = f.cameraX;
    curMap.cameraY = f.cameraY;
    curMap.tileMap = f.tileMap;
    curMap.tileMapL2 = f.tileMapL2;
    curMap.metaMap = f.metaMap;
    curMap.exits = f.exits;
    curMap.entrances = f.entrances;
    curMap.editMap = false; //f.editMap;
    curMap.editSelectionX = f.editSelectionX;
    curMap.editSelectionY = f.editSelectionY;
    curMap.preventInput = f.preventInput;
    curMap.acknowledgedRisk = false;

    let e = curMap.entrances[meta];
    console.log(meta,e,curMap.entrances,curMap.mapPath);
    ego.x = e.x;
    ego.y = e.y;
    curMap.cameraX = e.x;
    curMap.cameraY = e.y;
}

function textWrapLines(ctx, text, maxWidth = getWidth(), tabAsSpace = false) {
    const newLine = String.raw`\n`;
    const tab = String.raw`\t`;
    var lines = [];
    var paragraphs = text.split(newLine);
    var paragraphs = text.split('\n');

    for (var p = 0; p < paragraphs.length; p++) {
        var currentLine = [];  
        var words = paragraphs[p].split(" ");

        for (var i = 0; i < words.length; i++) {
        var phrase = words[i].split(tab);
        var word = "";

        if (phrase.length > 1) {
            for (var x = 0; x < phrase.length; x++) {
            if (phrase[x].length < 1) {
                if (tabAsSpace == 1) {
                word += "  ";
                } else {
                word += tab;
                }
            } else {
                word += phrase[x];
            }
            }
        } else {
            word += phrase;
        }

        var width = (ctx.measureText(currentLine + " " + word).width);
        if (width < maxWidth) {
            if (currentLine.length > 0) {
            currentLine += " " + word;
            } else {
            currentLine += word;
            }
        } else {
            lines.push(currentLine);

            // breakup urls and other long words
            while (ctx.measureText(word).width > maxWidth) {
                let c = word.length;

                while (ctx.measureText(word.slice(0, c)).width > maxWidth) {
                    c--;
                }

                lines.push(word.slice(0, c));
                word = word.slice(c);
            }

            currentLine = word;
        }
        }
        lines.push(currentLine);
    } 
    return lines;
}