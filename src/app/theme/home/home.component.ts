import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActionService, DashboardService } from '../../_api';
import { AuthIdentityService, ToastrService } from '../../_services';
import swal from "sweetalert2";
import { NgxSpinnerService } from 'ngx-spinner';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuSettingService } from 'src/app/_api/menusetting/menu-setting.service';
import { ActivatedRoute } from '@angular/router';
import { HostListener } from '@angular/core';
declare var $;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  providers: [DashboardService, ActionService],


})
export class HomeComponent implements OnInit {

  name = 'Angular';
  
  public screenWidth: any;
  public screenHeight: any;
 

  @ViewChild('indicaters', { static: false }) indicaters: ElementRef;
  @ViewChild('carouselInner', { static: false }) carouselInner: ElementRef;
  frm: FormGroup;
  dataList: any = [];
  dataListFirst: any = [];
  cricketDataList: any = [];
  eventList: any = [];
  marketList: any = [];
  marketIdsArr: any = [];
  isActiveTabs: string;
  isEmpty = true;
  cUserData: any;
  searchUserData: any;
  searchUserError = false;
  bannerUrl: string;

  title = 'Dashboard';
  breadcrumb: any = [];

  settingtitel: string;
  eData: any;
  eid: number;
  frmSetting: FormGroup;
  // breadcrumb: any = [{title: 'Manage', url: '/' }];

  // tslint:disable-next-line:max-line-length
  constructor(
    private formBuilder: FormBuilder,
    private service: DashboardService,
    private service2: ActionService,
    private service3: MenuSettingService,
    private authIdentity: AuthIdentityService,
    private spinner: NgxSpinnerService,
    private toaster: ToastrService,
    private activatedRoute: ActivatedRoute) {
    this.isActiveTabs = 'cricket';
    // this.bindSliderHTML();

    this.activatedRoute.queryParams.subscribe(
      (res) => {
        if (res.back === 'home') {
          const slug = sessionStorage.getItem('slug'); this.isActiveTabs = slug;
          if (this.isActiveTabs === slug) { this.getDataList(slug); }
        }
      }
    )
  }

  ngOnInit() {
    this.createForm();
    this.getDataList(this.isActiveTabs);
    this.getCricketDataList('all');
    /*if ( window.localStorage.getItem('loadBanner') && window.localStorage.getItem('loadBanner') === 'yes' ) {
      $('.modal-s3').modal('show');
      $('body').removeClass('modal-open');
      window.localStorage.removeItem('loadBanner');
    }*/
    
    this.screenWidth = window.innerWidth;
      this.screenHeight = window.innerHeight;

  }
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  }

  getWidth(){

    if (this.screenWidth > 768)
{
//screollmenu -> width 100%/auto
document.getElementById("scroll").style.width = "100px";

}
if (this.screenWidth < 768)
{
//screollmenu -> width  -> screenwidth
document.getElementById("scroll").style.width = this.screenWidth;
 } 
 
}
  async getDataList(type) {
    sessionStorage.setItem('slug', type)
    this.spinner.show();
    await this.service.getList(type).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessDataList(data,type);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }

