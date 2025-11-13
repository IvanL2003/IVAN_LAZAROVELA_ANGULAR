/**
 * Interfaz Movie
 * Define la estructura de datos para una película
 * Este modelo se utiliza en toda la aplicación para mantener consistencia
 */
export interface Movie {
  // Identificador único de la película
  id: number;
  
  // Título de la película
  title: string;
  
  // Año de estreno
  year: number;
  
  // Director de la película
  director: string;
  
  // Género(s) de la película
  genre: string[];
  
  // Duración en minutos
  duration: number;
  
  // Puntuación (de 0 a 10)
  rating: number;
  
  // URL de la imagen/poster
  imageUrl: string;
  
  // Sinopsis o descripción
  synopsis: string;
  
  // Actores principales
  cast: string[];
  
  // Premios ganados (opcional)
  awards?: string[];
  
  // Disponible en streaming (opcional)
  streaming?: boolean;
}