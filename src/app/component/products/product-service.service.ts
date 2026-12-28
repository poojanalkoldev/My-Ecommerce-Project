import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { IProductResponse } from './product-model';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  constructor(private http: HttpClient) { }

  BaseUrl : string =environment.BaseUrl ;


getAllProducts(page: number, limit: number = 10) {
  return this.http.get<IProductResponse>(
    `${this.BaseUrl}/products?page=${page}&limit=${limit}`
  );
}


}
