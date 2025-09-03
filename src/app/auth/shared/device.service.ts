import {Injectable} from "@angular/core";
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import {AppConfig} from "../../../environments/environment";
import {AddDevice} from "./models/models";
import {DeviceAddResponse} from "./models/DeviceAddResponse";

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  baseUrl = AppConfig.base_url;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    }),
    observe: 'response' as 'body'
  };
  httpOptionsForTextResponse = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    }),
    observe: 'response' as 'body',
    responseType: 'text' as 'json'

  };

  constructor(private http: HttpClient) {
  }

  deviceList(): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'device/list';
    return this.http.get<HttpResponse<Response>>(url, this.httpOptions);
  }


  editDevice(device): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'device/edit';
    return this.http.post<HttpResponse<Response>>(url, device, this.httpOptions);
  }

  /**
   * {
     "deviceName": "Android 6",
     "deviceType": "Android",
     "udid": "123"
     }
   * */
  addDevice(device: AddDevice): Observable<HttpResponse<DeviceAddResponse>> {
    let url = this.baseUrl + 'device/add';
    return this.http.post<HttpResponse<DeviceAddResponse>>(url, device, this.httpOptions);
  }

  verifyDevice(): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'device/verifyDevice';
    return this.http.get<HttpResponse<Response>>(url, this.httpOptionsForTextResponse);
  }


  deleteDevice(deviceID): Observable<HttpResponse<Response>> {
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: deviceID,
      observe: 'response' as 'body',
      responseType: 'text' as 'json'
    };
    let url = this.baseUrl + 'device/delete';
    return this.http.delete<HttpResponse<Response>>(url, options);
  }
}

