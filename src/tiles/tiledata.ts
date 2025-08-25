export interface TileData {
  id: number;
  name: string;
  src: string;
  collidable: boolean;
  isDoor: boolean;
}

export const TILE_DATA: Record<string, TileData> = {
  air: { id: 0, name: 'air', src: '../assets/air.png', collidable: false, isDoor: false },
  tree: { id: 1, name: 'tree', src: '../assets/tree.png', collidable: true, isDoor: false },
  water: { id: 2, name: 'water', src: '../assets/water.png', collidable: true, isDoor: false },
  rock: { id: 3, name: 'rock', src: '../assets/rock.png', collidable: true, isDoor: false },
  chest: { id: 4, name: 'chest', src: '../assets/chest.png', collidable: false, isDoor: true },
};