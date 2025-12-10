import React, { useState } from 'react'

export default function RegForm() {
   let[user,setUser]= useState({
        email:"",
        pass:"",
        city:"",
        desc:"",
        terms:false
    })
    let {email,pass,city,desc,terms}=user;
    
    function handlechange(e){
        setUser((user)=>{
            return {...user,[e.target.name]:e.target.value}
        })
    }
    function handlecheckbox(e){
        setUser((user)=>{
            return {...user,[e.target.name]:e.target.checked}
        })
    }
    function handlesubmit(e){
        e.preventDefault();
        console.log(user);
        setUser({
        email:"",
        pass:"",
        city:"",
        desc:"",
        terms:false
    }

        )
    }
  return (
    <>
    {/* <pre>{{
        email:{email},
        pass:{pass},
        city:{},
        desc:"",
        terms:{terms}}</pre> */}
   <section>
    <div>
    <div className="row">
        <div className="card">
        <div className="col-4 m-auto">
            <div className="card-body">
            <form onSubmit={handlesubmit} >
                <div>
                    <input type="text" placeholder="email" value={email} name="email" className="form-control mb-2" onChange={handlechange}/>
                </div>
                <div>
                    <input type="password" placeholder="pass" value={pass}  name="pass" className="form-control mb-2" onChange={handlechange}/>
                </div>
                <div>
                    <select className="form-control mb-2" value={city} name="city" onChange={handlechange}>
                        <option>
                            select city
                        </option>
                         <option>
                            blore
                        </option>
                         <option>
                            mlore
                        </option>
                         <option>
                            chennai
                        </option>
                    </select>
                     <div>
                     <textarea value={desc} name="desc" className="form-control mb-2" placeholder='Enter desc' onChange={handlechange} ></textarea>
                    </div>
                    <div>
                     <input type="checkbox" placeholder="" name="terms" value={terms} id="" onChange={handlecheckbox} /> terms and conditions
                    </div>
                </div>
                <div>
                    <input type="submit" className="btn btn-warning mt-1" />
                </div>
            </form>
            </div>
        </div>

    </div>
    </div>
    </div>

   </section>
   </>
  )
}
