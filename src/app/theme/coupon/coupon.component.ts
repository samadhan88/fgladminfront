import { Component, OnInit,Injector } from '@angular/core';
import { SettingService } from '../../_api/index';
import { BaseComponent } from '../../common/commonComponent';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

declare var $ , swal;
interface User {
  
  id: string;
  coupId: string;
  name: string;
  username: string;
  totalCou: string;
  usedCou: string;
}

class UserObj implements User {
  id: string;
  coupId: string;
  name: string;
  username: string;
  totalCou: string;
  usedCou: string;
}

@Component({
  selector: 'app-coupon',
  templateUrl: './coupon.component.html',
  styleUrls: ['./coupon.component.css'],
  providers: [SettingService]
})
export class CouponComponent extends BaseComponent implements OnInit {
  frm: FormGroup;
  createUrl = '/coupon/create';
  dataTableId = 'DataTables_sa';
  page = { start: 1, end: 5 };
  user: any;
  uname:string;
  aList: User[] = [];
  cItem: User;
  isEmpty = false;
  isLoading = false;

  title = 'Super Admin';

  constructor(inj: Injector,private service: SettingService, formBuilder: FormBuilder,) { 
    super(inj);
    this.createForm();
  }

  ngOnInit() {
    this.applyFilters();
  }
  
  ngOnDestroy() {
    window.localStorage.removeItem(this.dataTableId);
  }

  applyFilters() {
    const data={systemId :'1'};
    this.service.couponList(data).subscribe((res) => this.onSuccess(res));
  }

  onSuccess(res) {
 console.log('Inside onSuccess of coupon component value of res is:' + JSON.stringify(res));
    if (res.status !== undefined && res.status === 1) {
      if (res.data !== undefined && res.data !== undefined) {
        $('#DataTables_sa').dataTable().fnDestroy();
        const items = res.data;
        const data: User[] = [];

        if (items.length > 0) {

          this.aList = [];
          for (const item of items) {
            const cData: User = new UserObj();

            cData.id = item.systemId;
            cData.name = item.coupon_name;
            cData.username = item.coupon_value;
            cData.totalCou=item.total_coupons;
            cData.usedCou=item.total_used_coupons;
            cData.coupId=item.coupon_id;
            data.push(cData);
          }
        } else {
          this.isEmpty = true;
        }

        this.aList = data;
        this.page.end = this.page.end + items.length - 1;
        this.initDataTables('DataTables_sa');
      }
    }
   // this.spinner.hide();
  }
  createForm() {
    this.frm = this.formBuilder.group({
      name: ['', Validators.required],
      Cvalue: ['', Validators.required],
      aCoup: ['', Validators.required],
      sysId: [''],
      coupId: [''],
    });
  }

  updateSetting(item) {
    console.log('Inside updateSetting of coupon component value of item is:' + JSON.stringify(item));
    console.log('Inside updateSetting of coupon component value of item is:' + (item.name));
    this.frm.reset();
    $('.clear-settlement').modal('show');
    $('body').removeClass('modal-open');
 // this.uname=item.username;
  console.log('Inside updateSetting of coupon component value of this.uname is:' + (this.uname));
    //this.frm.controls["name"].setValue(this.uname);
    //this.frm.controls["Cvalue"].setValue(this.uname);
    //this.frm.controls["aCoup"].setValue(this.uname);

    /*this.frm.patchValue({
      name: item.name,
      Cvalue: item.username,
      aCoup:item.totalCou,
      sysId: item.id,
      coupId: item.id
    });*/
    this.frm.patchValue({
      name: item.name,
      Cvalue: item.username,
      aCoup:item.totalCou,
      sysId: item.id,
      coupId: item.coupId
    });
  }

  submitForm() {
    if (this.frm.valid) {
      const data = this.getFormData();
      console.log('Inside submitForm of coupon component value of data is:' + JSON.stringify(data));
      this.service.updateCouponval(data).subscribe((res) => this.onSubmit(res));
    }
  }
  onSubmit(res) {
    console.log(res)
    if (res.status === 1) {
      $('.clear-settlement').modal('hide');
      $('body').removeClass('modal-open');
      this.applyFilters();
    }
  }

  getFormData() {
    const data = this.frm.value;
    console.log('Inside submitForm of coupon component value of data is:' + JSON.stringify(data));
    const data1=({
      //payment_mode: data.orders,
      systemId: data.sysId,
      couponName:data.name,
      couponValue:data.Cvalue,
      allowedCoupon:data.aCoup,
      couponid: data.coupId
    });
    return data1;
  }

  doStatusDelete(uid) {
    swal.fire({
        title: 'Are you sure to delete ?',
        // text: 'Are you sure to logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'green',
        cancelButtonColor: 'red',
        confirmButtonText: 'Confirmm'
    }).then((result) => {
        if (result.value) {
               const data={couponid:uid}
            this.service.doDelete(data).subscribe((res) => this.onSuccessStatusUpdate(res));
        }
    });
}

onSuccessStatusUpdate(res) {
    if (res.status === 1) {
        location.reload();
    }
}

  //get frmValue() { return this.frm.get('maxstack'); }

}
