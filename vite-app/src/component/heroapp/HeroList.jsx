import React, { useState } from 'react'
import Heroinfo from '../../utils/Heroinfo';

let data=Heroinfo();
export default function HeroList({sendData}) {
  let [list,setList]=useState(data);
  return (
    <>
        <section className='container-fluid'>
            <div className='row'>
                <div className='col'>
                    <table className='table text-center bg-warning'>
                        <thead className='table-warning'>
                            <tr>
                                <th>id</th>
                                <th>name</th>
                                <th>movies</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.map((data)=>
                                {
                                    let {id,name,movies}=data;
                                 return(   <tr key={id} onClick={()=>(sendData(data))}>
                                        <td>{id}</td>
                                        <td>{name}</td>
                                        <td>{movies}</td>
                                    </tr>)
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>

        </section>
    </>
  )
}
