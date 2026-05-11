import { Routes } from '@angular/router';

import { Home } from './view/pages/home/home';
import { ComarcaDetail } from './view/pages/comarca-detail/comarca-detail';
import { SelectorPage } from './view/pages/selector/selector';
import { PreferidesPage } from './view/pages/preferides/preferides';

export const routes: Routes = [
  { path: 'comarca/:name', component: ComarcaDetail },

  // Pàgina només amb el selector de fires
  { path: 'selector', component: SelectorPage },

  // Pàgina amb les fires preferides
  { path: 'preferides', component: PreferidesPage },

  // Home
  { path: '', component: Home },

  { path: '**', redirectTo: '' }
];
