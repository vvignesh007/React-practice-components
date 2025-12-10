import React, { useState } from 'react'
import SampleChild from './sampleChild'
export default function SampleParent() {
    let [info,setInfo]=useState({
        trainername:"kishore",
        course:""
    });
    function recievedata(val){
        setInfo((obj)=>
        {
            return {...obj,course:val};
        })
    }
    return (
    <>
    <div className='container-fluid'>
        <div className='card'>
    <div className='row'>
        <div className='col-4 bg-black text-white text-center'>
            <h2>parent card</h2>
            <p>{info.trainername}</p>
            <p>{info.course}</p>
            <SampleChild tname={info.trainername} sendData={recievedata}></SampleChild>
        </div>
    </div>
    </div>
    </div>
    </>
  )
}
