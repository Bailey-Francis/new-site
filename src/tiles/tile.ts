interface tile{
    var:string,
    id:number,
    coll:boolean,
    src:string,
    door:boolean,
}
const tileList:tile[] = [
    {var:'air', id:0, coll:false, src:'src/assets/air.png', door:false},
    {var:'tree', id:1, coll:true, src:'src/assets/tree.png', door:false},
    {var:'water', id:2, coll:true, src:'src/assets/water.png', door:false},
    {var:'rock', id:3, coll:true, src:'src/assets/rock.png', door:false},
    {var:'chest', id:4, coll:false, src:'src/assets/chest.png', door:true},
]

export class Tile {
    public texture = new Image
    public width:number = 50;
    public height:number = 50;
    public variety:string = '';
    public idNum:number = 0;
    public collision:boolean = false
    public  door:boolean = false

    constructor(id?:number){
        if(id){
            this.initTile(id)
        }
    }


    public getTile(id:number){
        return tileList[id]
    }

    public initTile(id:number){
        const tile = tileList[id]
        this.variety = tile.var;
        this.texture.src = tile.src;
        this.idNum = tile.id;
        this.collision = tile.coll
        this.door = tile.door
    }
}