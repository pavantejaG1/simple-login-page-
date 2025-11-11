import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./feature/feature-routing-module').then(m => m.FeatureRoutingModule), // Delegate routing to FeatureRoutingModule
  },
];
