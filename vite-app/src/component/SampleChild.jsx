import React, { useState } from 'react'

export default function SampleChild({tname,sendData}) {
    let [info,setInfo]=useState({
        course:"MERN"
    });
   function handleclick(val) 
{
    sendData(val);
}
    return (
    <>
     <div className='container-fluid'>
            <div className='card'>
        <div className='row'>
            <div className='col-4 bg-black text-white text-center'>
                <h2>child card</h2>
                <p>parent data:{tname}</p>
                <p>{info.course}</p>
                <button className='btn btn-light' onClick={()=>{handleclick(info.course)}}>click</button>
            </div>
        </div>
        </div>
        </div>
    </>
  )
}
