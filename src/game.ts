import {Mouse} from "./objects/mouse.ts"
import {Tile} from "./tiles/tile.ts"
import {Character} from "./objects/character.ts"
import {Doors} from "./map/doors.ts"

export function runGame(){
    const canvas = document.getElementById('canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');

    let map:string[][] = []
    //create Mouse
    const mouse:Mouse = {
        x:0,
        y:0,
        isClicked:false,
        selectedTile:'1'
    }

    const doors = new Doors

    //initiate Tile
    const tile = new Tile
    const maxTilesY = canvas.height/tile.height
    const maxTilesX = canvas.width/tile.width
    let xOffset = 0
    let yOffset = 0

    //Render a simple rectangle    
    if (ctx) {
    canvas.width = 800;
    canvas.height = 600;
    ctx.fillStyle = 'green';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    //tile List + initialize tiles
    const airTile = new Tile(0);
    const treeTile = new Tile(1);
    const waterTile = new Tile(2);
    const rockTile = new Tile(3);
    const chestTile = new Tile(4);
    const tileList:Tile[] = [airTile, treeTile, waterTile, rockTile, chestTile];

    for(let i=0; i<tileList.length; i++){
        tileList[i].initTile(i)
    }

    //init character
    const character = new Character;

    character.texture.onload = () => loadMap(`src/map/map${character.currentMap}.txt`)

    //init Map
    function blankMap(){
        map = []
        for (let y=0;y<maxTilesY;y++){
            map.push([])
            for(let x=0;x<maxTilesX;x++){
                map[y].push('0')
            }
        }
        reloadMap()
    }

    //load Map
    function reloadMap(){
        ctx!.clearRect;
        ctx!.fillStyle = 'green';
        ctx!.fillRect(0, 0, canvas.width, canvas.height);

        for(let y=0; y<map.length; y++){
            for(let x=0; x<map[0].length; x++){
                const thisTile = tileList[+map[y][x]]
                ctx!.drawImage(thisTile.texture, (x+xOffset)*50, (y+yOffset)*50, 50, 50)
            }
        }
        drawCharacter(character.position)
    }

    function drawCharacter(pos:{x:number, y:number}){
        ctx!.drawImage(character.texture, pos.x*50, pos.y*50, 50, 50)
    }
    
    //movement
    function moveCharacter(dir:string){
        let moveX:number = 0
        let moveY:number = 0
        if (dir=='ArrowUp'){
            moveY=-1;
        }
        else if (dir=='ArrowDown'){
            moveY=+1;
        }
        else if (dir=='ArrowLeft'){
            moveX=-1;
        }
        else if (dir=='ArrowRight'){
            moveX=+1;
        }
        //collision detection
        let newX = character.position.x+moveX; let newY = character.position.y+moveY;
        const nextTile = map[newY-yOffset][newX-xOffset]
        if(tileList[+nextTile].collision){
            console.log(`${tileList[+nextTile].variety} is in the way`)
        }
        //door
        else if(tileList[+nextTile].door){
            const doorInfo = doors.returnDoor(character.currentMap, {x: newX-xOffset, y: newY-yOffset})
            if(doorInfo){
                character.position.x=doorInfo.toX;
                character.position.y=doorInfo.toY;
                character.currentMap=doorInfo.mapTo
                xOffset=doorInfo.xOffset; yOffset=doorInfo.yOffset
                loadMap(`src/map/map${doorInfo.mapTo}.txt`)
            }
            else{
                ofOffset(newX, newY)
            }
        }
        else{
            ofOffset(newX, newY)
        }
        reloadMap()
    }

    //map offset
    function ofOffset(newX:number, newY:number){
        if(newX>maxTilesX-3 && map[0].length>=newX+(-xOffset)+3){
            xOffset-=1
        }
        else if(newX<3 && 0<=newX+(-xOffset)-3){
            xOffset+=1
        }
        else if(newY>maxTilesY-3 && map.length>=newY+(-yOffset)+3){
            yOffset-=1
        }
        else if(newY<3 && 0<=newY+(-yOffset)-3)
            yOffset+=1
        else{
            character.position.x = newX;character.position.y = newY;
        }
        return
    }

    //add Tile
    function addTile(tileType:string){
        const mapTile = getTileCoords()
        if(mapTile.xCoord<=maxTilesX && mapTile.xCoord>=0 && mapTile.yCoord<=maxTilesY && mapTile.yCoord>=0){
            if(+tileType<tileList.length){
                map[mapTile.yCoord][mapTile.xCoord] = tileType
            }
            else{
                map[mapTile.yCoord][mapTile.xCoord] = '0'
            }
        }
        reloadMap()
    }

    //get Tile
    function getTileCoords(){
        const xCoord:number = Math.floor(mouse.x/tile.width)
        const yCoord:number = Math.floor(mouse.y/tile.height)
        return {xCoord, yCoord}
    }

    //save
    function downloadTextFile() {
        const text = mapToString()
        const blob = new Blob([text], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'mapData.txt';
        link.click();
        URL.revokeObjectURL(link.href); // Clean up the URL object
    }

    //convert map to string
    function mapToString(){
        let mapString = ''
        for(let y=0; y<map.length; y++){
            for(let x=0; x<map[0].length; x++){
                mapString+=map[y][x]
            }
            mapString += '\n'
        }
        return mapString
    }

    //load map
    function loadMap(src:string){
    fetch(src)
    .then(response => response.text())
    .then(data => {
        mapDataToMap(data)
    })
    .catch(error => {
        console.error('Error loading file:', error);
    });
    }

    function mapDataToMap(data: string){
        map = data.trim().split('\n').map(line => line.split(''))
        reloadMap()
    }

    //Event Listeners
    document.addEventListener('mousemove', function(event) {
        mouse.x=event.clientX-8;
        mouse.y=event.clientY-8;
    });
    document.addEventListener('click', function() {
        addTile(mouse.selectedTile)
    })
    document.addEventListener('keydown', function(event){
        if(event.key=='9'){
            downloadTextFile()
        }
        else if(event.key=='8'){
            loadMap('src/map/map0.txt')
        }
        else if(event.key=='0'){
            blankMap()
        }
        else if(event.key=='ArrowUp'||event.key=='ArrowDown'||event.key=='ArrowRight'||event.key=='ArrowLeft'){
            moveCharacter(event.key)
        }
        else{
            mouse.selectedTile=event.key
        }


    })
}