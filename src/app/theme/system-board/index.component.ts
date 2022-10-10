import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DashboardService} from '../../_api';
import {AuthIdentityService, ToastrService} from '../../_services';
import {ActivatedRoute} from '@angular/router';
import {NgxSpinnerService} from 'ngx-spinner';
import swal from "sweetalert2";

declare var $;
@Component({
  selector: 'app-home',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css'],
  providers: [DashboardService]
})
export class SystemBoardComponent implements OnInit {

  @ViewChild('indicaters',{static: false}) indicaters: ElementRef;
  @ViewChild('carouselInner',{static: false}) carouselInner: ElementRef;

  dataList: any = [];
  dataListFirst: any = [];
  cricketDataList: any = [];
  eventList: any = [];
  marketList: any = [];
  marketIdsArr: any = [];
  isActiveTabs: string;
  isEmpty = true;
  systemId: string;
  systemUid: string;
  systemName: string = 'White Label';
  cUserData: any;

  title = 'System Dashboard';
  breadcrumb: any = [];

  public screenWidth: any;
  public screenHeight: any;
  // breadcrumb: any = [{title: 'Manage', url: '/' }];

  // tslint:disable-next-line:max-line-length
  constructor(
      private service: DashboardService,
      private route: ActivatedRoute,
      private authIdentity: AuthIdentityService,
      private spinner: NgxSpinnerService,
      private toaster: ToastrService,
      private activatedRoute: ActivatedRoute) {
      this.isActiveTabs = 'cricket';
      // this.bindSliderHTML();
      this.systemId = this.route.snapshot.params.oid;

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
    this.getDataList('all');
    this.getCricketDataList(this.isActiveTabs);
    const auth = new AuthIdentityService();
    if (auth.isLoggedIn()) {
      this.cUserData = auth.getIdentity();
    }

    this.screenWidth = window.innerWidth;
    this.screenHeight = window.innerHeight;
  }

  async getDataList(type) {
    sessionStorage.setItem('slug', type)
    this.spinner.show();
    const data = {systemId: this.systemId };
    await this.service.getListforWhiteLable(type).subscribe(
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
    const data = {systemId: this.systemId };
    await this.service.getListforWhiteLable(type).subscribe(
        // tslint:disable-next-line:no-shadowed-variable
        (data) => {
          this.onSuccessDataList(data,type);
        },
        error => {
          // this.toaster.error('Error in Get DataList Api !!', 'Something want wrong..!');
        });
  }

  onSuccessDataList(response,type) {
    if (response.status !== undefined) {
      if (response.status === 1) {
        this.isEmpty = true;
        this.eventList = this.marketList = this.dataList = [];

        if ( response.data.length > 0 ) {
          this.dataList = response.data;
        }

        if ( response.event && response.event.length > 0 ) {
            this.isEmpty = false;
            this.eventList = response.event;
        }

       if (response.data.length > 0 && type === 'all') {
          this.dataListFirst = response.data;
        }

       if (response.data.length > 0 && type === 'cricket') {
          this.cricketDataList = response.data;
        }

        if ( response.sport.length > 0 ) {
          this.isEmpty = false;
          this.marketList = response.sport;
        }

        if ( response.system ) {
          this.systemName = response.system.systemName;
          this.systemUid = response.system.uid;
        }

      }
    }
    this.spinner.hide();
  }

  doEventBlock(eid, status) {
     console.log('Inside doEventBlock value of eid is:'+eid+'status is:' + status);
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
       // console.log('Inside Event block value of result:' + JSON.stringify(result));
      if (result.value) {
       // this.service.doEventBlock(eid).subscribe((res) => this.onSuccessEventBlock(res));
      }
    });
  }

  onSuccessEventBlock(res) {
    if (res.status === 1) {
      this.getDataList(this.isActiveTabs);
    }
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
}
