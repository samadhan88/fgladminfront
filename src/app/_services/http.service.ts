import {Injectable} from '@angular/core';
// import { Headers, Http, Response, RequestOptions, URLSearchParams } from '@angular/http';
import {HttpHeaders, HttpClient, HttpResponse, HttpInterceptor, HttpParams} from '@angular/common/http';
import {Observable, Scheduler, TimeoutError, SchedulerLike, ObservableInput, observable, throwError} from 'rxjs';
import {AuthIdentityService, User} from './auth-identity.service';
import {map, catchError, tap, timeout, timeoutWith, delay} from 'rxjs/operators';

import * as CryptoJS from 'crypto-js';
import {Router} from '@angular/router';
import {ToastrService} from './toastr.service';
import { environment } from 'src/environments/environment';

declare var $, toastr;

export class HttpRequestProcessDisplay {
  loader: boolean;
  loaderMessage: string;
  responseMessage: boolean;
}

export class HttpRequestModel {
  header: string;
  url: string;
  method: string;
  params: any;
  body: any;
  headersContentType?: any;
}

export class RequestOption {
  header: string;
  url: string;
  method: string;
  params: any;
  body: any;
  headers: any;
  headersContentType?: any;
}

@Injectable()
export class HttpService {
  enableEncryption: string = 'false';
  orignalHash: string = '';
  public asList: string;

    private CryptoJSAesJson = {
        stringify: function (cipherParams) {
            var j = {ct: cipherParams.ciphertext.toString(CryptoJS.enc.Base64)};
            if (cipherParams.iv) j['iv'] = cipherParams.iv.toString();
            if (cipherParams.salt) j['s'] = cipherParams.salt.toString();
            return JSON.stringify(j);
        },
        parse: function (jsonStr) {
            var j = JSON.parse(jsonStr);
            var cipherParams = CryptoJS.lib.CipherParams.create({ciphertext: CryptoJS.enc.Base64.parse(j.ct)});
            if (j.iv) cipherParams.iv = CryptoJS.enc.Hex.parse(j.iv)
            if (j.s) cipherParams.salt = CryptoJS.enc.Hex.parse(j.s)
            return cipherParams;
        }
    }

    /* Operator Id */
      operatorId = 10002; 

  
    //  operatorId = 10001;            // fgl default-theme
    //  operatorId = 10002;            // j9exch theme-01
    //  operatorId = 10003;            // happyexch theme-02
    //  operatorId = 10004;            // leo99exch theme-05
    //  operatorId = 10005;            // casino king theme-05
     //  operatorId = 10006;            // betking default-theme
     //  operatorId = 10007;            // winplay theme-03
     //  operatorId = 10008;            // Kricbet- theme-02
    //  operatorId = 10009;            // sunexch365- theme-05

  

  /* Live URL */
    // baseUrl = 'https://api2.royalhub.io/api/';          //live
    // nodeUrl =  'https://royalhub.io:8443/m/';           //live - odds

    // Dev URL
     baseUrl =  environment.baseUrl;   
    nodeUrl = environment.nodeUrl;                        
     base1Url =  environment.base1Url;
    // baseUrl = 'http://65.0.199.160/DevLiveLineAdmin/public/api/';
    // base1Url = 'http://65.0.199.160/DevRoyalhubClient/public/api/';
    // nodeUrl = ' http://65.0.164.97:3000/app/';



    // For production
  


    //baseUrl= 'https://adminapi.ak9.live/api/';
    //base1Url='https://adminapi.ak9.live/api/';
     //base2Url='https://api.fancybet.io/api/fancy/'; 
     //nodeUrl ='https://odds.fancybet.io:4111/app/';
     //nodeUrl ='https://odds8443.ak9.live/';
  // baseUrl = 'http://65.0.199.160/FancyFairAdmin/public/api/';
  // base1Url = 'http://65.0.199.160/DevRoyalhubClient/public/api/';
  // base2Url = 'http://65.0.199.160/DevRoyalhubClient/public/api/';
  // nodeUrl = ' http://65.0.164.97:3000/m/';
    

  /* Live URL */
    // build command
    // node ./replace.build.js && ng build --prod --aot=true --output-hashing=all && node ./versioning.build.js

  display: HttpRequestProcessDisplay;

  constructor(private http: HttpClient, private router: Router, private _toastr: ToastrService) {
    window[ 'operatorId' ] = this.operatorId;
    window[ 'themeName' ] = 'default'; // default, 1, 2, 3, 4, 5
  }

