import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { products } from '../models/products.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  public getProducts(): Observable<products[]> {
    return this.http.get<products[]>("https://restaurant.stepprojects.ge/api/Products/GetAll");
  }
}
