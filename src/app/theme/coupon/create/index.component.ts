import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { SettingService } from '../../../_api/index';
import {Location} from '@angular/common';
declare var $;
@Component({
  selector: 'app-create',
  templateUrl: './index.component.html',
  providers: [SettingService]
})
export class CreateComponent implements OnInit, AfterViewInit {
  public frm: FormGroup;
  public form: FormGroup;
  
  constructor(
    private formBuilder: FormBuilder,
    private service: SettingService,
    private router: Router,
    private route: ActivatedRoute,
    private _location: Location
    // tslint:disable-next-line:variable-name
  ) {
    this.createForm();
  }

  ngOnInit() {
    
  }

  ngAfterViewInit() {
  }

  createForm() {
   
    this.form = this.formBuilder.group({
      name: ['', [Validators.required]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      remark: ['', [Validators.required]],

    })
  }

  submitForm() {
    console.log('Inside submitForm of create-account component value of this.form' +JSON.stringify(this.form.value));
    const data = this.getFormData();
    console.log('Inside submitForm of create-account component value of this.form' +JSON.stringify(data));
    if (true) {
      // this.frm.reset();
      this.service.createCoupon(data).subscribe((res) => this.onSuccess(res));
    }
   // $('.clear-settlement').modal('show');
     // $('body').removeClass('modal-open');
  }
  onSuccess(res) {
    console.log('Inside onSuccess create-account component value of res is:' + JSON.stringify(res));
    if (res.status === 1) {
      this.form.reset();
      this._location.back();
    }
  }

  getFormData() {
    const data = this.form.value;
      
    const data1=({
      //payment_mode: data.orders,
      systemId: data.name,
      couponName:data.username,
      couponValue:data.password,
      allowedCoupon:data.remark
    });
    return data1;
  }
  onCancel() {
    this._location.back();
  }
  


}