  /**
   * Before any Request.
   */
  private beforeRequest(): void {
    if (this.display.loader) {
      var message = 'Please Wait...';

      if (this.display.loaderMessage !== '') {
        message = this.display.loaderMessage;
      }

    }
  }

  /**
   * After any request.
   */
  private afterRequest(): void {
    if (this.display.loader) {
      //  mApp.unblockPage();
    }
  }

  private generateRandom(length) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

  private generateHash() {
    // const time = moment().format();
    const time = new Date().getTime();
    let resData = this.generateRandom(6);
    resData += time;
    this.orignalHash = resData;
    // console.log('signature', resData);
    const secretKeyBytes = '$omemeta$alt';
    const signatureBytes = CryptoJS.HmacSHA256(resData, secretKeyBytes);
    const signatureBase64String = CryptoJS.enc.Base64.stringify(signatureBytes);
    //  console.log('signatureBase64', signatureBase64String);
    return signatureBase64String;

  }

  /**
   * Request options.
   * @param options
   * @returns {RequestOptionsArgs}
   */
  private requestOptions(httpRequest: HttpRequestModel, options?: RequestOption): RequestOption {
    let rData = httpRequest.body;


    let headers = {
      'Cache-Control': 'no-cache, no-store',
      'encryption': this.enableEncryption,
      //'Content-Type': 'application/json',
      //'Content-Type':'multipart/form-data; boundary=----WebKitFormBoundaryjEu12BBJVBFwHciI',
      // 'language': cLang,
      // 'apiversion': '2.0',
      'platform': 'web',
          hash: this.generateHash(),
          apiversion: '1.0.0'
    };

    let fileheaders = {
      'Content-Type':'multipart/form-data',
      'Cache-Control': 'no-cache, no-store',
      'encryption': this.enableEncryption,
      // 'language': cLang,
      // 'apiversion': '2.0',
    };

    options = new RequestOption();

    if (httpRequest.header === 'Auth') {
      try {
        let auth = new AuthIdentityService();

        if (auth.isLoggedIn()) {
          let user = auth.getIdentity();
          headers['Authorization'] = 'Bearer ' + user.token;
        }else {
          auth.logOut(this.router);
          // this._toastr.error('Your Session has been expired, please login again.', 'Logout');
        }
      } catch (e) {

      }

    } else {

    }

    let body = {};
    if (this.enableEncryption === 'true') {
      body = {data: this.encryptData(rData)};
    } else {
      body = rData;
    }
    options.body = body;
    options.params = httpRequest.params;
    options.method = httpRequest.method;
    options.headers = new HttpHeaders(headers);

    return options;
  }


