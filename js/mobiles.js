class Mobile {
    constructor(name, type, x, y) {
        this.name = name;
        this.type = type;
        this.x = x;
        this.y = y;
        this.hp = 10;
        this.mp = 0;
        this.money = 100;
        this.sprite = 44;
        this.inv = [];
    }
}

class Item {
    constructor(type) {
        this.name = 'generic'
        this.value = 100;
        this.attack = 0;
        this.defense = 0;
    }
}

class Key {
    constructor(target) {
        if (curMap.doors.length > 0) {
            this.type = 'Key';
            this.mapNumber = curMap.mapNumber;
            this.doorNumber = curMap.doors.length-1;
            this.name = `map ${this.mapNumber} - door ${this.doorNumber}`
            this.defaultSprite = 47;
            this.notCollected = true;
            this.tileNumber = target;
        }
    }
}

class Door {
    constructor(target) {
        this.type = "Door";
        this.tileNumber = target;
        this.name = 'generic'
        this.locked = true;
        this.doorNumber = curMap.doors.length;
        this.unlockedSprite = -1;
        this.mapNumber = curMap.mapNumber;
        this.defaultSprite = 49;
    }
}

