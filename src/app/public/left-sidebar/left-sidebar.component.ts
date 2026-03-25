import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ActionService, DashboardService, LoginService, MenuService,UserDataService} from '../../_api';
import {Router} from '@angular/router';
import {AuthIdentityService,ToastrService, HttpService} from '../../_services';
import swal from 'sweetalert2';

declare  var $;
@Component({
  selector: 'app-left-sidebar',
  templateUrl: './left-sidebar.component.html',
  styleUrls: ['./left-sidebar.component.css'],
  providers: [MenuService, DashboardService,LoginService,ActionService,UserDataService],
})
export class LeftSidebarComponent implements OnInit, AfterViewInit {

  mainMenuList: any;
  onLineClient: string;
  balancedt:any;
  userBalance: any;
  user: any;
  searchUser: any;
  cUserData: any;
  searchUserData: any;
  searchUserError = false;
  userData: any;
  public isUserBalance: boolean = false;
  public isLoading: boolean = false;

  // tslint:disable-next-line:max-line-length
  constructor(
      private service: MenuService,
      private service2: DashboardService,
      private service3: ActionService,
      private service4: UserDataService,
      private http: HttpService,
      private service5: LoginService) {
    const auth = new AuthIdentityService();

    if (auth.isLoggedIn()) {
      this.user = auth.getIdentity();
    //  console.log(this.user);
    }
  }

  ngOnInit() {
    this.getMainMenuData();
    this.getBalance();
    this.getUserData();
  }

  ngAfterViewInit() {
  }

  async getMainMenuData() {
    await this.service.getList().subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
  //console.log('Inside LeftSidebarComponent onSuccess this.mainMenuList:' + JSON.stringify( this.mainMenuList));
        this.onSuccess(data);
      },
      error => {
        // this.toaster.error('Error in Get MenuList Api !!', 'Something want wrong..!');
      });
  }

  onSuccess(response) {
    if (response.status !== undefined) {
      if (response.status === 1) {
        this.mainMenuList = this.http.stringDecryption(response.data);;
        this.onLineClient = response.data.onLineClient;
      }
       console.log('Inside LeftSidebarComponent onSuccess this.mainMenuList:' + JSON.stringify( this.mainMenuList));
    }
  }

      async getUserData() {
        await this.service4.getUserData().subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
                this.onSuccessUserData(data);
            },
            error => {
                // this.toaster.error('Error in Get User Data Api !!', 'Something want wrong..!');
            });
    }

    onSuccessUserData(response) {
        if (response.status !== undefined) {
            if (response.status === 1) {
                this.userData = response.data;
            
              //  console.log('Inside getuserData of left sidebar component' + JSON.stringify(this.userData));
                
                window.localStorage.setItem('commentary', response.data.commentary);
                window.localStorage.setItem('lastcomm', response.data.lastcomm);
                window.localStorage.setItem('api_call_timing', JSON.stringify(response.data.api_call_timing));

                // if (!this.isDestroy) {
                //     const xhm1000 = setTimeout(() => { clearTimeout(xhm1000); this.getUserData(); }, 15000);
                // }
            }
        }
    }


  allUserLogout() {
    swal.fire({
      title: 'Logout All Users? ',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirm'
    }).then((result) => {
      if (result.value) {
        this.service.allUserLogout().subscribe((res) => this.onSuccessUserLogout(res));
      }
    });
  }

UserLogout() {
    swal.fire({
      title: 'Logout  Users? ',
       text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirm'
    }).then((result) => {

      if (result.value) {
          this.service5.doLogout().subscribe((res) => {
                    localStorage.clear();
                    sessionStorage.clear();
                  
        });
      }
    });
  }

  onSuccessUserLogout(res) {
     //console.log('Inside LeftSidebarComponent onSuccessUserLogout res is:' +  JSON.stringify(res));
    if (res.status === 1) {
      this.getMainMenuData();
    }
  }

itemurl(res) {
     console.log('Inside itemurl value res is:' + res);
  }


getBalance() {
  this.isLoading = true;
   this.service4.getUserBalance().subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
this.onSuccessGetBalance(data)
      },
      error => {
        // this.toaster.error('Error in Get MenuList Api !!', 'Something want wrong..!');
      });  
  }

  onSuccessGetBalance(response) {
        if (response.status === 1) {
            this.isLoading = false;
            this.userBalance = response.data;
            this.isUserBalance = true;
            if (this.isUserBalance) {
                const xhm5000 = setTimeout(() => { clearTimeout(xhm5000); this.getBalance();}, 5000);
            }
        }
    }

  changeClass(id, title, selectedId, closeMenu) {
    $('.activemenu').removeClass('active');
    $('#' + selectedId).addClass('active');
    if (title === 'Level') {
        $('.inActivegroup').toggle();
        $('.reportsgroup').hide();
        $('.manage-system').hide();
    } else if (selectedId === 15) {
        $('.reportsgroup').toggle();
        $('.inActivegroup').hide();
        $('.manage-system').hide();
    } else if (title === 'White Label') {
        $('.manage-system').toggle();
        $('.inActivegroup').hide();
        $('.reportsgroup').hide();
    } else {
        $('.reportsgroup').hide();
        $('.inActivegroup').hide();
        $('.manage-system').hide();
    }

    if ( closeMenu ){
      $('.topnav-menu').click();
    }
  }

  changeSubClass(selectedId) {
    $('.activemenu').removeClass('active');
    $('#' + selectedId).addClass('active');

    $('.topnav-menu').click();
  }
closenav(){
    $('.topnav-menu').click();
}


  submitForm() {
    this.searchUser = $('.user-search-val2').val();
    if (this.searchUser) {
      const data = { username: this.searchUser };
      this.service2.searchUserData(data).subscribe((res) => this.onSearch(res));
    }
  }

  onSearch(res) {
    $('.modal-search-mobile').modal('show');
    $('body').removeClass('modal-open');
    if (res.status === 1 && res.data != null) {
      this.searchUserError = false;
      this.searchUserData = res.data;
    } else {
      this.searchUserError = true;
      this.searchUserData = undefined;
    }
  }

  doStatusUpdate(uid, typ) {
    swal.fire({
      title: 'Are you sure to change this status ?',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirm'
    }).then((result) => {
      if (result.value) {
        if (typ === 1) {
          this.service3.doBlockUnblock(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
        } else {
          this.service3.doLockUnlock(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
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
      confirmButtonText: 'Confirm'
    }).then((result) => {
      if (result.value) {
        this.service3.doDelete(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
      }
    });
  }

  onSuccessStatusUpdate(res) {
    if (res.status === 1) {
      this.submitForm();
    }
  }

 


}


