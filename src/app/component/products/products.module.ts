import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { ProductDashboardComponent } from './product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './product-form/product-form.component';



@NgModule({
  declarations: [
    ProductDetailsComponent,
    ProductCardComponent,
    ProductFormComponent,
    ProductDashboardComponent,
  ],
  imports: [
    CommonModule
  ]
})
export class ProductsModule { }
