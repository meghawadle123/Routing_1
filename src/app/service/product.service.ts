import { Injectable } from '@angular/core';
import { Iproduct, IresProd } from '../models/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productsArr:Array<Iproduct> = [
  {
    id: "P101",
    pname: "Laptop",
    pstatus: "Available",
    canReturn: 0
  },
 
  {
    id: "P103",
    pname: "Keyboard",
    pstatus: "Available",
    canReturn: 1
  },
  {
    id: "P104",
    pname: "Mouse",
    pstatus: "Delivered",
    canReturn: 0
  },
  {
    id: "P105",
    pname: "Monitor",
    pstatus: "Shipped",
    canReturn: 1
  }

];

  constructor() { }

  fetchAllProduct():Observable<Iproduct[]>{
    return of(this.productsArr)
  }

  fetchproductById(id:string):Observable<Iproduct>{
    let productObj=this.productsArr.find(t=>t.id===id)!
    return of(productObj)
  }

  createProduct(product:Iproduct):Observable<IresProd>{
    this.productsArr.push(product);
    return of({
      msg:`The new product with id ${product.id} is Added Succeesfully`,
      data:product
    })
  }

  Onupdate(product:Iproduct):Observable<IresProd>{
    let getindex=this.productsArr.findIndex(t=>t.id===product.id);
    this.productsArr[getindex]=product;
    return of({
      msg:'The data is updated Successfully!!!',
      data:product
    })
  }

  onRemove(id:string):Observable<IresProd>{
    let getindex=this.productsArr.findIndex(t=>t.id===id);
    let removeItem=this.productsArr.splice(getindex,1);
    return of({
      msg:`the new product with id ${removeItem[0].id} is removed succesfully!!!`,
      data:removeItem[0]
    })
  }
}
