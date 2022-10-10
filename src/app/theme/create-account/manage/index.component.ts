import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { SettingService } from '../../../_api/index';
import swal from 'sweetalert2';
import { ScriptLoaderService } from '../../../_services';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';

declare var $;
interface Setting {
  id: string;
  paymentId: string;
  name: string;
  AccountName: string;
  Dstatus: {
    val: string;
    text: string;
    class1: string;
    class2: string;
  };

  Wstatus: {
    val: string;
    text: string;
    class1: string;
    class2: string;
  };
  AccountNum: string;
  bankName: string;
  branchName: string;
  IfscCode: string;
  image:string;
  isBlock: {
    val: string;
    text: string;
    class1: string;
    class2: string;
};
  //value_array: any;
}

class SettingObj implements Setting {
  id: string;
  paymentId: string;
  name: string;
  AccountName: string;
  Dstatus: {
    val: string;
    text: string;
    class1: string;
    class2: string;
  };

  Wstatus: {
    val: string;
    text: string;
    class1: string;
    class2: string;
  };
  AccountNum: string;
  bankName: string;
  branchName: string;
  IfscCode: string;
  image:string;
  isBlock: {
    val: string;
    text: string;
    class1: string;
    class2: string;
};
  //value_array: any;
}

@Component({
  selector: 'app-manage',
  templateUrl: './index.component.html',
  providers: [SettingService]
})
export class ManageComponent implements OnInit, AfterViewInit, OnDestroy {
  frm: FormGroup;
  frmSetting: FormGroup;
  public form: FormGroup;
  page = { start: 1, end: 5 };
  public bankSta: any=[];
  aList: Setting[] = [];
  cItem: Setting;
  keyName: string;
  isEmpty = false;
  isLoading = false;
  dataTableId = 'DataTables_setting';
  public payId: string = '';
  public AccNo: string = '';
  isActivefield=false;
  isActivefile=false;
  isActiveAcc=true;
  isActiveform=false;
  isActivemob=true;
  selectedFile = null;
  imageSrc:any;
  title = 'Bank Account create';
  createUrl = '/create-account/create';
  breadcrumb: any = [{ title: 'Setting', url: '/' }, { title: 'Manage', url: '/' }];

  constructor(
    private formBuilder: FormBuilder,
    private service: SettingService,
    private spinner: NgxSpinnerService) { }

  ngOnInit() {
    this.spinner.show();
    this.createForm();
    this.applyFilters();
  }

  ngAfterViewInit() {
  }

  ngOnDestroy() {
    window.localStorage.removeItem(this.dataTableId);
  }

  applyFilters() {
    this.service.pamentModeDetail().subscribe((res) => this.onSuccess(res));
  }

  updateBankdetail() {
    console.log('Inside updateBankdetail of manage component value of this.payId:' + this.payId);
    const data = this.form.value;
    console.log('Inside updateBankdetail of manage component value of data' + JSON.stringify(data));
    const data1={
        account_name: data.Acname,
        account_number: data.AcNumber,
        bank_name: data.Bname,
        branch_name: data.Brname,
        id: this.bankSta.id,
        ifsc_code: data.IFSC,
        payment_gateway_id: this.bankSta.paymentId
    }
    if(this.payId=='10' && this.selectedFile!= null){
      const payload = new FormData();
      payload.append('id', this.bankSta.id);
      payload.append('input_img', this.selectedFile, this.selectedFile.name);
      console.log('this.selectedFile:' + this.selectedFile +'this.selectedFile.name:' + this.selectedFile.name);
      this.service.updateQRImage(payload).subscribe((res) => this.onSuccessBank(res));
     }
     else{
      console.log('Inside updateBankdetail of manage component value of data1' + JSON.stringify(data1));
      this.service.updateBankdetail(data1).subscribe((res) => this.onSuccessBank(res));
     }
    
  }
  uploadFile(event) {
    this.selectedFile = event.target.files[0];
    console.log(this.selectedFile);

  }

  viewImage(url){
    console.log('Inside viewImage method url:' + url);
    this.imageSrc = 'https://adminapi.fancyfair247.com/'+url;
          console.log('Inside viewImage method after');
  }

  /*getFormData() {
    const data = this.form.value;
      if(this.payId=='4'){
        this.AccNo=data.AcNumber;
      }
      else{
        this.AccNo=data.UPIID;
      }
    const data1=({
      //payment_mode: data.orders,
      uid:'', 
      account_name: data.Acname,
      payment_gateway_id:this.payId,
      ifsc_code:data.IFSC,
      account_number:this.AccNo,
      systemId:'',
      bank_name:data.Bname,
      branch_name:data.Brname,
      payu_url:'',
      payu_status:''
    });
    return data1;
  }*/

