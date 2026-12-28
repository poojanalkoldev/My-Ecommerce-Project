import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './component/navbar/navbar.component';import { HomeComponent } from './component/home/home.component';

import { ProductDetailsComponent } from './component/products/product-details/product-details.component';
import { ProductCardComponent } from './component/products/product-card/product-card.component';
import { ProductFormComponent } from './component/products/product-form/product-form.component';
import { ProductDashboardComponent } from './component/products/product-dashboard/product-dashboard.component';
import { UserDashboardComponent } from './component/users/user-dashboard/user-dashboard.component';
import { UsersDetailsComponent } from './component/users/users-details/users-details.component';
import { UsersFormComponent } from './component/users/users-form/users-form.component';
import { UsersLoginComponent } from './component/users/users-login/users-login.component';
import { ProductsModule } from './component/products/products.module';

@NgModule({
  declarations: [
        AppComponent,
        NavbarComponent,
        HomeComponent,
         UserDashboardComponent,
         UsersDetailsComponent,
         UsersFormComponent,
         UsersLoginComponent,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ProductsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