  private encryptData(rData) {

      // tslint:disable-next-line:max-line-length
      const encrypted = CryptoJS.AES.encrypt(JSON.stringify(rData), "ca0761c0b720b9ce1c93183d8f03d854", {format: this.CryptoJSAesJson}).toString();
    //   const key = CryptoJS.enc.Utf8.parse('ca0761c0b720b9ce1c93183d8f03d854');
    // const iv = CryptoJS.enc.Utf8.parse('9c3243c35e6cb118');
    // const data = JSON.stringify(rData);
    // const options = {keySize: 128 / 8, iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7};
    // const encrypted = CryptoJS.AES.encrypt(data, key, options);
    //
    // return encrypted.toString();
      return encrypted;
  }

themeDefaultSetting(theme) {
    switch (theme) {
      case 1:
        return {
          assetsUrl: 'assets/images/',
          uploadsUrl: '',
          systemname: 'Welcome Admin',
          operatorId: '1',
          system_key: 'skysportkMDIJiLCPC',
          //logo: 'assets/images/FancyFair.png',
          //favIcon: 'assets/images/fav-icon.ico',
          logo: 'assets/img/AK9Logo_1.png',
          //  logo: 'assets/img/akbets.png',
           logo_small: 'assets/img/akbets-icon.ico',
           favIcon: 'assets/img/akbets-icon.ico',
           theme_id: '1',
        };
        break;

      

        case 10001:
        return {
          assetsUrl: 'assets/images/',
          uploadsUrl: '',
          operatorId: '10001',
          system_key: 'fglliveW0VyetUdNu',
          logo: 'assets/img/fgl.png',
          logo_small: 'assets/img/fglfavi.png',
          favIcon: 'assets/img/fglfavi.png',
          theme_id: '1',
          systemname: 'Welcome Admin',
          isActiveSYS: -1,
          systemInActiveMsg: '',
          primaryColor: '#3d8367',
          themeClass: 'operator-id-1',
          apkdownloadLink: '/download/Fortune-Games-Live.apk',
          downloadTag: 'Fortune-Games-Live'
        };
        break;


        case 10002:
          return {
            assetsUrl: 'assets/images/',
            uploadsUrl: '',
            operatorId: '10002',
            system_key: 'BLgQD4l55RFG',
            logo: 'assets/img/new/J9Exch.png',
            logo_small: 'assets/img/new/j9exch.ico',
            favIcon: 'assets/img/new/j9exch.ico',
            theme_id: '1',
            systemname: 'Welcome Admin',
            isActiveSYS: -1,
            systemInActiveMsg: '',
            primaryColor: '#3d8367',
            themeClass: 'operator-id-1',
            apkdownloadLink: '/download/Fortune-Games-Live.apk',
            downloadTag: 'J9Exch'
          };
          break;


          case 10003:
          return {
            assetsUrl: 'assets/images/',
            uploadsUrl: '',
            operatorId: '10003',
            system_key: 'CfF5UTLc6t',
            logo: 'assets/img/new/happy.png',
            logo_small: 'assets/img/new/happy.ico',
            favIcon: 'assets/img/new/happy.ico',
            theme_id: '1',
            systemname: 'Welcome Admin',
            isActiveSYS: -1,
            systemInActiveMsg: '',
            primaryColor: '#3d8367',
            themeClass: 'operator-id-1',
            apkdownloadLink: '/download/Fortune-Games-Live.apk',
            downloadTag: 'happyexch'
          };
          break;
      
          case 10004:
            return {
              assetsUrl: 'assets/images/',
              uploadsUrl: '',
              operatorId: '10004',
              system_key: 'FD0SxX72jn',
              logo: 'assets/img/new/leo99exch.png',
              logo_small: 'assets/img/new/leo.ico',
              favIcon: 'assets/img/new/leo.ico',
              theme_id: '1',
              systemname: 'Welcome Admin',
              isActiveSYS: -1,
              systemInActiveMsg: '',
              primaryColor: '#3d8367',
              themeClass: 'operator-id-1',
              apkdownloadLink: '/download/Fortune-Games-Live.apk',
              downloadTag: 'leo99exch'
            };
            break;

            case 10005:
              return {
                assetsUrl: 'assets/images/',
                uploadsUrl: '',
                operatorId: '10005',
                system_key: 'Z0DE7jcgPw',
                logo: 'assets/img/new/cklogo.png',
                logo_small: 'assets/img/new/ckicon.ico',
                favIcon: 'assets/img/new/ckicon.ico',
                theme_id: '1',
                systemname: 'Welcome Admin',
                isActiveSYS: -1,
                systemInActiveMsg: '',
                primaryColor: '#3d8367',
                themeClass: 'operator-id-1',
                apkdownloadLink: '/download/Fortune-Games-Live.apk',
                downloadTag: 'casino king'
              };
              break;

              case 10006:
                return {
                  assetsUrl: 'assets/images/',
                  uploadsUrl: '',
                  operatorId: '10006',
                  system_key: 'Wb1Uvrd6C6',
                  logo: 'assets/img/BetKing-logoWBG.png',
                  logo_small: 'assets/img/Betking.ico',
                  favIcon: 'assets/img/Betking.ico',
                  theme_id: '1',
                  systemname: 'Welcome Admin',
                  isActiveSYS: -1,
                  systemInActiveMsg: '',
                  primaryColor: '#3d8367',
                  themeClass: 'operator-id-1',
                  apkdownloadLink: '/download/Fortune-Games-Live.apk',
                  downloadTag: 'Fortune-Games-Live'
                };
                break;
        
                case 10007:
              return {
                assetsUrl: 'assets/images/',
                uploadsUrl: '',
                operatorId: '10007',
                system_key: 'hgAf57aZbPXX6Va',
                logo: 'assets/img/new/win-logo.gif',
                logo_small: 'assets/img/new/winplay-icon.ico',
                favIcon: 'assets/img/new/winplay-icon.ico',
                theme_id: '1',
                systemname: 'Welcome Admin',
                isActiveSYS: -1,
                systemInActiveMsg: '',
                primaryColor: '#3d8367',
                themeClass: 'operator-id-1',
                apkdownloadLink: '/download/Fortune-Games-Live.apk',
                downloadTag: 'Winplay'
              };
              break;

              case 10008:
              return {
                assetsUrl: 'assets/images/',
                uploadsUrl: '',
                operatorId: '10008',
                system_key: 'kTm5z9xxPZ4pGTS',
                logo: 'assets/img/new/Kricbet-logo.png',
                logo_small: 'assets/img/new/Kricbet-ico.ico',
                favIcon: 'assets/img/new/Kricbet-ico.ico',
                theme_id: '1',
                systemname: 'Welcome Admin',
                isActiveSYS: -1,
                systemInActiveMsg: '',
                primaryColor: '#3d8367',
                themeClass: 'operator-id-1',
                apkdownloadLink: '/download/Fortune-Games-Live.apk',
                downloadTag: 'Kricbet'
              };
              break;

              case 10009:
                return {
                  assetsUrl: 'assets/images/',
                  uploadsUrl: '',
                  operatorId: '10009',
                  system_key: 'Wbb4bTrbaA',
                  logo: 'assets/img/new/sunexchlogo.png',
                  logo_small: 'assets/img/new/sunexchfavi.ico',
                  favIcon: 'assets/img/new/sunexchfavi.ico',
                  theme_id: '1',
                  systemname: 'Welcome Admin',
                  isActiveSYS: -1,
                  systemInActiveMsg: '',
                  primaryColor: '#3d8367',
                  themeClass: 'operator-id-1',
                  apkdownloadLink: '/download/Fortune-Games-Live.apk',
                  downloadTag: 'sunexch365'
                };
                break;


                 
    }
  }


