# CanvasTilesTemplate

A HTML Canvas template for tile-based games

Alpha version, no where near complete

[Click to view demo](https://doomlazer.github.io/Canvas3dTemplate)

## Game controls

Arrow keys - movement

## Tile Map Editor

The engine currently supports two tile layers and a meta layer. 

The base layer is drawn first and L2 is intended for items and other tiles with transparency. 

The meta layer will control tile behaviors. Currently meta layer tiles with a value of 1 are impassible to the player - this is indicated in edit mode by a red square in the top right of the tile.

The ego is the player character and is always drawn on top of all all tile layers.

In edit mode the spritesheet is displayed and the spritesheet selected tile is highlighted in red. The Map selection tile is highlighted in green. These two selctions are used to assign tiles from the spritesheet to the map.

## Editor Controls 

Q - toggle edit mode

WASD - spritesheet tile selector

Arrow Keys - Map tile selector

e - place selected spritesheet tile on base tile layer

r - place selected spriteshee tile on the L2 tile layer.

t - prompts user to enter a value for the selected tile's meta layer. -1  = null, 1 - movement blocked, more to come later

x - export the curMap as .JSON file

] - grown map around the outer edge

[ - shrink map around the outer edge. Warning: this is distructive and removed tile data is discarded. User will be prompted for conformation the first time a map is shrunk