  getBankdetail(type){
    console.log('value of type is:' + JSON.stringify(type));
    this.bankSta=type;
    console.log('value of this.bankSta is:' + JSON.stringify(this.bankSta));
    this.payId=type.paymentId;
      if(this.payId == '4'){
        //$('#exampleModal1').modal('show');
        //$('body').removeClass('modal-open');
       this.isActivefield=true;
       this.isActiveAcc=true;
       this.isActiveform=false;
       this.isActivemob=true;
       this.isActivefile=false;
      }
      else if(this.payId == '9'){
        this.isActivefield=false;
        this.isActiveform=true;
        this.isActiveAcc=true;
        this.isActivemob=true;
        this.isActivefile=false;
        //$('#exampleModal2').modal('show');
        //$('body').removeClass('modal-open');
      }
      else if(this.payId == '10'){
        this.isActivefield=false;
        this.isActiveform=false;
        this.isActiveAcc=false;
        this.isActivemob=false;
        this.isActivefile=true;
        //$('#exampleModal2').modal('show');
        //$('body').removeClass('modal-open');
      }
      else{
        this.isActivefield=false;
        this.isActiveform=false;
        this.isActiveAcc=true;
        this.isActivemob=true;
        this.isActivefile=false;
        //$('#exampleModal').modal('show');
        //$('body').removeClass('modal-open');
      }
      this.form.controls["orders"].setValue(type.name);
      this.form.controls["Acname"].setValue(type.AccountName);
//      this.form.controls["UPIID"].setValue(type.AccountNum);
      this.form.controls["AcNumber"].setValue(type.AccountNum);
      this.form.controls["IFSC"].setValue(type.IfscCode);
      this.form.controls["Bname"].setValue(type.bankName);
      this.form.controls["Brname"].setValue(type.branchName);

    
  }
  onSuccessBank(res) {
    if (res.status !== undefined) {
      if (res.status === 1) {
     location.reload();
      }
    }
  }

  onSuccess(res) {
    if (res.status !== undefined && res.status === 1) {
      if (res.data !== undefined && res.data !== undefined) {
        $('#DataTables_setting').dataTable().fnDestroy();
        const items = res.data;
        const data: Setting[] = [];
        if (items.length > 0) {
          this.aList = [];
          for (const item of items) {
            const cData: Setting = new SettingObj();

            cData.id = item.id;
            cData.paymentId = item.payment_gateway_id;
            cData.name = item.name;
            cData.AccountName = item.account_name;
            cData.AccountNum = item.account_number;
            cData.bankName = item.bank_name;
            cData.branchName = item.branch_name;
            cData.IfscCode = item.ifsc_code;
            cData.image= item.image;
            cData.isBlock = {
              val: item.status,
              text: item.status === 1 ? 'User Unblock' : 'User Block',
              class1: item.status === 1 ? 'success' : 'danger',
              class2: item.status === 1 ? 'mdi-check' : 'mdi-close'
          };
            //cData.value_array = item.value_array bankName paymentId
            cData.Dstatus = {
              val: item.deposite_status,
              text: item.deposite_status === 1 ? 'Active' : 'Inactive',
              class1: item.deposite_status === 1 ? 'success' : 'danger',
              class2: item.status === 1 ? 'fa-check' : 'fa-times'
            };

            cData.Wstatus = {
              val: item.withdraw_status,
              text: item.withdraw_status === 1 ? 'Active' : 'Inactive',
              class1: item.withdraw_status === 1 ? 'success' : 'danger',
              class2: item.withdraw_status === 1 ? 'fa-check' : 'fa-times'
            };

            data.push(cData);
          }
        } else {
          this.isEmpty = true;
        }
        console.log('Inside onSuccessPament of create component this.orders:' + JSON.stringify(res));
        this.aList = data;
        this.page.end = this.page.end + items.length - 1;
        // this.loadJs.load('script' , 'assets/js/datatables.init.js');
        this.loadScript();
      }
    }
    this.spinner.hide();
  }

  doStatusUpdate(item) {
    swal.fire({
        title: 'Are you sure to change this status ?',
        // text: 'Are you sure to logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'green',
        cancelButtonColor: 'red',
        confirmButtonText: 'Confirmm'
    }).then((result) => {
        if (result.value) {
          console.log('Inside doStatusUpdate of create component:' + JSON.stringify(item));
          const data = { id: item.id, status: (item.isBlock.val == 1 ? 0 : 1),type: "" };
          this.service.changeBankStatus(data).subscribe((res) => this.onChangeStatusSuccess(res));
        }
    });
}

updateDepositStatus(item) {
  swal.fire({
      title: 'Are you sure to change this status ?',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirmm'
  }).then((result) => {
      if (result.value) {
        console.log('Inside doStatusUpdate of create component:' + JSON.stringify(item));
        const data = { id: item.id, status: (item.Dstatus.val == 1 ? 0 : 1), type: "deposit" };
        this.service.changeBankStatus(data).subscribe((res) => this.onChangeStatusSuccess(res));
      }
  });
}

updateWithdrawStatus(item) {
  swal.fire({
      title: 'Are you sure to change this status ?',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirmm'
  }).then((result) => {
      if (result.value) {
        console.log('Inside doStatusUpdate of create component:' + JSON.stringify(item));
        const data = { id: item.id, status: (item.Wstatus.val == 1 ? 0 : 1), type: "withdrawal" };
        this.service.changeBankStatus(data).subscribe((res) => this.onChangeStatusSuccess(res));
      }
  });
}

onSuccessStatusUpdate(res) {
  if (res.status === 1) {
      // this.aList = []; // this.pageNo = 1;
      console.log('Inside onSuccessStatusUpdate of create component this.orders:' + JSON.stringify(res));
      this.applyFilters();
  }
}

