# CanvasTilesTemplate

A HTML Canvas template for tile-based games

Alpha version, no where near complete

[Click to view demo](https://doomlazer.github.io/CanvasTilesTemplate)

## Game controls

Arrow keys - movement

## Tile Map Editor

The ego is the player character and is always drawn on top of all tile layers.

The engine currently supports two tile layers and a meta layer. 

The base layer (curMap.tileMap) is drawn first and L2 (curMap.tileMapL2) is intended for items and other tiles with transparency. 

The meta layer (curMap.metaMap) controls tile behaviors. The metaMap is initialized as -1 (no effect) for each tile. Changing a tile's meta value has the following effects:

VAULE = 1: Impassible tile. Ego and Mobiles cannot move onto this tile - this is indicated in edit mode by a red square in the top right corner of the tile.

VALUES 1000-1999: Exit number. Stepping on the tile sets curMap to the path in curMap.exits[x], where x = value - 1000. if the tile's metaMap value is 1002, so the curMap is replaced by loading a JSON map file using the path in curMap.exits[2]. Ex. "./maps/filename.json"

In edit mode the spritesheet is displayed and the spritesheet selected tile is highlighted in red. The Map selection tile is highlighted in green. These two selctions are used to assign tiles from the spritesheet to the map.

## Editor Controls 

Q - toggle edit mode

WASD - spritesheet tile selector

Arrow Keys - Map tile selector

e - place selected spritesheet tile on base tile layer

r - place selected spriteshee tile on the L2 tile layer.

t - prompts user to enter a value for the selected tile's meta layer. -1  = null, 1 - movement blocked, more to come later

x - export the curMap as .JSON file

] - grow map around the outer edge

[ - shrink map around the outer edge. Warning: this is distructive and removed tile data is discarded. User will be prompted for conformation the first time a map is shrunk