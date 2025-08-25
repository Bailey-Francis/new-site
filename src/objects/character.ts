interface position{
    x: number,
    y:number
}

export class Character {
    public imageSrc = 'src/assets/character.png'
    public texture = new Image;
    public position:position = {x:3, y:3}
    public currentMap:number = 0

    constructor(){
        this.texture.src = this.imageSrc
    }


}