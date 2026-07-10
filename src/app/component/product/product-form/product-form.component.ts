import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { IcanDeative } from 'src/app/models/canDeative';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/service/product.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit ,IcanDeative{
  isInEditMode:boolean=false;
productForm!:FormGroup;
productObj!:Iproduct;
productId!:string;

  constructor(private _productService:ProductService,
    private _matsnackbar:SnackbarService,
    private _router:Router,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.onEdit();
  }

  createForm(){
    this.productForm=new FormGroup({
      pname:new FormControl(null,[Validators.required]),
      pstatus:new FormControl('Available',[Validators.required]),
      canReturn:new FormControl(0,[Validators.required])
    })
  }

  onAddProduct(){
   if(this.productForm.invalid){
    this.productForm.markAllAsTouched()
   }else{
     let productObj:Iproduct={...this.productForm.getRawValue(),
      id:Date.now().toString()
    }
      this._productService.createProduct(productObj).subscribe({
        next:res=>{
          this._matsnackbar.openSnackbar(res.msg);
          this.productForm.reset();
          this._router.navigate(['products'])
        },
        error:err=>{
          this._matsnackbar.openSnackbar(err.msg);
        }
      })
   }
  }

  onEdit(){
     this.productId=this._routes.snapshot.paramMap.get('id')!
    if(this.productId){
      this.isInEditMode=true;
      this._productService.fetchproductById(this.productId).subscribe({
        next:res=>{
          this.productForm.patchValue(res);
        }
      })
    }
  }

  Onupdate(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched();
    }else{
      let updated_obj:Iproduct={
        ...this.productForm.getRawValue(),
        id:this.productId
      }
      this._productService.Onupdate(updated_obj).subscribe({
        next:data=>{
          this._matsnackbar.openSnackbar(data.msg);
          this.productForm.reset();
          this.isInEditMode=false;
          this._router.navigate(['products'])
        }
      })
    }
  }
  
  canDeactive(){
    //form dirty and isinEditmode=true
    if(this.productForm.dirty && this.isInEditMode){
      let getconfirm=confirm(`Are you sure ,You want to desacrad the changes?`);
      return getconfirm;
    }
    return true
  }
}
