import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { DashboardService } from '../../_api';
import { ActivatedRoute } from '@angular/router';
import { AuthIdentityService, ToastrService } from '../../_services';
import swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { DomSanitizer } from '@angular/platform-browser';
import { MenuSettingService } from 'src/app/_api/menusetting/menu-setting.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

declare var $;
@Component({
    selector: 'app-home',
    templateUrl: './index.component.html',
    styleUrls: ['./index.component.css'],
    providers: [DashboardService, MenuSettingService]
})

export class EventDetailsComponent implements OnInit, OnDestroy {
    @ViewChild('iframeMob', { static: false }) iframeMob: ElementRef;
    @ViewChild('iframeDesk', { static: false }) iframeDesk: ElementRef;
    @ViewChild('iframeLoad1', {static: false}) iframeLoad1: ElementRef;


    title = 'Event Details';
    breadcrumb: any = [{ title: 'Event Details', url: '/' }];

    uid: string;
    eid: string;
    sportId: string;
    sport: string;
    marketName: string;
    isEmpty = true;
    eventData: any = [];
    otherMarket: any = [];
    winner: any = null;
    matchOdd: any = null;
    completedMatch: any = null;
    tiedMatch: any = null;
    bookMaker: any = null;
    goalsMaker: any = null;
    setMarket: any = null;
    virtualCricket: any = null;
    fancyMarket: any = null;
    fancy2Market: any = null;
    meterFancy: any = null;
    fancy3Market: any = null;
    oddEvenMarket: any = null;
    khadoSession: any = null;
    ballSession: any = null;
    jackpotData: any = null;
    cricketCasino: any = null;
    binaryMarket: any = null;
    marketIdsArr: any = [];
    marketOdds: any = [];
    betList1: any = [];
    betList2: any = [];
    betList3: any = [];
    betList4: any = [];
    betList5: any = [];
    betList6: any = [];
    marketIds: any = [];

    bookData: any = null;
    bookDataFancy: any = null;
    bookDataCasino: any = null;
    cUserData: any;
    minMaxData: any;
    private isDestroy = false;
    private isFirstLoad = false;
    public bindSCOREURL: string;
    public yt: any;
    tvAllowed = false;

    xhm5000: number;
    xhm3000: number;
    xhm1000: number;
    apiCallTiming: any;
    detailTiming: number = 5000;
    min: number=0;
    max: number=0;
    betListTiming: number = 3000;
    oddsTiming: number = 1000;

    mData: any;
    type: string;
    frm: FormGroup;
    slug: string;

    CLIENT_IP: any;
    channelId: any;

    tvUrl: any;
    liveGameUrl: any;
    // tslint:disable-next-line:max-line-length
    liveGame2Url: any;
    // tslint:disable-next-line:max-line-length

    public isTVActive: boolean;

    constructor(
        private formBuilder: FormBuilder,
        public sanitizer: DomSanitizer,
        private service: DashboardService,
        private service2: MenuSettingService,
        private route: ActivatedRoute,
        private authIdentity: AuthIdentityService,
        private spinner: NgxSpinnerService,
        private toaster: ToastrService) {

        this.eid = this.route.snapshot.params.eid;
        this.sport = this.route.snapshot.params.sport;
        this.uid = this.route.snapshot.params.uid;

        // this.tvUrl += this.eid;
        // const tt = 'https://dreamexch9.co.in/new-tvscreen.php?mid=' + this.eid;
        // this.tvUrl = sanitizer.bypassSecurityTrustResourceUrl(tt);this.bindSCOREURL='https://crtv.sportside9.com/#/?EID=' + this.eid;
        //this.tvUrl = 'https://stream.sportside9.com/#/?params='+this.eid;
        //this.tvUrl = 'https://crtv.sportside9.com/#/?EID='+this.eid;
        this.isTVActive = false;
        if(this.sport=='cricket'){
            this.sportId='4';
          }
        else if(this.sport=='tennis'){
           this.sportId='2';
          }
          else{
           this.sportId='1';   
          }
          this.bindSCOREURL = 'https://score.sportside9.com/#/?params='+this.eid+'&param='+this.sportId;
        // @ts-ignore
        if (this.sport === 'live-games') {
            // console.log('LG1')
            const LG1 = 'https://m2.fawk.app/#/splash-screen/3aG8xehr9ish22f7dCPsnV2u1u5STJxpdFp01s9LMcpj4BLA0G/9256';  //old id 90931
            this.liveGameUrl = sanitizer.bypassSecurityTrustResourceUrl(LG1);
        }

        // @ts-ignore
        if ( this.sport === 'live-games2' ) {
            // tslint:disable-next-line:max-line-length
            const LG2 = 'https://faas.sports999.in/#/fsm?token=3aG8xehr9ish22f7dCPsnV2u1u5STJxpdFp01s9LMcpj4BLA0G&operatorId=19&language=en&stakes=500&onclickstake=500';
            this.liveGameUrl = sanitizer.bypassSecurityTrustResourceUrl(LG2);
        }
        // console.log(this.liveGameUrl);
        if (window.localStorage.getItem('api_call_timing') !== undefined) {
            this.apiCallTiming = JSON.parse(window.localStorage.getItem('api_call_timing'));
            this.detailTiming = this.apiCallTiming.detail;
            this.betListTiming = this.apiCallTiming.betList;
            this.oddsTiming = this.apiCallTiming.odds;
        }
    }

