import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/service/product.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
ProductArr:Array<Iproduct>=[];
  constructor(private _productService:ProductService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.FetchAllData();
  }

  trackByfun(index:number,product:Iproduct){
    return product.id;
  }
  
  FetchAllData(){
    this._productService.fetchAllProduct().subscribe({
      next:data=>{
        this.ProductArr=data;
      },
      error:err=>{
        this._matsnackbar.openSnackbar('something went wrong')
      }
    })
  }

}
