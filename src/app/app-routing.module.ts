import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./component/home/home/home.component";
import { UsersComponent } from "./component/users/users/users.component";
import { FairsComponent } from "./component/fairs/fairs/fairs.component";
import { ProductDashboardComponent } from "./component/product/product-dashboard/product-dashboard.component";
import { SingleProductComponent } from "./component/product/single-product/single-product.component";
import { ProductFormComponent } from "./component/product/product-form/product-form.component";
import { UserFormComponent } from "./component/users/user-form/user-form.component";
import { UserDetailsComponent } from "./component/users/user-details/user-details.component";
import { PageNotFoundComponent } from "./component/page-not-found/page-not-found.component";
import { AuthComponent } from "./component/auth/auth.component";

const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        component: AuthComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'users',
        component: UsersComponent,
        children: [
            {
                path: 'addUser',
                component: UserFormComponent
            },
            {
                path: ':userId',
                component: UserDetailsComponent
            },
            {
                path: ':userId/edit',
                component: UserFormComponent
            }]
    },

    {
        path: 'products',
        component: ProductDashboardComponent,
        children: [
            {
                path: 'addProduct',
                component: ProductFormComponent
            },
            {
                path: ':id',
                component: SingleProductComponent
            },
            {
                path: ':id/edit',
                component: ProductFormComponent
            }
        ]
    },

    {
        path: 'fairs',
        component: FairsComponent
    },
    {
        path: '**', //any path
        component: PageNotFoundComponent
    }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {

}