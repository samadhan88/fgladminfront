import { Component, OnInit,Injector } from '@angular/core';
import { ActionService, DashboardService } from '../../_api';
import { NgxSpinnerService } from 'ngx-spinner';
import {Router} from '@angular/router';
import {  HttpService } from '../../_services/index';
import { ExcelService } from '../../common/excel.service';
import { BaseComponent } from '../../common/commonComponent';
import * as moment from 'moment';
import { Validators } from '@angular/forms';
import swal from 'sweetalert2';

interface listData {
  id: object;
  uid: object;
  name: string;
  description: string;
  amount: string;
  AccountName: string;
  AccNo: string;
  Ifsc: string;
  pl: string;
  available: string;
  balance: string;
  reqMethod: string;
  bankName: string;
  brnName: string;
  sendName: string;
  utrNo: string;
  remark: string;
  date:string;
}

// tslint:disable-next-line:class-name
class listDataObj implements listData {
  id: object;
  uid: object;
  name: string;
  description: string;
  amount: string;
  AccountName: string;
  AccNo: string;
  Ifsc: string;
  pl: string;
  available: string;
  balance: string;
  reqMethod: string;
  bankName: string;
  brnName: string;
  sendName: string;
  utrNo: string;
  remark: string;
  date:string;
}


@Component({
  selector: 'app-notify-wdr',
  templateUrl: './notify-wdr.component.html',
  styleUrls: ['./notify-wdr.component.css'],
  providers: [DashboardService, ActionService]
})
export class NotifyWdrComponent extends BaseComponent implements OnInit {
  dataList: any = [];
  public userId:string='';
  public reqId:string='';
  public filter: any = {};
  fType: string;
  systemId: string;
  public pageNo: number = 1;
  changeType: boolean = false;

  constructor(inj: Injector,private service: DashboardService,private excelSheet: ExcelService,private http: HttpService,public router: Router,public spinner: NgxSpinnerService,) { 
    super(inj);
    this.createForm();
    const sys = this.http.themeDefaultSetting(this.http.operatorId);
    this.systemId=sys.operatorId;
  }

  ngOnInit() {
    this.getNotification();
  }

  async getNotification() {
    /*const Data={
      type:"",
    nType:"withdraw",
    start_date:"",
    end_date:"",
    isFirst:"1"
  }*/
  const Data=this.frm.value; Data.nType = "withdraw";
  Data.isFirst = "1";Data.systemId = this.systemId;
    this.spinner.show();
    await this.service.Notifydep(Data).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessNotifyList(data);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }
  
  onSuccessNotifyList(res){
    if (res.status !== undefined) {
      if (res.status === 1) {
        const items = res.data;
        const data: listData[] = [];
           //this.aList=res.data;
           for (const item of items) {
            const cData: listData = new listDataObj();
            cData.id = item.id;
            cData.uid = item.user_id;
            cData.name = item.username;
            cData.description = item.description;
            cData.amount = item.amount;
            cData.AccountName = item.account_name;
            cData.AccNo = item.account_number;                                 
            cData.Ifsc = item.ifsc_code;
            cData.pl = item.pl_balance;
            cData.available = item.available;
            cData.balance = item.balance;
            cData.reqMethod = item.request_type;
            cData.bankName = item.bank_name;
            cData.brnName = item.branch_name;
            cData.sendName = item.sender_name;
            cData.utrNo = item.utr_number;
            cData.remark = item.remark;
            cData.date = item.created_on;            
            
  
            data.push(cData);
        }
        this.dataList=data;
        this.spinner.hide();
        //this.dataList=res.data;
       console.log('Inside onSuccessNotifyList of home component value res is:' + JSON.stringify(this.dataList));
      }
    }
  }

  getUserId(uid,rId){
    this.userId=uid;
    this.reqId=rId;
    swal.fire({
      title: 'Are you sure to want Accept? ',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirm'
    }).then((result) => {
      if (result.value) {
       // this.service.allUserLogout().subscribe((res) => this.onSuccessUserLogout(res));
       this.doAccpet(1,rId);
      }
    });

    console.log('Inside getUserId of notifydep component value of this.userId:'+ uid + ' this.reqId:' + rId);
  }

