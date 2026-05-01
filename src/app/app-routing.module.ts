import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { NoAuthGuard } from './guards/no-auth.guard';
import { AuthGuard } from './guards/auth.guard';

// Configuración de rutas de la aplicación
const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth', // Redirige a la página de autenticación por defecto
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./pages/auth/auth.module').then(m => m.AuthPageModule), // Carga el módulo de autenticación
    canActivate: [NoAuthGuard] // Protege la ruta con el guard NoAuthGuard
  },
  {
    path: 'main',
    loadChildren: () =>
      import('./pages/main/main.module').then(m => m.MainPageModule), // Carga el módulo principal
    canActivate: [AuthGuard] // Protege la ruta con el guard AuthGuard
  },
  {
    path: 'calendar',
    loadChildren: () =>
      import('./calendar/calendar.module').then(m => m.CalendarPageModule) // Carga el módulo de calendario
  },
  {
    path: 'citas',
    loadChildren: () =>
      import('./citas/citas.module').then(m => m.CitasPageModule) // Carga el módulo de citas
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }) // Configura el enrutador con pre-carga de módulos
  ],
  exports: [RouterModule] // Exporta el módulo de enrutamiento
})
export class AppRoutingModule {}
