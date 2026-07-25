import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductDashboardComponent } from './component/product/product-dashboard/product-dashboard.component';
import { HomeComponent } from './component/home/home/home.component';
import { UsersComponent } from './component/users/users/users.component';
import { SingleProductComponent } from './component/product/single-product/single-product.component';
import { FairsComponent } from './component/fairs/fairs/fairs.component';
import { NavbarComponent } from './component/navbar/navbar/navbar.component';
import { AppRoutingModule } from './app-routing.module';
import { ProductFormComponent } from './component/product/product-form/product-form.component';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import {MatChipsModule} from '@angular/material/chips';

import { GetconfirmComponent } from './component/getconfirm/getconfirm.component';
import { UserFormComponent } from './component/users/user-form/user-form.component';
import { UserDetailsComponent } from './component/users/user-details/user-details.component';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';
import { AuthComponent } from './component/auth/auth.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerInterceptor } from './component/interceptor/spinner.interceptor';


@NgModule({
  declarations: [
    AppComponent,
    ProductDashboardComponent,
    HomeComponent,
    UsersComponent,
    SingleProductComponent,
    FairsComponent,
    NavbarComponent,
    ProductFormComponent,
    GetconfirmComponent,
    UserFormComponent,
    UserDetailsComponent,
    PageNotFoundComponent,
    AuthComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatProgressSpinnerModule
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass:SpinnerInterceptor,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
