import { NgModule } from "@angular/core";
import { Route, RouterModule, Routes } from "@angular/router";
import { ProductDashboardComponent } from "./product-dashboard/product-dashboard.component";

const routes: Routes = [
{
    path:'',
    pathMatch:'full',
    component:ProductDashboardComponent
},
]


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }