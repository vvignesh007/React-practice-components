import React,{useState} from 'react';
import './../component/Navbar'
export default function Counter(){
    let [count,setCount]=useState(0);
    function handleClick(){
        setCount(count+1);
    }
    return(
        <>
        <section className='container-fluid' mt4>
            <div className='row'>
                <div className='col-4 m-auto'>
                    <div className='card mt-2'>
                        <div className='card-header bg-color' >
                        <h2>Counter app</h2>
                        </div>
                    </div>
                    <div className='card'>
                        <div className='card-header' >
                        <h2>Counter:-{count}</h2>
                        <button className='btn' onClick={handleClick}>click here</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}