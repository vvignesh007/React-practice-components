import React, { useState } from 'react'
import HeroList from './HeroList'
import HeroInfo from './HeroInfo'

export default function HeroApp() {
  let [info,setInfo]=useState();
  function sendData(val){
    setInfo(()=>{
      
    })
  }
  return (
    <>
   
    <section>
    <div className='container-fluid mt-5'>
      <div className='row'>
        <div className='col-9'>
          <HeroList sendData={sendData}/>
        </div>
        <div className="col-3">
          <HeroInfo/>
        </div>
      </div>
    </div>
    </section>
     </>
  )
}
