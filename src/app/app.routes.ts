import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Card } from './card/card';
import { SingleListview } from './singlelistview/singlelistview';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Card },
  { path: 'singlelistview/:titleid', component: SingleListview }
];