  init(httpRequest: HttpRequestModel, display: HttpRequestProcessDisplay): Observable<any> {
    this.display = display;
    let options = this.requestOptions(httpRequest);
        //console.log('Inside http service value of url is:' + JSON.stringify(this.baseUrl + httpRequest.url));
    if (httpRequest.body !== undefined && httpRequest.body.status !== undefined && httpRequest.body.status === true) {
      httpRequest.body = '';
      return this.request(httpRequest.url, options);
    }
    return this.request(this.baseUrl + httpRequest.url, options);
  }
  


  initList(httpRequest: HttpRequestModel, display: HttpRequestProcessDisplay): Observable<any> {
    this.display = display;
    let options = this.requestOptions(httpRequest);

    if (httpRequest.body !== undefined && httpRequest.body.status !== undefined && httpRequest.body.status === true) {
      httpRequest.body = '';
      return this.request(httpRequest.url, options);
    }
    return this.request(this.base1Url + httpRequest.url, options);
  }

  stringEncryption(data: any) {
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    var encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key, {
      iv: iv,
      padding: CryptoJS.pad.ZeroPadding,
    }).toString();
    return encrypted;
  }
  stringDecryption(data: any) {
    //console.log('Inside stringDecryption value of data is:' + data);
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    let decrypted = CryptoJS.AES.decrypt(data, key, {
      iv: iv,
      padding: CryptoJS.pad.ZeroPadding,
    }).toString(CryptoJS.enc.Utf8);
    this.asList = this.cleanString(decrypted);
    //console.log('Inside stringDecryption value of this.asList is:' + this.asList);
    const obj = JSON.parse(this.asList);
    //console.log('Inside stringDecryption value of obj is:' + JSON.stringify(obj));
    return obj;
  }
  cleanString(input:any) {
    //console.log('Inside cleanString value of input is:' + input);
    var output = '';
    for (var i = 0; i < input.length; i++) {
      if (input.charCodeAt(i) <= 127 && input.charCodeAt(i) > 16) {
        output += input.charAt(i);
        // console.log('I:'+ i +' input[i]:'+ input[i] + ' input.charCodeAt(i):' + input.charCodeAt(i));
      }
    }
    return output;
  }

  initNode(httpRequest: HttpRequestModel, display: HttpRequestProcessDisplay): Observable<any> {
    this.display = display;
    let options = this.requestOptions(httpRequest);

    if (httpRequest.body !== undefined && httpRequest.body.status !== undefined && httpRequest.body.status === true) {
      httpRequest.body = '';
      return this.request(httpRequest.url, options);
    }
    return this.request(this.nodeUrl + httpRequest.url, options);
  }
  /*initMin(httpRequest: HttpRequestModel, display: HttpRequestProcessDisplay): Observable<any> {
    this.display = display;
    let options = this.requestOptions(httpRequest);

    if (httpRequest.body !== undefined && httpRequest.body.status !== undefined && httpRequest.body.status === true) {
      httpRequest.body = '';
      return this.request(httpRequest.url, options);
    }
    return this.request(this.base2Url + httpRequest.url, options);
  }*/

  initOther(httpRequest: HttpRequestModel, display: HttpRequestProcessDisplay): Observable<any> {
    this.display = display;
    let options = this.requestOptions(httpRequest);

    if (httpRequest.body !== undefined && httpRequest.body.status !== undefined && httpRequest.body.status === true) {
      httpRequest.body = '';
      return this.request(httpRequest.url, options);
    }
    return this.request(httpRequest.url, options);
  }

  request(url: string, option: RequestOption): Observable<any> {
    this.beforeRequest();
    let timeOutVal = 60000;
    if ( url.includes('account-statement-month') ) {
      timeOutVal = 120000;
    }
 
    return this.http.request(option.method, url, option)       
      .pipe(
        timeout(timeOutVal),
        map((response: any) => this.mapResponse(response)),
        catchError((err: any, cught: any) => this.onCatch(err, cught)),
        tap(
          (res: any) => {
            return this.onSuccess(res);
          },
          (error: any) => {
            this.onError(error);
            console.error(error);
          }
        )
      );
  }

  private mapResponse(res: string): string {
    if (res['data'] !== undefined && this.enableEncryption === 'true') {
      res['data'] = this.decryptData(res['data']);
    }
    return res;
  }

  private onRequestTimeOut(): ObservableInput<{}> {

    return [new Observable((observable) => {
      return observable;
    })];
  }

  /*
   * onSuccess
   * @param res
   */

  private onSuccess(res: any) {
    this.afterRequest();
    //debugger;
    if (res['error'] !== undefined) {
      if (res['error']['httpStatus'] === 503) {
        let auth = new AuthIdentityService();
        auth.logOut(this.router);
        // this._toastr.error('Your Session has been expired, please login again.', 'Logout');
      }
    }

    if (res['status'] === 1) {
      if (this.display.responseMessage) {
        let msg = 'Success!';

        if (res["success"]["message"] != undefined) {
          msg = res["success"]["message"];
        }

        var content;
        if (res['error'] !== undefined && res['error']['message'] !== undefined) {
          this._toastr.error(res['error']['message'], 'Error');
        } else {
          console.log('Inside http service value msg is:' + JSON.stringify(msg));
          this._toastr.success(msg, 'success');
          
        }
      }
    } else if (res['api_status'] === 402 || res['code'] === 444) {
      let msg = 'Unauthorize Access!';
      if (res['error'] !== undefined && res['error']['message'] !== undefined) {
        msg = res['error']['message'];
      }
      let auth = new AuthIdentityService();
      auth.logOut(this.router);
      // this._toastr.error(msg, 'Unauthorize Access!');
    } else {
      let msg = 'Something went wrong!';
      if (res.error !== undefined) {
        msg = res.error.message;
      }
      if (this.display.responseMessage) {
        this._toastr.error(msg, 'Error');
      }
    }

    return res;
  }

  private decryptData(res: string): any {

      // tslint:disable-next-line:max-line-length
      const decrypted = JSON.parse(CryptoJS.AES.decrypt(res, "ca0761c0b720b9ce1c93183d8f03d854", {format: this.CryptoJSAesJson}).toString(CryptoJS.enc.Utf8));
      return decrypted;

    //   const key = CryptoJS.enc.Utf8.parse('ca0761c0b720b9ce1c93183d8f03d854');
    // const ivv = CryptoJS.enc.Utf8.parse('9c3243c35e6cb118');
    //
    // const decrypted = CryptoJS.AES.decrypt(res, key, {keySize: 128 / 8, iv: ivv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7});
    //
    // return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
  }

  private onCatch(error: any, caught: Observable<any>): Observable<any> {
   // debugger;
    this.afterRequest();
    return throwError(error);
  }

  /**
   * onError
   * @param error
   */
  private onError(error: any) {
    // In a real world app, you might use a remote logging infrastructure

    let errMsg: string;
   // debugger;
    if (error instanceof HttpResponse) {
      const body = error;
      const err = body.status === 2 ? body : JSON.stringify(body);

      // this.displayMessage('error', err);
      // $.notify(err, 'danger');

      return throwError(err);
    } else {
      errMsg = error.message ? error.message : error.toString();
    }

    // this.displayMessage('error', errMsg);
    // $.notify(errMsg, 'danger');

    return throwError(errMsg);
  }


}
