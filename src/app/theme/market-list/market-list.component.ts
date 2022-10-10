import {Component, OnInit, AfterViewInit, OnDestroy, Injector} from '@angular/core';
import {ActionService, SupervisorService} from '../../_api/index';
import {AuthIdentityService} from '../../_services/index';
import {BaseComponent} from '../../common/commonComponent';

declare var $ , swal;
interface User {
  id: string;
  name: string;
  username: string;
  isBlock: {
    text: string;
    class1: string;
    class2: string;
  };
}

class UserObj implements User {
  id: string;
  name: string;
  username: string;
  isBlock: {
    text: string;
    class1: string;
    class2: string;
  };
}


@Component({
  selector: 'app-market-list',
  templateUrl: './market-list.component.html',
  styleUrls: ['./market-list.component.css'],
  providers: [SupervisorService, ActionService]
})
export class MarketListComponent extends BaseComponent implements OnInit, AfterViewInit, OnDestroy {
  page = { start: 1, end: 5 };
  user: any;
  aList: User[] = [];
  cItem: User;
  isEmpty = false;
  isLoading = false;
  dataTableId = 'DataTables_sv';

  title = 'Supervisor';
  createUrl = '/users/supervisor/create';
  breadcrumb: any = [{title: 'Supervisor', url: '/' }, {title: 'Manage', url: '/' }];

  constructor(inj: Injector,
      private service: SupervisorService,
      private service2: ActionService) {
      super(inj);
    const auth = new AuthIdentityService();

    if (auth.isLoggedIn()) {
      this.user = auth.getIdentity();
      // tslint:disable-next-line:triple-equals
      if ( this.user.role != 'ADMIN' && this.user.role != 'ADMIN2' && this.user.role != 'SM1') {
        this.back();
      }
    }
 }

  ngOnInit() {
    this.spinner.show();
    this.applyFilters();
  }

   ngAfterViewInit() {
  }

  ngOnDestroy() {
    window.localStorage.removeItem(this.dataTableId);
  }

  applyFilters() {
    this.service2.getMarketList().subscribe((res) => this.onSuccess(res));
  }

onSuccess(res) {
 
    if (res.status !== undefined && res.status === 1) {
      if (res.data !== undefined && res.data !== undefined) {
        $('#DataTables_sv').dataTable().fnDestroy();
        const items = res.data;
        const data: User[] = [];

        if (items.length > 0) {
console.log('Inside market-list component res is:' + JSON.stringify(items));
          this.aList = [];
          for (const item of items) {
            const cData: User = new UserObj();
        console.log('Inside market-list component data item.block_status is:' + item.block_status);
            cData.id = item.id;
            cData.name = item.market_name;
            cData.username = item.m_type;
            cData.isBlock = {
              text: item.block_status === "1" ? 'Unblock' : 'Block',
              class1: item.block_status === "1" ? 'danger' : 'success',
              class2: item.block_status === "1" ? 'mdi-close' : 'mdi-check'
            };

            data.push(cData);
          }

        } else {
          this.isEmpty = true;
        }

        this.aList = data;
//console.log('Inside market-list component data is:' + JSON.stringify(this.aList));
        this.page.end = this.page.end + items.length - 1;
        this.initDataTables('DataTables_sv');
      }
    }
    this.spinner.hide();
  }

  doStatusUpdate(uid, typ) {
     console.log('Inside market-list component doStatusUpdate uid:' + uid);
    swal.fire({
      title: 'Are you sure to change this status ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirmm'
    }).then((result) => {
      if (result.value) {
        if ( typ === 1 ) {
          this.service2.doBlockUnblockMarketList(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
        } else {
          this.service2.doLockUnlockMarketList(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
        }
      }
    });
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
        this.service2.doDelete(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
      }
    });
  }

  onSuccessStatusUpdate(res) {
    if (res.status === 1) {
      this.applyFilters();
    }
  }

}
