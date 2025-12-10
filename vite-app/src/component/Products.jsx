import { useState } from "react";
import mango from './../assets/mango.png';
import flag from './../assets/flag.png';
import lotus from './../assets/lotus.png';
import './Navbar.css';

export default function Products(){
    let data=[
        {
            id:101,
            image:mango,
            name:'mango',
            price:200,
            qty:0,
            available:8
        },
        {
            id:102,
            image:lotus,
            name:'Lotus',
            price:100,
            qty:0,
            available:0
        },
        {
            id:103,
            image:flag,
            name:'Flag',
            price:300,
            qty:0,
            available:12
        }
    ]

    let [items,setItem]=useState(data);
    let [login,setlogin]=useState(false);
    function handledec(id){
        let updtarr=items.map((item)=>
        {
            if(item.id==id) return {...item,qty:(item.qty>0)?item.qty-1:0};
            else return item;
        });
        setItem(updtarr);
    }
    function handleinc(id){
       let updtarr= items.map((item)=>
        {
            if(item.id===id) return {...item,qty:item.qty+1};
            else return item;
        });
         setItem(updtarr);
    }
    function updateprice(){
        let totalprice=0;
        for(let item of items){
            totalprice=totalprice+(item.qty*item.price);
        }
        return totalprice;
    }
    function handleclick(){
        
        setlogin((login)=>!login)
    }
    
    return (
        <>
        <section>
            <nav class="navbar navbar-expand-lg bg-body-tertiary bg-color">
            Home
        <button className="btn" onClick={handleclick}>{
            login?"logout":"login"
            }</button>
        </nav>
        </section>
        {
         login && <section>
            <table className="table">
                <thead><tr>
                    <td>Id</td>
                    <td>Image</td>
                    <td>Name</td>
                    <td>Price</td>
                    <td>Qty</td>
                    <td>available</td>
                    <td>Total price</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        items.map((item)=>{
                    let {id,image,name,price,qty,available}=item;
                        
                    return( <tr key={id}>
                    <td>{id}</td>
                    <td>
                        <img src={image} alt="" width={50} height={30} />
                    </td>
                    <td>{name}</td>
                    <td>&#8377;{price}</td>
                    <td>
                        <button className="btn btn-warning me-1"onClick={()=>{handledec(id)}}>-</button>
                        <span className="p-1">{qty}</span>
                        <button className="btn btn-warning"onClick={()=>{handleinc(id)}}>+</button>
                    </td>
                    <td>
                       {
                        available>11 && <h6 className="">In stock</h6>
                       }
                       {
                        (available>5 && available<11) && <h6 className="">All most end</h6>
                       }
                       {
                        (available>=0 && available<5) && <h6 className="">out of stock</h6>
                       }
                    </td>
                    <td>
                        &#8377;{price*qty}.00
                    </td>
                    </tr>)
                    })   
                }
                <tr>
                <td colSpan={5}></td>
                <td>Grand Total</td>
                <td className="text-primary">&#8377;{updateprice()}.00</td>
                </tr>
                </tbody>
            </table>
        </section>
}
        </>
    )
}
