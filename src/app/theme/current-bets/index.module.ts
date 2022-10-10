import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CurrentBetsComponent } from './index.component';
import { PaginationComponent } from 'src/app/common/pagination.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';


const routes: Routes = [
  {
    path: '',
    component: CurrentBetsComponent,
  },
  {
    path: ':uid',
    component: CurrentBetsComponent,
  }
];

@NgModule({
  imports: [
    CommonModule, RouterModule.forChild(routes),
    FormsModule, ReactiveFormsModule ,InfiniteScrollModule
  ], exports: [
    RouterModule
  ], declarations: [
    CurrentBetsComponent
  ]
})
export class CurrentBetsModule {
}
