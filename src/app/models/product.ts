export interface Iproduct{
     id: string;
    pname: string;
    pstatus: 'Available'|'Delivered'|'Shipped';
    canReturn: 0|1;
}

export interface IresProd{
    msg:string;
    data:Iproduct;
}