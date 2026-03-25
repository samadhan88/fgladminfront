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
  public orders:any;
  public files: any[];
  public payId: string = '';
  public AccNo: string = '';
  isActivefield=false;
  isActiveform=false;
  isActivemob=true;
  isActiveFile=false;
  isActiveName=true;
  selectedFile = null;
  public passwordType: string = 'password';
  title = 'Bank Account Create';
  breadcrumb: any = [{title: 'Setting', url: '/' }, {title: 'Create', url: '/' }];

  constructor(
    private formBuilder: FormBuilder,
    private service: SettingService,
    private router: Router,
    private route: ActivatedRoute,
    // tslint:disable-next-line:variable-name
    private _location: Location
  ) {
    this.createForm();
    this.getPaymentModeList();
  }

  ngOnInit() {
  }

  createForm() {
    /*this.frm = this.formBuilder.group({
      orders: [''],
      Acname: ['',],
      UPIID: ['', ],
      //AcNumber: ['',],
      //IFSC: ['', ],
      //Bname: ['',],
      //Brname: ['',],
    });*/
    this.form = this.formBuilder.group({
      orders: [''],
      Acname: ['', [Validators.required]],
      UPIID: ['', [Validators.required]],
      AcNumber: ['', [Validators.required]],
      IFSC: ['', [Validators.required]],
      Bname: ['', [Validators.required]],
      Brname: ['', [Validators.required]],
      file: [null],
      //platform: ['web'],
      //systemId: ['', [Validators.required]],
      //recaptcha: ['']
    })
  }


  submitForm() {
    const data:any = this.getFormData();
    console.log('Inside submitForm value of data:' + JSON.stringify(data));
    const payload = new FormData();
    for(let key in data){
      payload.append(key, JSON.stringify(data[key]))
    }
    
    if(this.payId==='10' && this.selectedFile!= null){
      payload.append('input_img', this.selectedFile, this.selectedFile.name);
      console.log('this.selectedFile:' + this.selectedFile +'this.selectedFile.name:' + this.selectedFile.name);
     }
     console.log(payload);
    if (true) {
      // this.frm.reset();
      this.service.addBankAccount(payload).subscribe((res) => this.onSuccess(res));
    }
   // $('.clear-settlement').modal('show');
     // $('body').removeClass('modal-open');
  }
  uploadFile(event) {
    this.selectedFile = event.target.files[0];
    console.log(this.selectedFile);

  }

  selectEventBystatus(type){
    console.log('value of type is:' + type);
    this.payId=type;
      if(type == 4){
        //$('#exampleModal1').modal('show');
        //$('body').removeClass('modal-open');
        this.isActiveName=true;
        this.isActivefield=true;
       this.isActiveform=false;
       this.isActivemob=false;
       this.isActiveFile=false;
      }
      else if(type == 9){
        this.isActiveName=true;
        this.isActivefield=false;
        this.isActiveform=true;
        this.isActivemob=true;
        this.isActiveFile=false;
      }
      else if(type == 10){
        this.isActiveName=false;
        this.isActivefield=false;
        this.isActiveform=false;
        this.isActivemob=false;
        this.isActiveFile=true;
      }
      else{
        this.isActiveName=true;
        this.isActivefield=false;
        this.isActiveform=false;
        this.isActivemob=true;
        this.isActiveFile=false;
        //$('#exampleModal').modal('show');
        //$('body').removeClass('modal-open');
      }
    
  }

  onSuccess(res) {
    console.log('Inside onSuccess create-account component value of res is:' + JSON.stringify(res));
    if (res.status === 1) {
      this.form.reset();
      //this._location.back();
    }
  }

  getFormData() {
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
      account_name: String(data.Acname),
      payment_gateway_id:Number(this.payId),
      ifsc_code:String(data.IFSC),
      account_number:this.AccNo,
      systemId:'',
      bank_name:String(data.Bname),
      branch_name:String(data.Brname),
      payu_url:'',
      payu_status:''
    });
    return data1;
  }
  getPaymentModeList() {
    //this.orders=[{"id":1,"name":"Phone Pay","slug":"phonepay","status":"1"},{"id":2,"name":"Paytm","slug":"paytm","status":"1"},{"id":3,"name":"Gpay","slug":"gpay","status":"1"},{"id":4,"name":"IMPS","slug":"imps","status":"1"},{"id":5,"name":"Neteller","slug":"neteller","status":"1"},{"id":6,"name":"Bkash MFS","slug":"bkashmfs","status":"1"},{"id":7,"name":"Nagad MFS","slug":"nagadmfs","status":"1"},{"id":8,"name":"Rocket MFS","slug":"rocketmfs","status":"1"},{"id":9,"name":"Bank Transfer","slug":"banktransfer","status":"1"}];
    //console.log('Inside onSuccessPament of create component this.orders:' + JSON.stringify(this.orders));
    this.service.pamentMode().subscribe((res) => this.onSuccessPament(res));
  }
  onSuccessPament(res) {
    if (res.status === 1) {
      this.orders=res.data;
      console.log('Inside onSuccessPament of create component this.orders:' + JSON.stringify(this.orders));
    }
  }

  onCancel() {
    this._location.back();
  }

  ngAfterViewInit() {
  }

 // get frmKey() { return this.frm.get('key'); }
  //get frmValue() { return this.frm.get('value'); }

}
