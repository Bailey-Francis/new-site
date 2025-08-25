interface door{
    x:number,
    y:number,
    mapTo:number,
    toX:number,
    toY:number,
    xOffset:number,
    yOffset:number
}

export class Doors{

    private dL0:door[] = [{x:23, y:4, mapTo:1, toX:0, toY:4, xOffset:0, yOffset:0}]
    private dL1:door[] = [{x:0, y:4, mapTo:0, toX:23, toY:4, xOffset:-8, yOffset:0}]
    private dLL = [this.dL0, this.dL1]

    public returnDoor(map:number, pos:{x:number, y:number}){
        const list=this.dLL[map]
        for (let i=0; i<list.length; i++){
            const door=list[i]
            if(door.x==pos.x && door.y==pos.y){
                return {mapTo:door.mapTo, toX:door.toX+door.xOffset, toY:door.toY+door.yOffset, xOffset:door.xOffset, yOffset:door.yOffset}
            }
        }
        return false
    }
}