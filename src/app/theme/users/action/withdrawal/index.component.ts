import {Component, OnInit, AfterViewInit, OnDestroy} from '@angular/core';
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
export class WithdrawalComponent implements OnInit, AfterViewInit, OnDestroy {

  title = 'Users - Withdrawal';
  breadcrumb: any = [{title: 'Users', url: '/' }, {title: 'Withdrawal', url: '/' }];

  uid: string;
  reqId: string;
  frm: FormGroup;
  userError: string;
  parentUser: string;
  thisUser: string;
  pBalance: number;
  cBalance: number;
  tmpbalance: number;
  tmpbalance2: number;

  constructor(
      private service: ActionService,
      private formBuilder: FormBuilder,
      private router: Router,
      private route: ActivatedRoute,
      // tslint:disable-next-line:variable-name
      private _location: Location
      ) {
            this.uid = this.route.snapshot.params.uid;
            this.reqId=this.route.snapshot.params.rid;
  }

  ngOnInit() {
    this.createForm();
    this.checkUserData();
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
  }

  submitForm() {
    const data = this.getFormData();
    console.log('Inside submitform for withdraw component value of data is:' + JSON.stringify(data));
    if (this.frm.valid) {
      this.frm.reset();
      this.frm.patchValue({uid: this.uid,withdraw_req_id:this.reqId });
      this.service.withdrawalBalance(data).subscribe((res) => this.onSuccess(res));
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
  }

  intCheckUser(res) {
    if (res.status === 1) {
      this.userError = '';
      // tslint:disable-next-line:triple-equals
      if ( res.data.pData != undefined ) {
        this.pBalance = this.tmpbalance = (res.data.pData.balance).toFixed(2);
        this.parentUser = res.data.pData.username;
      }
      // tslint:disable-next-line:triple-equals
      if ( res.data.cData != undefined ) {
        this.cBalance = this.tmpbalance2 = res.data.cData.balance;
        this.thisUser = res.data.cData.username;
        this.title = 'Withdrawal from ' + this.thisUser;
      }
    }
    if (res.status === 0) {
      // tslint:disable-next-line:triple-equals
      if (res.success != undefined) {
        this.userError = res.success.message;
      }
    }
  }

  checkBalance(balance: any) {
    this.pBalance = Number(this.tmpbalance) + Number(balance.value);
    this.cBalance = Number(this.tmpbalance2) - Number(balance.value);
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

