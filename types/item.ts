export interface Item {
    id: number;
    nombre: string;
    descripcion?: string | null;
    precio: number;
    disponible: boolean;
  }
  
  export interface CreateItemDto {
    nombre: string;
    descripcion?: string | null;
    precio: number;
    disponible?: boolean;
  }
  
  export interface UpdateItemDto {
    id: number;
    nombre?: string;
    descripcion?: string | null;
    precio?: number;
    disponible?: boolean;
  }