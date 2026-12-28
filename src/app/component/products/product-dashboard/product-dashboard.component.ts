
import { Component, OnInit, HostListener } from '@angular/core';
import { ProductServiceService } from '../product-service.service';
import { IProduct } from '../product-model';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  products: IProduct[] = [];

  loading: boolean = false;
  errorMessage: string = '';

  // Pagination variables
  currentPage: number = 1;
  limit: number = 10;
  hasNextPage: boolean = true;

  constructor(
    private productService: ProductServiceService
  ) { }

  ngOnInit(): void {
    this.getAllProducts();
  }

  // Get products from API
  getAllProducts(): void {

    // Stop duplicate API calls
    if (this.loading || !this.hasNextPage) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.productService.getAllProducts(this.currentPage, this.limit)
      .subscribe({

        next: (res: any) => {

          // Append new products instead of replacing old products
          this.products = [...this.products, ...res.data];

          // Check whether next page is available
          this.hasNextPage = res.pagination.hasNextPage;

          // Move to next page after successful response
          this.currentPage++;

          this.loading = false;

          console.log(this.products);
        },

        error: (err) => {
          console.log(err);
          this.errorMessage = 'Unable to load products.';
          this.loading = false;
        }

      });
  }

  // Detect window scrolling
  @HostListener('window:scroll', [])
  onWindowScroll(): void {

    const scrollPosition = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;

    // Load next page when user reaches near the bottom
    if (scrollPosition >= pageHeight - 200) {
      this.getAllProducts();
    }
  }

  // Retry API if it fails
  retryLoading(): void {
    this.getAllProducts();
  }

}
