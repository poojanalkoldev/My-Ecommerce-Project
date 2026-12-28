import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';

const routes: Routes = [
 
  {
     path : "",
     redirectTo:'',
     pathMatch:'full',
    component : HomeComponent  
  },
  {
    path : "home",
    component : HomeComponent  
  },
  {
     path : "products", //http://localhost:4200/products
    loadChildren : () => import("./component/products/products.module").then(m => m.ProductsModule)
  },
  // {
  //   //  path : "users", //http://localhost:4200/users
  //   // loadChildren : () => import("./users/users.module").then(m => m.UsersModule)
  // },
  // {
  //   //  path : "fairs", //http://localhost:4200/fairs
  //   // loadChildren : () => import("./fairs/fairs.module").then(m => m.FairsModule)
  // },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
