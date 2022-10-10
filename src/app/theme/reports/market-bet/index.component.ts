import {AfterViewInit, Component, OnDestroy, OnInit} from '@angular/core';
import {HistoryService} from '../../../_api';
import {ScriptLoaderService} from '../../../_services';
import {ActivatedRoute} from '@angular/router';
import {NgxSpinnerService} from 'ngx-spinner';

declare var $;
// tslint:disable-next-line:class-name
interface listData {
  id: object;
  description: string;
  client: string;
  price: string;
  rate: string;
  stake: string;
  pl: string;
  ip: string;
  master: string;
  time: string;
  bType: string;
  result: string;
}

// tslint:disable-next-line:class-name
class listDataObj implements listData {
  id: object;
  description: string;
  client: string;
  price: string;
  rate: string;
  stake: string;
  pl: string;
  ip: string;
  master: string;
  time: string;
  bType: string;
  result: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css'],
  providers: [HistoryService]
})

export class MarketBetComponent implements OnInit, AfterViewInit, OnDestroy {

  title = 'Market Bet';
  breadcrumb: any = [{title: 'Market Bet', url: '/' }];

  page = { start: 1, end: 5 };

  uid = '';
  mtype: string;
  martype: string;
  roundId: string;
  eid: string;
  mid: string;
  aList: listData[] = [];
  cItem: listData;
  isEmpty = false;
  isLoading = false;
  dataTableId = 'DataTables_market_bet';

  constructor(
      private service: HistoryService,
      private loadJs: ScriptLoaderService,
      private route: ActivatedRoute,
      private spinner: NgxSpinnerService
  ) {
    this.mid = this.route.snapshot.params.mid;
    this.uid = this.route.snapshot.params.uid;
    this.roundId=this.route.snapshot.params.roundId;
    this.martype=this.route.snapshot.params.martype;
    this.eid=this.route.snapshot.params.eid;
    // tslint:disable-next-line:triple-equals
    if ( window.localStorage.getItem('title') != null && window.localStorage.getItem('title') != undefined ) {
      this.title = 'Market Bet List for ' + window.localStorage.getItem('title');
    }
  }

  ngOnInit() {
    this.spinner.show();
    this.applyFilters();
    //this.getAccountList();
  }

  ngOnDestroy() {
    window.localStorage.removeItem('title');
    window.localStorage.removeItem(this.dataTableId);
  }

  ngAfterViewInit() {
  }

  getLastChar(id: any) {
    return id.substr(id.length - 6); // => "1"
  }

  /*getAccountList() {
    //const data={type:"",start:"",end:"",page:1};
    const data=this.service.gerMarketBet();
    console.log('Inside getAccountList Marketbet component value of data is:' + JSON.stringify(data) );
  }
  onSuccessAccount(res) {
    this.roundId='';
    this.martype='';
    this.eid='';
    if (res.status !== undefined && res.status === 1) {
      
      console.log('Inside onSuccess of Account component value of res:' + JSON.stringify(res));
      
      

      if (res.data !== undefined) {
        const items = res.data;
        const data: listData[] = [];
        if (items.length > 0) {    
          for (const item of items) {
             if(this.mid===item.mid)
               this.roundId=item.round;
               this.martype=item.mtype;
               this.eid=item.eid;            
          }
    
        } else {
          
        }
      }
      
    }
    
  }*/

  applyFilters() {
    //const data = { mid: this.mid, uid: this.uid };
    const data ={mid:this.mid,round:this.roundId,mtype:this.martype,eid:this.eid}
    this.service.marketBets(data).subscribe((res) => this.onSuccess(res));
  }

  onSuccess(res) {
    if (res.status !== undefined && res.status === 1) {
      if (res.data !== undefined && res.data !== undefined) {
        $('#DataTables_market_bet').dataTable().fnDestroy();
        const items = res.data.list;
        const data: listData[] = [];

        if ( res.data.count > 0) {
          this.aList = [];
          for (const item of items) {
            const cData: listData = new listDataObj();

            cData.id = this.getLastChar(item._id.$oid);
            cData.description = item.description;
            cData.client = item.client;
            cData.price = item.price;
            cData.rate = item.rate;
            cData.stake = item.size;
            if ( item.mType === 'match_odd' || item.mType === 'bookmaker' || item.mType === 'fancy3' ) {
              cData.rate = '-';
            } else {
              cData.rate = item.rate;
            }
            cData.stake = item.size;
            // if ( item.bType === 'back' || item.bType === 'yes') {
            //   cData.pl = item.win;
            // } else {
            //   cData.pl = item.loss;
            // }
            cData.ip = item.ip_address;
            cData.master = item.master;
            cData.time = item.created_on;
            cData.bType = item.bType;
            cData.result = item.result;
            if ( item.result === 'WIN') {
              cData.pl = item.win;
            } else {
              cData.pl = item.loss;
            }

            if ( item.mType === 'casino' ) {
              cData.pl = '-';
            }

            data.push(cData);
          }
        } else {
          this.isEmpty = true;
        }

        this.aList = data;
        this.page.end = this.page.end + items.length - 1;
        // this.loadJs.load('script' , 'assets/js/datatables.init.js');
        this.loadScript();
      }
    }
    this.spinner.hide();
  }

  loadScript() {
    // tslint:disable-next-line:only-arrow-functions
    $(document).ready( function() {
      $('#DataTables_market_bet').DataTable({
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
