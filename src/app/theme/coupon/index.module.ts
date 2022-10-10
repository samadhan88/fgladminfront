import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { CouponComponent } from './coupon.component';
import { CreateComponent } from './create/index.component';
import { CreateModule } from './create/index.module';


const routes: Routes = [
  {
    path: '',
    component: CouponComponent
    ,
  },
  {
    path: 'create',
    component: CreateComponent,
  },
];

@NgModule({
  imports: [
    CommonModule, RouterModule.forChild(routes),
    FormsModule, ReactiveFormsModule, InfiniteScrollModule,CreateModule
  ], exports: [
    RouterModule
  ], declarations: [
    CouponComponent
  ]
})
export class CouponModule {
}
