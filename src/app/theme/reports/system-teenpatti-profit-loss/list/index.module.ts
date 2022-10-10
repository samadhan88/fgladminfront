import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ListComponent } from './index.component';

const routes: Routes = [
  {
    path: ':sid',
    component: ListComponent
  },
  {
    path: ':sid/:uid',
    component: ListComponent
  },
];

@NgModule({
  imports: [
    CommonModule, RouterModule.forChild(routes),
    FormsModule, ReactiveFormsModule
  ], exports: [
    RouterModule
  ], declarations: [
    ListComponent
  ]
})
export class ListModule {

}