  async doAccpet(status,id){
    console.log('Inside doAccpet of notifydep component value of status:'+ status +' id:'+id);
    const Data={
      id:this.reqId,
    notification_status:status,
    is_accepted: 1
  }
    this.spinner.show();
    await this.service.NotifyAccept(Data).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessdoAccpet(data);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }

  getUId(uid,rId){
    this.userId=uid;
    this.reqId=rId;
  }
  async doReject(status,id,remark){
    console.log('Inside doReject of notifydep component value of status:'+ status +' id:'+id + ' remark:'+remark);
    const Data={
      id:this.reqId,
    notification_status:status,
    remark:remark
  }
    this.spinner.show();
    await this.service.NotifyAccept(Data).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessdoReject(data);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }

  onSuccessdoReject(res){
    if (res.status !== undefined) {
      if (res.status === 1) {
    console.log('Inside onSuccessdoAccpet of notifydep component value of res:' + JSON.stringify(res));
   this.spinner.hide();
   location.reload();
      }
    }
  }

  onSuccessdoAccpet(res){
    if (res.status !== undefined) {
      if (res.status === 1) {
  console.log('Inside onSuccessdoAccpet of notifydep component value of res:' + JSON.stringify(res));
   this.spinner.hide();
   this.router.navigate(['/users/action/withdrawal/'+ this.userId+'/'+ this.reqId]);
      }
    }
  }

  get frmType() { return this.frm.get('type'); }
  get frmStart() { return this.frm.get('start'); }
  get frmEnd() { return this.frm.get('end'); }

  filters(search: string) {
    this.fType = search;
    this.filter.isFirst = 0;
    switch (search) {
      case 'today':
        this.filter.start_date = moment().format('YYYY-MM-DD');
        this.filter.end_date = moment().format('YYYY-MM-DD');
        this.setInputDate(this.filter.start_date, this.filter.end_date);
        break;
      case 'yesterday':
        this.filter.end_date = moment().format('YYYY-MM-DD');
        this.filter.start_date = moment().subtract(1, 'd').format('YYYY-MM-DD');
        this.setInputDate(this.filter.start_date, this.filter.end_date);
        break;
      case 'week':
        this.filter.end_date = moment().format('YYYY-MM-DD');
        this.filter.start_date = moment().subtract(7, 'd').format('YYYY-MM-DD');
        this.setInputDate(this.filter.start_date, this.filter.end_date);
        break;
      case 'month':
        this.filter.end_date = moment().format('YYYY-MM-DD');
        this.filter.start_date = moment().subtract(30, 'd').format('YYYY-MM-DD');
        this.setInputDate(this.filter.start_date, this.filter.end_date);
        break;
      case '3_month':
        this.filter.end_date = moment().format('YYYY-MM-DD');
        this.filter.start_date = moment().subtract(90, 'd').format('YYYY-MM-DD');
        this.setInputDate(this.filter.start_date, this.filter.end_date);
        break;
    }
    // this.filterChanged.emit(this.filter);
  }

  setInputDate(sDate: Date, eDate: Date) {
    const data = { 'start': sDate, 'end': eDate }
    console.log('Inside setInputDate value of data is:' + JSON.stringify(data));
    this.frm.patchValue(data);
    this.submitForm(this.fType);
  }
  createForm() {
    this.frm = this.formBuilder.group({
     // type: ['', Validators.required],
      start: ['', Validators.required],
      end: ['', Validators.required],
    });
  }
  submitForm(fType = null) {
    this.fType = fType;
    this.pageNo = 1;

    if (fType != null) {
      this.spinner.show();
      this.changeType = true;
      const data = this.frm.value; data.nType = "withdraw";
      data.isFirst = "1";
      this.service.Notifydep(data).subscribe((res) => this.onSuccessNotifyList(res));
    } else {
      if (this.frm.valid) {
        this.spinner.show();
        this.changeType = true;
        const data = this.frm.value; data.nType = "withdraw";
         data.isFirst = "1";
        this.service.Notifydep(data).subscribe((res) => this.onSuccessNotifyList(res));
      }
    }
  }


}
