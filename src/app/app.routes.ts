import { Routes } from '@angular/router';
import { Home  } from './home/home';
import { Info  } from './info/info';
import { MoviesComponent  } from './movies/movies-list/movies-list';
import { MovieDetailComponent  } from './movies/movie-detail/movie-detail';

export const routes: Routes = [
  { path: '', component: Home  },
  { path: 'info', component: Info  },
  {
    path: 'movies',
    component: MoviesComponent ,
    // children: [
    //   { path: ':id', component: MovieDetailComponent  } // ruta hija
    // ]
  },
   { path: 'movies/:id', component: MovieDetailComponent },
  { path: '**', redirectTo: '' }
];