    ngOnInit() {
        this.spinner.show();
        this.getDetail(this.uid, this.eid, this.sport);
        this.getBetList(this.uid, this.eid);
        //this.getMinDetail(this.uid, this.eid);
        this.getScoreboard(this.uid, this.eid);
        this.createForm();

        if(localStorage.getItem('ip') !== null){ // GET CLIENT IPV4 FOR LIVE TV
            this.CLIENT_IP = localStorage.getItem('ip');
        } else{
            this.getIPV4();
        }
    }

    ngOnDestroy(): void {
        clearTimeout(this.xhm5000);
        clearTimeout(this.xhm3000);
        clearTimeout(this.xhm1000);
        this.isDestroy = true;
    }

    getLastChar(id: any) {
        return id.substr(id.length - 6); // => "1"
    }

    getScoreboard(uid, eid){
         this.service.getDetailNew(uid, eid).subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
               this.onSuccessF(data);       
            },
            error => {
                // this.toaster.error('Error in Get Detail Api !!', 'Something want wrong..!');
            });
       }
       onSuccessF(res){
        if (res.status === 1 && res.data != null){
            this.openIframe();
        }
       
       }


    openIframe()
    {
   console.log('Inside openFrame of details component');
  this.yt = '<iframe class="w-100" src="' + this.bindSCOREURL + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen "></iframe>';
    this.iframeLoad1.nativeElement.innerHTML = this.yt;
  }

    getIPV4() {
        $.getJSON('https://api.ipify.org?format=jsonp&callback=?',
            (json) => {
                localStorage.setItem('ip', json.ip);
                this.CLIENT_IP = json.ip;
            }
        );
    }

    getIframe() {
        this.isTVActive = !this.isTVActive;
        console.log(this.isTVActive)
        if (this.isTVActive) {
            //const data = { channel: this.channelId, ipv4: this.CLIENT_IP !== undefined ? this.CLIENT_IP : '122.179.129.167' };
            const data = {"channelId":"111","ipv4":"103.121.153.100"};
            this.service.getLiveStream(data).subscribe((res: any) => {
                if (res.status === 1 && res.result) { this.bindIframe(res.data); } else {
                    this.tvUrl = res.result +this.eid;
                    this.iframeMob.nativeElement.innerHTML = '<iframe class="w-100" src="' + this.tvUrl + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="height: 19vh;"></iframe>';
                    this.iframeDesk.nativeElement.innerHTML = '<iframe class="w-100" src="' + this.tvUrl + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="height: 19vh;"></iframe>';
                     this.bindIframe(res.result);
                }
            });
        } else {
            //this.iframeMob.nativeElement.innerHTML = '<div class="embed-responsive embed-responsive-16by9">No Data Load !!<div>';
            //this.iframeDesk.nativeElement.innerHTML = '<div class="embed-responsive embed-responsive-16by9">No Data Load !!<div>';
        }
    }

    bindIframe(data: string) {
//         data='https://crtv.sportside9.com/#/?EID='+this.eid;
        this.tvUrl = data +this.eid;
         let iframe = '<iframe class="w-100" src="' + this.tvUrl + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="height: 19vh;"></iframe>';
        const doc = document.getElementsByTagName('body')[0];
        if (doc.dataset.platform === 'mobile') {
            this.iframeMob.nativeElement.innerHTML = iframe;
        } else {
            this.iframeDesk.nativeElement.innerHTML = iframe;
        }
    }

    async getDetail(uid, eid, sport) {
        await this.service.getDetailNew(uid, eid).subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
                this.onSuccessDataList(data);
                //console.log('Inside eventDeatil Component:' + JSON.stringify(data));
            },
            error => {
                // this.toaster.error('Error in Get Detail Api !!', 'Something want wrong..!');
            });
    }

    /*async getMinDetail(uid, eid) {
        await this.service.getMinDetail(uid, eid).subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
                this.onSuccessDataMinList(data);
                //console.log('Inside eventDeatil Component getMinDetail:' + JSON.stringify(data));
            },
            error => {
                // this.toaster.error('Error in Get Detail Api !!', 'Something want wrong..!');
            });
    }*/

    onSuccessDataMinList(response) {
        if (response.status !== undefined) {
            if (response.status === 1) {
                this.isEmpty = true;
                if (response.data.items !== undefined) {
                    this.minMaxData=response.data.items;
                    if(response.data.items.match_odd){
                        this.min=response.data.items.match_odd.runners[0].minStack;
                        this.max=response.data.items.match_odd.runners[0].maxStack; 
                       }
                    else if(response.data.items.bookmaker){
                        this.min=response.data.items.bookmaker.runners[0].minStack;
                        this.max=response.data.items.bookmaker.runners[0].maxStack; 
                       }
                    else if(response.data.items.fancy2){
                        this.min=response.data.items.fancy2.runners[0].minStack;
                        this.max=response.data.items.fancy2.runners[0].maxStack; 
                       }
                   else if(response.data.items.fancy3){
                        this.min=response.data.items.fancy3.runners[0].minStack;
                        this.max=response.data.items.fancy3.runners[0].maxStack; 
                       }
                else if(response.data.items.completed_match){
                        this.min=response.data.items.completed_match.runners[0].minStack;
                        this.max=response.data.items.completed_match.runners[0].maxStack; 
                       }
                 else if(response.data.items.meter){
                        this.min=response.data.items.meter.runners[0].minStack;
                        this.max=response.data.items.meter.runners[0].maxStack; 
                       }
                 else if(response.data.items.fancy){
                        this.min=response.data.items.fancy.runners[0].minStack;
                        this.max=response.data.items.fancy.runners[0].maxStack; 
                    }
                else if(response.data.items.khado){
                        this.min=response.data.items.khado.runners[0].minStack;
                        this.max=response.data.items.khado.runners[0].maxStack; 
                    }
                else if(response.data.items.ballbyball){
                        this.min=response.data.items.ballbyball.runners[0].minStack;
                        this.max=response.data.items.ballbyball.runners[0].maxStack; 
                    }
                    else if(response.data.items.tied_match){
                        this.min=response.data.items.tied_match.runners[0].minStack;
                        this.max=response.data.items.tied_match.runners[0].maxStack; 
                    }
                 else if(response.data.items.virtual_cricket){
                        this.min=response.data.items.virtual_cricket.runners[0].minStack;
                        this.max=response.data.items.virtual_cricket.runners[0].maxStack; 
                    }
                else if(response.data.items.oddeven){
                        this.min=response.data.items.oddeven.runners[0].minStack;
                        this.max=response.data.items.oddeven.runners[0].maxStack; 
                    }            
                    else if(response.data.items.winner){
                        this.min=response.data.items.winner.runners[0].minStack;
                        this.max=response.data.items.winner.runners[0].maxStack; 
                       }
                       else{
    
                       }
                }
    
                // tslint:disable-next-line:triple-equals
                if (!this.isDestroy && this.sport != 'live-games') {
                    this.xhm5000 = window.setTimeout(() => {
                        clearTimeout(this.xhm5000);
                        this.getDetail(this.uid, this.eid, this.sport);
                    }, this.detailTiming);
                }
            } else {
                this.spinner.hide();
            }
        }
    }

    onSuccessDataList(response) {
        if (response.status !== undefined) {
            if (response.status === 1) {
                this.isEmpty = true;
                if (response.data.items !== undefined) {
                    this.eventData = response.data.items;
                    this.cUserData = response.data.userData;
                    this.channelId = response.data.items.channelId;

                    // Winner
                    if (response.data.items.otherMarket && response.data.items.otherMarket.Winner) {
                        this.winner = response.data.items.otherMarket.Winner;
                    } else {
                        this.winner = null;
                    }
                    // MatchOdd
                    if (response.data.items.otherMarket && response.data.items.otherMarket.MatchOdd) {
                        this.matchOdd = response.data.items.otherMarket.MatchOdd;
                    } else {
                        this.matchOdd = null;
                    }
                    // CompletedMatch
                    if (response.data.items.otherMarket && response.data.items.otherMarket.CompletedMatch) {
                        this.completedMatch = response.data.items.otherMarket.CompletedMatch;
                    } else {
                        this.completedMatch = null;
                    }
                    // TiedMatch
                    if (response.data.items.otherMarket && response.data.items.otherMarket.TiedMatch) {
                        this.tiedMatch = response.data.items.otherMarket.TiedMatch;
                    } else {
                        this.tiedMatch = null;
                    }
                    // goalsMaker
                    if (response.data.items.goalsMaker && response.data.items.goalsMaker.length > 0) {
                        this.goalsMaker = response.data.items.goalsMaker;
                    } else {
                        this.goalsMaker = null;
                    }
                    // setMarket
                    if (response.data.items.setMarket && response.data.items.setMarket.length > 0) {
                        this.setMarket = response.data.items.setMarket;
                    } else {
                        this.setMarket = null;
                    }
                    // bookMaker
                    if (response.data.items.bookMaker && response.data.items.bookMaker.length > 0) {
                        this.bookMaker = response.data.items.bookMaker;
                    } else {
                        this.bookMaker = null;
                    }
                    // virtualCricket
                    if (response.data.items.virtualCricket && response.data.items.virtualCricket.length > 0) {
                        this.virtualCricket = response.data.items.virtualCricket;
                    } else {
                        this.virtualCricket = null;
                    }
                    // FancyMarket
                    if (response.data.items.fancyMarket && response.data.items.fancyMarket.length > 0) {
                        this.fancyMarket = response.data.items.fancyMarket;
                    } else {
                        this.fancyMarket = null;
                    }
                    // Fancy2Market
                    if (response.data.items.fancy2Market && response.data.items.fancy2Market.length > 0) {
                        this.fancy2Market = response.data.items.fancy2Market;
                    } else {
                        this.fancy2Market = null;
                    }
                    // MeterFancy
                    if (response.data.items.meterFancy && response.data.items.meterFancy.length > 0) {
                        this.meterFancy = response.data.items.meterFancy;
                    } else {
                        this.meterFancy = null;
                    }
                    // Fancy3Market
                    if (response.data.items.fancy3Market && response.data.items.fancy3Market.length > 0) {
                        this.fancy3Market = response.data.items.fancy3Market;
                    } else {
                        this.fancy3Market = null;
                    }
                    // OddEvenMarket
                    if (response.data.items.oddEvenMarket && response.data.items.oddEvenMarket.length > 0) {
                        this.oddEvenMarket = response.data.items.oddEvenMarket;
                    } else {
                        this.oddEvenMarket = null;
                    }
                    // KhadoSession
                    if (response.data.items.khadoSession && response.data.items.khadoSession.length > 0) {
                        this.khadoSession = response.data.items.khadoSession;
                    } else {
                        this.khadoSession = null;
                    }
                    // BallSession
                    if (response.data.items.ballSession && response.data.items.ballSession.length > 0) {
                        this.ballSession = response.data.items.ballSession;
                    } else {
                        this.ballSession = null;
                    }
                    // JackpotData
                    if (response.data.items.jackpotData && response.data.items.jackpotData.length > 0) {
                        this.jackpotData = response.data.items.jackpotData;
                    } else {
                        this.jackpotData = null;
                    }
                    // cricketCasino
                    if (response.data.items.cricketCasino && response.data.items.cricketCasino.length > 0) {
                        this.cricketCasino = response.data.items.cricketCasino;
                    } else {
                        this.cricketCasino = null;
                    }

                    // binaryMarket
                    if (response.data.items.binaryMarket && response.data.items.binaryMarket.length > 0) {
                        this.binaryMarket = response.data.items.binaryMarket;
                    } else {
                        this.binaryMarket = null;
                    }

                    this.marketIdsArr = response.data.marketIdsArr;
                     //console.log('Inside eventdetails component value of this.marketIdsArr:' + JSON.stringify(this.marketIdsArr));
                    if (this.marketIdsArr && this.marketIdsArr.length > 0 && !this.isFirstLoad) {
                        // this.isFirstLoad = true;
                        this.getDataOdds(this.marketIdsArr);
                    }

                    if (this.eventData.tvAllowed === 1) {
                        this.tvAllowed = true;
                    } else {
                        this.tvAllowed = false;
                    }
                }
                // tslint:disable-next-line:triple-equals
                if (!this.isDestroy && this.sport != 'live-games') {
                    this.xhm5000 = window.setTimeout(() => {
                        clearTimeout(this.xhm5000);
                        this.getDetail(this.uid, this.eid, this.sport);
                    }, this.detailTiming);
                }
            } else {
                this.spinner.hide();
            }
        }

        if (!this.isFirstLoad) {
            this.isFirstLoad = true;
            this.spinner.hide();
        }
    }

    async getBetList(uid, eid) {
        await this.service.getBetList(uid, eid).subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
                this.onSuccessBetList(data);
            },
            error => {
                // this.toaster.error('Error in Get BetList Api !!', 'Something want wrong..!');
            });
    }

    onSuccessBetList(response) {
        if (response.status === 1) {
            if (response.data !== undefined) {
                this.betList1 = response.data.betList1;
                this.betList2 = response.data.betList2;
                this.betList3 = response.data.betList3;
                this.betList4 = response.data.betList4;
                this.betList5 = response.data.betList5;
                this.betList6 = response.data.betList6;
            }

            if (response.marketIds !== undefined) {
                this.marketIds = response.marketIds;
            }

            if (!this.isDestroy) {
                this.xhm3000 = window.setTimeout(() => {
                    clearTimeout(this.xhm3000);
                    this.getBetList(this.uid, this.eid);
                }, this.betListTiming);
            }
        }
    }

    checkMarket(mid) {
        const isLargeNumber = (element) => element === mid;
        if (this.marketIds.findIndex(isLargeNumber) >= 0) {
            return true;
        } else {
            return false;
        }
    }

    checkAllowedSports(type, sid) {
        let allowedSports = [];
        if (type === 'bookmaker' || type === 'betlist1') {
            allowedSports = [1, 2, 4, 6, 13, 14, 16, 22, 3503, 7522, 998917];
        } else if (type === 'meter' || type === 'fancy2' || type === 'fancy3' || type === 'betlist2') {
            allowedSports = [1, 2, 4, 6, 10, 13, 14, 16, 22, 3503, 7522, 998917];
        } else if (type === 'matchodd') {
            allowedSports = [1, 2, 4, 16, 3503, 7522, 998917];
        } else if (type === 'set_market' || type === 'goals' || type === 'betlist6') {
            allowedSports = [1, 2, 4];
        }
        const isLargeNumber = (element) => element === sid;
        if (allowedSports.findIndex(isLargeNumber) >= 0) { return true; } else { return false; }
    }

    async getDataOdds(data) {
        await this.service.getOdds(data).subscribe(
            // tslint:disable-next-line:no-shadowed-variable
            (data) => {
                this.onSuccessDataOdds(data);
            },
            error => {
                // if (!this.isDestroy) {
                //     const xhm100002 = setTimeout(() => { clearTimeout(xhm100002); this.getDataOdds(this.marketIdsArr); }, 3000);
                // }
                // this.toaster.error('Error in Get Odds Api !!', 'Something want wrong..!');
            });
    }

    onSuccessDataOdds(response) {
        if (response.status !== undefined && response.status === 1) {
            if (response.data !== undefined && response.data.items) {
                this.marketOdds = response.data.items;
            }
            if (!this.isDestroy) {
                this.xhm1000 = window.setTimeout(() => {
                    clearTimeout(this.xhm1000);
                    this.getDataOdds(this.marketIdsArr);
                }, this.oddsTiming);
            }
            console.log('Inside onSuccessDataOdds value ofmarketOdds?.bookmaker[runner?.marketId]?.odds:' + JSON.stringify(this.marketOdds.bookmaker["1.194650810-BM"]));
        }
        // else {
        //     if (!this.isDestroy) {
        //         const xhm100001 = setTimeout(() => { clearTimeout(xhm100001); this.getDataOdds(this.marketIdsArr); }, 3000);
        //     }
        // }
    }

    doBetAllowed(eid) {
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
                this.service.doBetAllowed(eid).subscribe((res) => this.onSuccessBetAllowed(res));
            }
        });
    }

    doBetAllowedMarket(mid, type) {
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
                this.service.doBetAllowedMarket(mid, type).subscribe((res) => this.onSuccessBetAllowed(res));
            }
        });
    }

    onSuccessBetAllowed(res) {
        if (res.status === 1) {
            this.isFirstLoad = false;
            clearTimeout(this.xhm5000);
            clearTimeout(this.xhm3000);
            clearTimeout(this.xhm1000);
            this.getDetail(this.uid, this.eid, this.sport);
            this.getBetList(this.uid, this.eid);
        }
    }

    doBetDelete(betId) {
        swal.fire({
            title: 'Are you sure to want delete this bet ?',
            // text: 'Are you sure to logout?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: 'green',
            cancelButtonColor: 'red',
            confirmButtonText: 'Confirmm'
        }).then((result) => {
            if (result.value) {
                this.service.doBetDelete(betId).subscribe((res) => this.onSuccessBetDelete(res));
            }
        });
    }

    onSuccessBetDelete(res) {
        if (res.status === 1) {
            this.getBetList(this.uid, this.eid);
        }
    }

    getBookDataMatchOdd(uid, mid, marketName) {
        // this.bookData = [];
        this.spinner.show();
        this.marketName = marketName;
        const data = { userId: uid, marketId: mid };
        this.service.getBookDataMatchOdd(data).subscribe((res) => this.onSuccessBookDataMatchOdd(res));
    }

    onSuccessBookDataMatchOdd(res) {
        if (res.status === 1) {
            this.bookData = res.data;
        }
        this.spinner.hide();
    }

    getBookDataBookMaker(uid, mid, marketName) {
        // this.bookData = [];
        this.spinner.show();
        this.marketName = marketName;
        const data = { userId: uid, marketId: mid };
        this.service.getBookDataBookMaker(data).subscribe((res) => this.onSuccessBookDataBookMaker(res));
    }

    onSuccessBookDataBookMaker(res) {
        if (res.status === 1) {
            this.bookData = res.data;
        }
        this.spinner.hide();
    }

    getBookDataBinary(uid, mid, marketName) {
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataBinary(data).subscribe((res) => this.onSuccessBookDataFancy(res));
        }
    }

    getBookDataFancy(uid, mid, marketName) {
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataFancy(data).subscribe((res) => this.onSuccessBookDataFancy(res));
        }
    }

    onSuccessBookDataFancy(res) {
        if (res.status === 1) {
            let i = 0;
            let min = res.data.min;
            let max = res.data.max;
            let dataReturn = [];
            for (i = min; i <= max; i++) {
                let betlist = res.data.betList;
                let total = 0;
                let winVal1 = 0;
                let winVal2 = 0;
                let lossVal1 = 0;
                let lossVal2 = 0;
                if (res.data.userRole !== 4) {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.bType === 'no' && bets.price > i) {
                                winVal1 = winVal1 + (((bets.win) * (bets.apl) / 100));
                            } else if (bets.bType === 'yes' && bets.price <= i) {
                                winVal2 = winVal2 + (((bets.win) * (bets.apl) / 100));
                            } else if (bets.bType === 'no' && bets.price <= i) {
                                lossVal1 = lossVal1 + (((bets.loss) * (bets.apl) / 100));
                            } else if (bets.bType === 'yes' && bets.price > i) {
                                lossVal2 = lossVal2 + (((bets.loss) * (bets.apl) / 100));
                            }
                        });
                        total = (lossVal1 + lossVal2) - (winVal1 + winVal2);
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                } else {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.bType === 'no' && bets.price > i) {
                                winVal1 = winVal1 + bets.win;
                            } else if (bets.bType === 'yes' && bets.price <= i) {
                                winVal2 = winVal2 + bets.win;
                            } else if (bets.bType === 'no' && bets.price <= i) {
                                lossVal1 = lossVal1 + bets.loss;
                            } else if (bets.bType === 'yes' && bets.price > i) {
                                lossVal2 = lossVal2 + bets.loss;
                            }
                        });
                        total = (winVal1 + winVal2) - (lossVal1 + lossVal2);
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                }
            }

            const bookDataFancyNew = [];
            if (dataReturn.length) {
                let priceVal;
                let i = 0;
                let start = 0;
                let startPl = 0;
                let end = 0;

                // tslint:disable-next-line:only-arrow-functions
                dataReturn.forEach(function (d, index) {
                    if (index === 0) {
                        bookDataFancyNew.push({ 'price': d['price'] + ' or less', 'profitLoss': d['profitLoss'] });
                    } else {
                        if (startPl !== d['profitLoss']) {
                            if (end !== 0) {
                                if (start === end) {
                                    priceVal = start;
                                } else {
                                    priceVal = start + ' - ' + end;
                                }
                                bookDataFancyNew.push({ 'price': priceVal, 'profitLoss': startPl });
                            }

                            start = d['price'];
                            end = d['price'];

                        } else {
                            end = d['price'];
                        }

                        if (index === (dataReturn.length - 1)) {
                            bookDataFancyNew.push({ 'price': start + ' or more', 'profitLoss': startPl });
                        }

                    }

                    startPl = d['profitLoss'];
                    i++;
                });
            }

            this.bookDataFancy = bookDataFancyNew;
        }
        this.spinner.hide();
    }

    getBookDataFancy3(uid, mid, marketName) {
        // this.bookDataFancy = [];
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataFancy3(data).subscribe((res) => this.onSuccessBookDataFancy3(res));
        }
    }

    onSuccessBookDataFancy3(res) {
        if (res.status === 1) {
            let i = 0;
            // let min = res.data.min; let max = res.data.max;
            let dataReturn = [];
            // for ( i = min; i <= max; i++ ) {
            let betlist = res.data.betList;
            let yesPl = 0;
            let noPl = 0;
            let yesWinVal = 0;
            let yesLossVal = 0;
            let noWinVal = 0;
            let noLossVal = 0;
            if (res.data.userRole !== 4) {
                if (betlist !== undefined && betlist != null) {
                    // tslint:disable-next-line:only-arrow-functions
                    betlist.forEach(function (bets) {
                        if (bets.bType === 'back') {
                            yesWinVal = yesWinVal + (((bets.win) * (bets.apl) / 100));
                            yesLossVal = yesLossVal + (((bets.loss) * (bets.apl) / 100));
                        } else if (bets.bType === 'lay') {
                            noWinVal = noWinVal + (((bets.win) * (bets.apl) / 100));
                            noLossVal = noLossVal + (((bets.loss) * (bets.apl) / 100));
                        }
                    });
                    yesPl = (-1) * (yesWinVal - noLossVal);
                    noPl = (-1) * (noWinVal - yesLossVal);
                }
            } else {
                if (betlist !== undefined && betlist != null) {
                    // tslint:disable-next-line:only-arrow-functions
                    betlist.forEach(function (bets) {
                        if (bets.bType === 'back') {
                            yesWinVal = yesWinVal + bets.win;
                            yesLossVal = yesLossVal + bets.loss;
                        } else if (bets.bType === 'lay') {
                            noWinVal = noWinVal + bets.win;
                            noLossVal = noLossVal + bets.loss;
                        }
                    });
                    yesPl = (yesWinVal - noLossVal);
                    noPl = (noWinVal - yesLossVal);
                }
            }

            dataReturn['yesPl'] = Math.round(yesPl);
            dataReturn['noPl'] = Math.round(noPl);
            // }
            this.bookDataFancy = dataReturn;
        }
        this.spinner.hide();
    }

    getBookDataBallSession(uid, mid, marketName) {
        // this.bookDataFancy = [];
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataBallSession(data).subscribe((res) => this.onSuccessBookDataBallSession(res));
        }
    }

    onSuccessBookDataBallSession(res) {
        if (res.status === 1) {
            let i = 0;
            let min = res.data.min;
            let max = res.data.max;
            let dataReturn = [];
            for (i = min; i <= max; i++) {
                let betlist = res.data.betList;
                let total = 0;
                let winVal1 = 0;
                let winVal2 = 0;
                let lossVal1 = 0;
                let lossVal2 = 0;
                if (res.data.userRole !== 4) {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.bType === 'no' && bets.price > i) {
                                winVal1 = winVal1 + (((bets.win) * (bets.apl) / 100));
                            } else if (bets.bType === 'yes' && bets.price <= i) {
                                winVal2 = winVal2 + (((bets.win) * (bets.apl) / 100));
                            } else if (bets.bType === 'no' && bets.price <= i) {
                                lossVal1 = lossVal1 + (((bets.loss) * (bets.apl) / 100));
                            } else if (bets.bType === 'yes' && bets.price > i) {
                                lossVal2 = lossVal2 + (((bets.loss) * (bets.apl) / 100));
                            }
                        });
                        total = (lossVal1 + lossVal2) - (winVal1 + winVal2);
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                } else {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.bType === 'no' && bets.price > i) {
                                winVal1 = winVal1 + bets.win;
                            } else if (bets.bType === 'yes' && bets.price <= i) {
                                winVal2 = winVal2 + bets.win;
                            } else if (bets.bType === 'no' && bets.price <= i) {
                                lossVal1 = lossVal1 + bets.loss;
                            } else if (bets.bType === 'yes' && bets.price > i) {
                                lossVal2 = lossVal2 + bets.loss;
                            }
                        });
                        total = (winVal1 + winVal2) - (lossVal1 + lossVal2);
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                }
            }

            const bookDataFancyNew = [];
            if (dataReturn.length) {
                let priceVal;
                let i = 0;
                let start = 0;
                let startPl = 0;
                let end = 0;

                // tslint:disable-next-line:only-arrow-functions
                dataReturn.forEach(function (d, index) {
                    if (index === 0) {
                        bookDataFancyNew.push({ 'price': d['price'] + ' or less', 'profitLoss': d['profitLoss'] });
                    } else {
                        if (startPl !== d['profitLoss']) {
                            if (end !== 0) {
                                if (start === end) {
                                    priceVal = start;
                                } else {
                                    priceVal = start + ' - ' + end;
                                }
                                bookDataFancyNew.push({ 'price': priceVal, 'profitLoss': startPl });
                            }

                            start = d['price'];
                            end = d['price'];

                        } else {
                            end = d['price'];
                        }

                        if (index === (dataReturn.length - 1)) {
                            bookDataFancyNew.push({ 'price': start + ' or more', 'profitLoss': startPl });
                        }

                    }

                    startPl = d['profitLoss'];
                    i++;
                });
            }

            this.bookDataFancy = bookDataFancyNew;
        }
        this.spinner.hide();
    }

    getBookDataKhado(uid, mid, marketName) {
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataKhado(data).subscribe((res) => this.onSuccessBookDataKhado(res));
        }
    }

    onSuccessBookDataKhado(res) {
        if (res.status === 1) {
            let i = 0;
            let min = res.data.min;
            let max = res.data.max;
            let dataReturn = [];
            for (i = min; i <= max; i++) {
                let betlist = res.data.betList;
                let total = 0;
                let winVal = 0;
                let lossVal = 0;
                if (res.data.userRole !== 4) {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.diff > i && bets.price <= i) {
                                winVal = winVal + (((bets.win) * (bets.apl) / 100));
                            } else if (bets.diff <= i || bets.price > i) {
                                lossVal = lossVal + (((bets.loss) * (bets.apl) / 100));
                            }
                        });
                        total = lossVal - winVal;
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                } else {
                    if (betlist !== undefined && betlist != null) {
                        // tslint:disable-next-line:only-arrow-functions
                        betlist.forEach(function (bets) {
                            if (bets.diff > i && bets.price <= i) {
                                winVal = winVal + bets.win;
                            } else if (bets.diff <= i || bets.price > i) {
                                lossVal = lossVal + bets.loss;
                            }
                        });
                        total = winVal - lossVal;
                        dataReturn.push({ 'price': i, 'profitLoss': Math.round(total) });
                    }
                }
            }
            this.bookDataFancy = dataReturn;
        }
        this.spinner.hide();
    }

    getBookDataCasino(uid, mid, marketName) {
        // this.bookDataFancy = [];
        if (this.checkMarket(mid)) {
            this.spinner.show();
            this.marketName = marketName;
            const data = { userId: uid, marketId: mid };
            this.service.getBookDataCasino(data).subscribe((res) => this.onSuccessBookDataCasino(res));
        }
    }

    onSuccessBookDataCasino(res) {
        if (res.status === 1) {
            this.bookDataCasino = res.data;
        }
        this.spinner.hide();
    }


    getMenuSetting(uid, mid, name?) {
        this.spinner.show();
        this.slug = uid;
        this.type = name;
        this.service2.manageSession(mid).subscribe((res) => {
            this.mData = res;
            if (this.mData.status === 1) {
                this.spinner.hide();
                this.frm.patchValue(this.mData.data);
                $('.modal-msetting').modal('show');
            }
        })
    }

    createForm() {
        this.frm = this.formBuilder.group({
            max_odd_limit: ['', Validators.required],
            max_profit_limit: ['', Validators.required],
            max_stack: ['', Validators.required],
            min_stack: ['', Validators.required],
            bet_delay: ['', Validators.required],
            mid: [''],
            sid: [''],
            eid: ['']
        });
    }

    submitForm() {
        const data = this.frm.value;
        if (this.frm.valid) {
            this.service2.updateSession(data).subscribe((res) => this.onSuccess(res));
        }
    }

    onSuccess(res) {
        if (res.status === 1) {
            $('.modal-msetting').modal('hide');
            this.frm.reset();
        }
    }

    onCancel() {
        $('.modal-msetting').modal('hide');
        this.frm.reset();
    }

    get maxOddLmt() { return this.frm.get('max_odd_limit'); }
    get maxProfitLmt() { return this.frm.get('max_profit_limit'); }
    get maxStack() { return this.frm.get('max_stack'); }
    get minStack() { return this.frm.get('min_stack'); }
    get betDelay() { return this.frm.get('bet_delay'); }

}
