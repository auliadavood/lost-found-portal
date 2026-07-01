import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { AddItemComponent } from './pages/add-item/add-item';
import { EditItemComponent } from './pages/edit-item/edit-item';

export const routes: Routes = [

  {
    path:'',
    component:HomeComponent
  },

  {
    path:'add',
    component:AddItemComponent
  },

  {
    path:'edit/:id',
    component:EditItemComponent
  }

];