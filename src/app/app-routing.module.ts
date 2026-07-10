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
import { AuthGaurd } from "./service/auth.gaurd";
import { UserRoleGaurd } from "./service/userRole.gaurd";
import { CandeactiveGuard } from "./service/candeactive.guard";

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
        component: HomeComponent,
        title: 'Home',
        canActivate: [AuthGaurd,UserRoleGaurd],
        data:{
            userRole:['admin','buyer','superAdmin']
        }
    },
    {
        path: 'users',
        component: UsersComponent,
        title: 'users',
        canActivate:[AuthGaurd,UserRoleGaurd],
        // canActivateChild: [AuthGaurd],
         data:{
            userRole:['admin','superAdmin']
        },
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
                component: UserFormComponent,
                canDeactivate:[CandeactiveGuard]
            }]
    },

    {
        path: 'products',
        component: ProductDashboardComponent,
        title: 'products',
        canActivate: [AuthGaurd,UserRoleGaurd],
         data:{
            userRole:['admin','buyer','superAdmin']
        },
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
                component: ProductFormComponent,
                canDeactivate:[CandeactiveGuard]
            }
        ]
    },

    {
        path: 'fairs',
        component: FairsComponent,
        title: 'fairs',
         data:{
            userRole:['superAdmin']
        },
        canActivate: [AuthGaurd,UserRoleGaurd]
    },
    {
        path: 'page-not-found',
        component: PageNotFoundComponent,
        title: 'page-not-found',

        data: {
            msg: `Page not found using Static data!!!!`
        }
    },

    {
        path: '**',
        redirectTo: 'page-not-found'
    }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {

}