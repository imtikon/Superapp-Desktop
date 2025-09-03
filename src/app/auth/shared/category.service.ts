import {Injectable} from "@angular/core";
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import {AppConfig} from "../../../environments/environment";
import {Application, ApplicationList} from "./models/ApplicationList";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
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

  categoryList(): Observable<HttpResponse<Response>> {
    let url = this.baseUrl + 'category/list';
    return this.http.get<HttpResponse<Response>>(url, this.httpOptions);
  }


}