async getCricketDataList(type) {
    sessionStorage.setItem('slug', type)
    this.spinner.show();
    await this.service.getList(type).subscribe(
      // tslint:disable-next-line:no-shadowed-variable
      (data) => {
        this.onSuccessallDataList(data,type);
      },
      error => {
        // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
      });
  }
  onSuccessallDataList(response,type){
    if (response.status !== undefined) {
      if (response.status === 1) {
        this.dataListFirst = this.dataList = [];

        if (response.data.length > 0) {
          this.dataList = response.data;
        }
       if (response.data.length > 0 && type === 'all') {
          this.dataListFirst = response.data;
        }
      }
    }
  }
  onSuccessDataList(response,type) {
    if (response.status !== undefined) {
      if (response.status === 1) {
        this.isEmpty = true;
        this.eventList = this.marketList = this.dataList = [];

        if (response.data.length > 0) {
          this.dataList = response.data;
        }
       if (response.data.length > 0 && type === 'all') {
          this.dataListFirst = response.data;
        }
        if (response.data.length > 0 && type === 'cricket') {
          this.cricketDataList = response.data;
        }

        if (response.userData) {
          this.cUserData = response.userData;
          // console.log(this.cUserData)
        }
        if (response.bannerUrl) {
          this.bannerUrl = response.bannerUrl;
        }
        if (response.slider) {
          sessionStorage.setItem('dash-slider', JSON.stringify(response.slider));
        }
        if (response.event && response.event.length > 0) {
          this.isEmpty = false;
          this.eventList = response.event;
        }

        if (response.sport.length > 0) {
          this.isEmpty = false;
          this.marketList = response.sport;
        }

      }
    }
    this.spinner.hide();
  }

  // bindSliderHTML() {
  //   const sliderImages = JSON.parse(sessionStorage.getItem('dash-slider'));
  //   if (sliderImages !== null) {
  //     let indicaterHTML = '';
  //     let carouselBodyHTML = '';
  //     let i = 0;
  //     const images = [];
  //     for (const item of sliderImages) {
  //       images[i] = new Image();
  //       images[i].src = item.image; // + '?v=' + this.timestamp
  //       let className = '';
  //       if (i === 0) {
  //         className = 'active';
  //       }
  //       indicaterHTML += '<li data-target="#DashSlider" data-slide-to="' + i + '" class="' + className + '"></li>';
  //       carouselBodyHTML += '<div class="carousel-item ' + className + '">';
  //       carouselBodyHTML += '<img class="d-block img-fluid" loading="lazy" rel="preload" src="' + item.image + '" alt="">';
  //       carouselBodyHTML += '</div>';
  //       i++;
  //     }

  //     if (this.indicaters && this.carouselInner) {
  //       this.indicaters.nativeElement.innerHTML = indicaterHTML;
  //       this.carouselInner.nativeElement.innerHTML = carouselBodyHTML;
  //       $('#DashSlider').carousel({
  //         interval: 3000,
  //         cycle: true
  //       });
  //     } else {
  //       const xhm = setTimeout(() => {
  //         clearTimeout(xhm);
  //         this.bindSliderHTML();
  //       }, 100);
  //     }
  //   } else {
  //     const xhm = setTimeout(() => {
  //       clearTimeout(xhm);
  //       this.bindSliderHTML();
  //     }, 100);
  //   }
  // }

  doEventBlock(eid, status) {
    let statustxt = 'unblock';
    if (status) {
      statustxt = 'block';
    }
    swal.fire({
      title: 'Are you sure to want ' + statustxt + ' ?',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirmm'
    }).then((result) => {
        console.log('Inside Event block value of result');
      if (result.value) {
        this.service.doEventBlock(eid).subscribe((res) => this.onSuccessEventBlock(res));
      }
    });
  }

  onSuccessEventBlock(res) {
    if (res.status === 1) {
      this.getDataList(this.isActiveTabs);
    }
  }

  doSportBlock(eid, status) {
    let statustxt = 'block';
    if (status) {
      statustxt = 'unblock';
    }
    swal.fire({
      title: 'Are you sure to want ' + statustxt + ' ?',
      // text: 'Are you sure to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'green',
      cancelButtonColor: 'red',
      confirmButtonText: 'Confirmm'
    }).then((result) => {
      if (result.value) {
        this.service.doSportBlock(eid).subscribe((res) => this.onSuccessSportBlock(res));
      }
    });
  }

  onSuccessSportBlock(res) {
    if (res.status === 1) {
      this.getDataList(this.isActiveTabs);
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
      confirmButtonText: 'Confirmm'
    }).then((result) => {
      if (result.value) {
        if (typ === 1) {
          this.service2.doBlockUnblock(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
        } else {
          this.service2.doLockUnlock(uid).subscribe((res) => this.onSuccessStatusUpdate(res));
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
      this.submitForm();
    }
  }

  createForm() {
    this.frm = this.formBuilder.group({
      username: ['', [Validators.required,
      Validators.minLength(2)]]
    });

    this.frmSetting = this.formBuilder.group({
      max_odd_limit: ['', Validators.required],
      max_profit_limit: [''],
      max_stack: [''],
      min_stack: [''],
      overall_profit_limit: ['', Validators.required],
      upcoming_max_stake: ['', Validators.required],
      upcoming_min_stake: ['', Validators.required],
      bet_delay: [''],
      eid: [''],
      sid: [""]
    })
  }

  submitForm() {
    const data = this.frm.value;
    if (this.frm.valid) {
      this.service.searchUserData(data).subscribe((res) => this.onSearch(res));
    }
  }

  onSearch(res) {
    if (res.status === 1 && res.data != null) {
      this.searchUserError = false;
      this.searchUserData = res.data;
    } else {
      this.searchUserError = true;
      this.searchUserData = undefined;
    }
  }

  get frmUsername() { return this.frm.get('username'); }


  getMenuSetting(uid, eid, eName) {
    this.spinner.show();
    this.settingtitel = eName;
    this.service3.manage(eid).subscribe((res) => {
      this.eData = res
      if (this.eData.status === 1) {
        this.spinner.hide();
        this.frmSetting.patchValue(this.eData.data)
        $('.modal-msetting').modal('show');
      }
    })
  }

  submitSettingForm() {
    const data = this.frmSetting.value;
    if (this.frmSetting.valid) {
      this.service3.update(data).subscribe((res) => this.onSuccess(res));
    }
  }

  onSuccess(res) {
    if (res.status === 1) {
      $('.modal-msetting').modal('hide');
      this.frmSetting.reset();
    }
  }

  onCancel() {
    $('.modal-msetting').modal('hide');
    this.frmSetting.reset();
  }

  get maxOddLmt() { return this.frmSetting.get('max_odd_limit'); }
  // get maxProfitLmt() { return this.frmSetting.get('max_profit_limit'); }
  // get maxStack() { return this.frmSetting.get('max_stack'); }
  // get minStack() { return this.frmSetting.get('min_stack'); }
  get overallProfitLmt() { return this.frmSetting.get('overall_profit_limit'); }
  get upcomMaxStak() { return this.frmSetting.get('upcoming_max_stake'); }
  get upcomMinStak() { return this.frmSetting.get('upcoming_min_stake'); }
  // get betDelay() { return this.frmSetting.get('bet_delay'); }

}
