import { useState } from "react";

export default function Product(){
    let [product,setProduct]=useState({
        id:101,
        name:'biriyani',
        price:299,
        rating:4.5,
        qty:1
    })
    let {name,price,rating,qty}=product;
    function Handleinc() {
    console.log("INC CLICKED!");
    setProduct(obj => ({ ...obj, qty: obj.qty + 1 }));
}
    function Handledec() {
    console.log("DEC CLICKED!");
    setProduct(obj => ({ ...obj, qty: obj.qty > 1 ? obj.qty - 1 : 1 }));
}
	return(
	<>
	<div>
        <div className="card">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card-header">
                        biriyani
                    </div>
                    <div className="card-body text-center">
                        <h2>{name}</h2>
                        <h3>&#8377;{price}</h3>
                        <h4>{rating}</h4>
                        <button className="btn btn-warning" onClick={Handledec}>-</button>
                        <span className="h3 p-2">{qty}</span>
                        <button className="btn btn-warning" onClick={Handleinc}>+</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
      


	</>

)}