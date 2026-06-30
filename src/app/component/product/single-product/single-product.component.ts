import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/service/product.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-single-product',
  templateUrl: './single-product.component.html',
  styleUrls: ['./single-product.component.scss']
})
export class SingleProductComponent implements OnInit {
  productId!: string;
  productObj!: Iproduct;

  constructor(private _route: ActivatedRoute,
    private _productserive: ProductService,
    private _matDialog:MatDialog,
    private _matsnackbar:SnackbarService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getProduct();
  }

  getProduct() {
    this._route.params.subscribe(parameter => {
      this.productId = parameter['id']!
          if (this.productId) {
      this._productserive.fetchproductById(this.productId).subscribe({
        next: data => {
          this.productObj = data;
        }
      })
    }
    });
    


  }

  Onremove() {
    let config=new MatDialogConfig();
    config.width='350px';
    config.disableClose=true;
    config.data='Are You sure?You want to Remove it!!'
    let getconfirm=this._matDialog.open(GetconfirmComponent,config);
    getconfirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this._productserive.onRemove(this.productId).subscribe({
            next:res=>{
              this._matsnackbar.openSnackbar(res.msg);
              this._router.navigate(['/products']);
            },
            error:err=>{
              this._matsnackbar.openSnackbar(err.msg);
            }
          })
        }
      }
    })
  }

}
