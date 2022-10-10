import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DepositComponent } from './index.component';

const routes: Routes = [
  {
    path: 'deposit/:uid',
    component: DepositComponent
  },
  {
    path: 'deposit/:uid/:amount/:rid',
    component: DepositComponent
  }
];

@NgModule({
  imports: [
    CommonModule, RouterModule.forChild(routes),
    FormsModule, ReactiveFormsModule
  ], exports: [
    RouterModule
  ], declarations: [
    DepositComponent
  ]
})
export class DepositModule {

}
