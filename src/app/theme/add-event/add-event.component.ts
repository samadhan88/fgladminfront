import { AfterViewInit, Component, OnDestroy, OnInit, Injector, SimpleChanges, OnChanges, DoCheck, AfterContentChecked, AfterViewChecked } from '@angular/core';
import { HistoryService,ActionService,CricketService, DashboardService } from '../../_api';
import { Validators } from '@angular/forms';
import { BaseComponent } from '../../common/commonComponent';
//import { ExcelService } from '../../common/excel.service';
import * as moment from 'moment'; // Momentjs
import { ToastrService } from 'src/app/_services';
declare var $;



@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css'],
  providers: [HistoryService,ActionService, DashboardService,CricketService]
})
export class AddEventComponent extends BaseComponent implements OnInit, AfterViewInit, OnDestroy {
breadcrumb: any = [{ title: 'addEvent', url: '/' }];
    mainMenuList: any;
        title = 'Add Event';
          dataTableId = 'DataTables_current_bet';
          uid = '';
 dataList: any = [];
  eventList: any = [];
  isActiveTabs: string;
  isEmpty = true;
  searchUserError = false;
  bannerUrl: string;
   listofItem: any = [];
  settingtitel: string;
  eData: any;
  eid: number;

  constructor(inj: Injector,
        private service: CricketService,
      ) {
          super(inj);
        // this.page = 1;
        this.isActiveTabs = 'all';
        this.uid = this.activatedRoute.snapshot.params.uid;
        // tslint:disable-next-line:triple-equals
        if (window.localStorage.getItem('title') != null && window.localStorage.getItem('title') != undefined) {
            this.title = 'Add Event for ' + window.localStorage.getItem('title');
        }
        
         }

  ngOnInit() {
     console.log('Inside add-event component');
  this.getMainMenuData();
  }
getMainMenuData() {

    this.mainMenuList =[
                        { title: 'Cricket',slug:'Cricket',url:'get-Event-Data-Cricket' },
                        {title: 'Football',slug:'Football',url:'get-Event-Data-Football'},
                        {title: 'Tennis',slug:'Tennis',url:'get-Event-Data-Tennis'},
                        {title: 'Vollyball',slug:'Vollyball',url:''},
                        {title: 'BASKETBALL',slug:'Basketball',url:''},
                        {title: 'DART',slug:'Dart',url:''},
                        {title: 'BOXING',slug:'Boxing',url:''}];
  }

    addLink(item2) {
      
       this.listofItem={'eventId':item2.eventId,'name':item2.name,'compId':item2.compId,'time':item2.time,
             'sportId':this.dataList[0].sportId,'series_name':item2.league};
             console.log('Inside  addLink listofItem is:' +  JSON.stringify(this.listofItem));
           this.service.createnewsportevent(this.listofItem).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
      console.log('data inserted successfully');
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
         console.log('error while inserted');
      });
  }


  async getDataList(type,url) {
    sessionStorage.setItem('slug', type)
    this.spinner.show();
    await this.service.cricketeventListLoad(type,url).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessDataList(data);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }

onSuccessDataList(response) {
    console.log('Inside  addEventComponent onSuccessDataListsss eventList is: response:' +  JSON.stringify(response));
    if (response.status !== undefined) {
      if (response.status === 1) {
        this.isEmpty = true;
        this.eventList  = this.dataList = [];
        if (response.event.data) {
          this.dataList = response.event.data;
          console.log('Inside dataList if statement CurrentBetsComponent response event dataList is:' +  JSON.stringify(this.dataList[0].sportId));
        }
        if (response.slider) {
          sessionStorage.setItem('dash-slider', JSON.stringify(response.slider));
        }
        if (response.event) {
          this.isEmpty = false;
          this.eventList = response.event.data[0].event;
           //console.log('Inside  CurrentBetsComponent response is:' +  JSON.stringify(this.eventList));
        }

      }
    }
    this.spinner.hide();
  }
  
    ngAfterViewInit() {
    }

    ngOnDestroy() {
        window.localStorage.removeItem('title');
        window.localStorage.removeItem(this.dataTableId);
    }

}
