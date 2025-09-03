import {Injectable} from "@angular/core";
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import {AppConfig} from "../../../environments/environment";
import {Application, ApplicationList} from "./models/ApplicationList";

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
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

  applicationList(): Observable<HttpResponse<ApplicationList>> {
    let url = this.baseUrl + 'application/list';
    return this.http.get<HttpResponse<ApplicationList>>(url, this.httpOptions);
  }

  assignApplicationToUser(application: Application): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'application/assignApplicationToUser';
    return this.http.post<HttpResponse<Response>>(url, application, this.httpOptionsForTextResponse);
  }

  unAssignApplicationFromUser(application: Application): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'application/unAssignApplicationFromUser';
    return this.http.post<HttpResponse<Response>>(url, application, this.httpOptionsForTextResponse);
  }
}

