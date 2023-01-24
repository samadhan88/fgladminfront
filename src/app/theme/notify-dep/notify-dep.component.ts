import { Component, OnInit,AfterViewInit,ElementRef,ViewChild, OnDestroy, ChangeDetectorRef,Injector } from '@angular/core';
import { ActionService, DashboardService } from '../../_api';
import {  HttpService } from '../../_services/index';
import { NgxSpinnerService } from 'ngx-spinner';
import {Router} from '@angular/router';
import { ExcelService } from '../../common/excel.service';
import { BaseComponent } from '../../common/commonComponent';
import * as moment from 'moment';
import { Validators } from '@angular/forms';
import swal from 'sweetalert2';

interface listData {
  uid: object;
  id: object;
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
  isUtr:Number;
  utrNo: string;
  walletNum: string;
  imageName:string;
  remark: string;
  date:string;
}

// tslint:disable-next-line:class-name
class listDataObj implements listData {
  uid: object;
  id: object;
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
  isUtr:Number;
  utrNo: string;
  walletNum: string;
  imageName:string;
  remark: string;
  date:string;
}


@Component({
  selector: 'app-notify-dep',
  templateUrl: './notify-dep.component.html',
  styleUrls: ['./notify-dep.component.css'],
  providers: [DashboardService, ActionService]
})
export class NotifyDepComponent extends BaseComponent implements OnInit {
  @ViewChild('indicaters', {static: false}) indicaters: ElementRef;
  dataList: any = [];
  public userId:string='';
  public reqId:string='';
  public amount:number;
  public filter: any = {};
  fType: string;
  systemId: string;
  public pageNo: number = 1;
  changeType: boolean = false;
  imageSrc:any;  
   imageAlt:any;


  constructor( inj: Injector,private service: DashboardService,public router: Router,private http: HttpService,private excelSheet: ExcelService,public spinner: NgxSpinnerService,private cdref: ChangeDetectorRef) {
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
    nType:"deposit",
    start_date:"",
    end_date:"",
    isFirst:"1"
  }*/
  const Data=this.frm.value; Data.nType = "deposit";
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
        console.log('Inside onSuccessNotifyList of home component value items is:' + JSON.stringify(items));
        const data: listData[] = [];
           //this.aList=res.data;
           for (const item of items) {
            const cData: listData = new listDataObj();
            cData.uid = item.user_id;
            cData.id = item.id;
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
            cData.isUtr = item.is_utr;
            cData.utrNo = item.utr_number;
            cData.walletNum = item.wallet_number;
            cData.imageName=item.image_name;
            cData.remark = item.remark;
            cData.date = item.created_on;            
            
  
            data.push(cData);
        }
        this.dataList=data;
   console.log('Inside onSuccessNotifyList of home component value dataList is:' + JSON.stringify(this.dataList));
  // console.log('Inside onSuccessNotifyList of home component value dataList.uid is:' + JSON.stringify(this.dataList[0].uid));
   this.spinner.hide();
      }
    }
  }

  viewImage(url){
    console.log('Inside viewImage method url:' + url);
    this.imageSrc = 'https://matflybucket.s3.ap-southeast-1.amazonaws.com/production/fgl/client/public/uploads/'+url +'';
    //this.imageSrc = 'https://api.fancyfair247.com/uploads/UTR_1653737893.png';  
   /*this.imageAlt = 'iPhone'
    this.indicaters.nativeElement.innerHTML = '';
         let indicaterHTML = '';
                indicaterHTML += '<div style="text-align:center">';
         indicaterHTML += '<img [src]="https://api.fancyfair247.com/uploads/UTR_1645023213.png" width="150" height ="100">';
         indicaterHTML += '</div>';
          this.indicaters.nativeElement.innerHTML = indicaterHTML;
          console.log(this.indicaters);*/
          console.log('Inside viewImage method after');
  }

   getUserId(uid,rId,amoun){
    this.userId=uid;
    this.reqId=rId;
    this.amount=amoun;
    console.log('Inside getUserId of notifydep component value of this.userId:'+ uid + ' this.reqId:' + rId +' this.amount:' + this.amount);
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

  getUId(uid,rId,amoun){
    this.userId=uid;
    this.reqId=rId;
    this.amount=amoun;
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
        // this.toaster.error('Error in Get DataList Api                                                                                                                                                                                                                                                                                             !!', 'Something want wrong..!');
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
    //console.log('Inside onSuccessdoAccpet of notifydep component value of res:' + JSON.stringify(res));
   this.spinner.hide();
   console.log('Inside onSuccessdoAccpet of notifydep component value of this.amount:' + this.amount);
   this.router.navigate(['/users/action/deposit/'+ this.userId +'/' + this.amount +'/' + this.reqId]);
   //console.log('Inside onSuccessdoAccpet of notifydep component After routerLink:');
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
      const data = this.frm.value; data.nType = "deposit";
      data.isFirst = "1";
      this.service.Notifydep(data).subscribe((res) => this.onSuccessNotifyList(res));
    } else {
      if (this.frm.valid) {
        this.spinner.show();
        this.changeType = true;
        const data = this.frm.value; data.nType = "deposit";
         data.isFirst = "1";
        this.service.Notifydep(data).subscribe((res) => this.onSuccessNotifyList(res));
      }
    }
  }

}
