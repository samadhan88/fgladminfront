import {Component, OnInit, AfterViewInit, OnDestroy, ChangeDetectorRef} from '@angular/core';
import { ActionService } from '../../../../_api/index';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Location} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css'],
  providers: [ActionService]
})
export class DepositComponent implements OnInit, AfterViewInit, OnDestroy {

  title = 'Users - Deposit';
  breadcrumb: any = [{title: 'Users', url: '/' }, {title: 'Deposit', url: '/' }];

  uid: string;
  reqId: string;
  amount:string;
  frm: FormGroup;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
  userError: string;
  parentUser: string;                                                                                                                                                                                                                                                                                                                                                                                         
  thisUser: string;
  pBalance: number;
  cBalance: number;
  tmpbalance: number;
  tmpbalance2: number;
  refreshed = false;

  constructor(
      private service: ActionService,
      private formBuilder: FormBuilder,
      private router: Router,
      private route: ActivatedRoute,
      // tslint:disable-next-line:variable-name
      private _location: Location,
      private cdref: ChangeDetectorRef
      ) {
            this.uid = this.route.snapshot.params.uid;
            this.amount = this.route.snapshot.params.amount;
            this.reqId= this.route.snapshot.params.rid;
  }

  ngOnInit() {
    
    this.createForm();
   this.checkUserData();
   this.cdref.detectChanges();
   
  }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   

  ngAfterViewInit() {
  }

  ngOnDestroy() {
  }

  createForm() {
    
    this.frm = this.formBuilder.group({
      uid: [this.uid],
      balance: ['', Validators.required],
      remark: [''],
      withdraw_req_id:[this.reqId]
    });

    this.frm.controls["balance"].setValue(this.amount); 
    console.log("inside createForm of deposit component value of this.amount:" + this.amount);
  }

  submitForm() {
    const data = this.getFormData();
    console.log("inside submitForm of deposit component value of this.amount:" + JSON.stringify(data));
    if (this.frm.valid) {
      this.frm.reset();
      this.frm.patchValue({uid: this.uid,withdraw_req_id:this.reqId });
      this.service.depositBalance(data).subscribe((res) => this.onSuccess(res));
    }
  }

  onSuccess(res) {
    if (res.status === 1) {
      this.frm.reset();
      this._location.back();
    }
  }

  checkUserData() {
    this.service.checkUserDataBoth(this.uid).subscribe((res) => {
      this.intCheckUser(res);
    });
    console.log("inside checkUserData of deposit component");
  }

  intCheckUser(res) {
    this.cdref.detectChanges();
    if (res.status === 1) {
      this.userError = '';
      // tslint:disable-next-line:triple-equals
      if ( res.data.pData != undefined ) {
        this.pBalance = this.tmpbalance = res.data.pData.balance;
        this.parentUser = res.data.pData.username;
      }
      // tslint:disable-next-line:triple-equals
      if ( res.data.cData != undefined ) {
        this.cBalance = this.tmpbalance2 = res.data.cData.balance;
        this.thisUser = res.data.cData.username;
        this.title = 'Deposit to ' + this.thisUser;
      }
    }
    if (res.status === 0) {
      // tslint:disable-next-line:triple-equals
      if (res.success != undefined) {
        this.userError = res.success.message;
      }
    }
    console.log("inside intCheckUser of deposit component");
    
  }

  checkBalance(balance: any) {
    this.pBalance = Number(this.tmpbalance) - Number(balance.value);
    this.cBalance = Number(this.tmpbalance2) + Number(balance.value);
  }

  onCancel() {
    this._location.back();
  }

  getFormData() {
    const data = this.frm.value;
    return data;
  }

  get frmBalance() { return this.frm.get('balance'); }
  get frmRemark() { return this.frm.get('remark'); }


}