  deleteBankdetail(item) {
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
        // tslint:disable-next-line:triple-equals
        const data = { id: item, status:2 };
        this.service.deleteStatus(data).subscribe((res) => this.onChangeStatusSuccess(res));
      }
    });
  }

  onChangeStatusSuccess(res) {
    if (res.status === 1) {
      this.applyFilters();
    }
  }

  updateSetting(item) {
    this.keyName = item.key;

    if (item.form_type == 0) {
      this.frm.reset();
      $('.clear-settlement').modal('show');
      $('body').removeClass('modal-open');
      this.frm.patchValue({
        value: item.value,
        key_name: item.key,
        id: item.id,
        form_type: item.form_type
      });
    }

    if (item.form_type == 1) {
      this.frmSetting.reset();
      $('.modal-msetting').modal('show');
      $('body').removeClass('modal-open');
      this.frmSetting.patchValue({
        key_name: item.key,
        id: item.id,
        form_type: item.form_type
      })
      this.frmSetting.patchValue(item.value_array);
    }


  }

  createForm() {
    this.frm = this.formBuilder.group({
      value: ['', Validators.required],
      key_name: [''],
      id: ['', Validators.required],
      form_type: ['']
    });

    this.frmSetting = this.formBuilder.group({
      id: ['', Validators.required],
      form_type: [''],
      key_name: [''],
      Max_stack: ['', Validators.required],
      Min_stack: ['', Validators.required],
      Max_profit_limit: [''],
      Event_Max_profit_all_limit: [''],
      Max_odd_limit: [''],
      Max_profit_all_limit:[''],
      Bet_delay: ['', Validators.required]
    });
    this.form = this.formBuilder.group({
      orders: [''],
      Acname: ['', [Validators.required]],
      //UPIID: ['', [Validators.required]],
      AcNumber: ['', [Validators.required]],
      IFSC: ['', [Validators.required]],
      Bname: ['', [Validators.required]],
      Brname: ['', [Validators.required]],
      file: [null],
    })

  }


  get frmValue() { return this.frm.get('value'); }

  get maxStack() { return this.frmSetting.get('Max_stack'); }
  get minStack() { return this.frmSetting.get('Min_stack'); }
  get maxProfitLmt() { return this.frmSetting.get('Max_profit_limit'); }
  get maxProfitAllLmt() { return this.frmSetting.get('Max_profit_all_limit'); }
  get eventMaxProfitAllLimit() { return this.frmSetting.get('Event_Max_profit_all_limit'); }
  get maxOddLmt() { return this.frmSetting.get('Max_odd_limit'); }
  get betDelay() { return this.frmSetting.get('Bet_delay'); }

  submitForm() {
    if(this.frm.value.form_type == 0){
    if (this.frm.valid) {
      const data = this.frm.value;
      this.service.update(data).subscribe((res) => this.onSubmit(res));
    }}
    if(this.frmSetting.value.form_type == 1){
      const data = this.frmSetting.value;
      this.service.update(data).subscribe((res) => this.onSubmitSetting(res));
    }
  }
  
  onSubmit(res) {
    if (res.status === 1) {
      document.getElementById('close-settlement').click();
      this.applyFilters();
    }
  }

  onSubmitSetting(res) {
    if (res.status === 1) {
      $('.modal-msetting').modal('hide');
      this.frmSetting.reset();
      this.applyFilters();
    }
  }

  loadScript() {
    // tslint:disable-next-line:only-arrow-functions
    $(document).ready(function () {
      $('#DataTables_setting').DataTable({
        "scrollX": true,
        "destroy": true,
        "retrieve": true,
        "stateSave": true,
        "language": {
          "paginate": {
            "previous": "<i class='mdi mdi-chevron-left'>",
            "next": "<i class='mdi mdi-chevron-right'>"
          }
        },
        "drawCallback": function drawCallback() {
          $('.dataTables_paginate > .pagination').addClass('pagination-rounded');
        }
      }); // Complex headers with column visibility Datatable
    });

  }

}
