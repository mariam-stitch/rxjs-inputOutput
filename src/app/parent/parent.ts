import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Child } from "../child/child";
import { ProductService } from '../services/product-service';
import { products } from '../models/products.interface';
import { catchError, of, Subject, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements OnInit, OnDestroy {
  private service = inject(ProductService);

  public products: products[] = [];
  public hasError: boolean = false;

  private destroyed$ = new Subject<void>();
  
  ngOnInit(): void {
    this.service
      .getProducts()
      .pipe(
        takeUntil(this.destroyed$),
        tap((data) => {
          this.products = data;
        }),
        catchError(() => {
          this.hasError = true;
          return of([]);
        })
      )
      .subscribe();
  }

  DoClicked(product: products) {
    console.log('Clicked product:', product);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
