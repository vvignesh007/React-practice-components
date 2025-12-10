import { useState } from "react"


export default function Form() {
    let [usn,setUsn]=useState("");
    let [pwd,setPwd]=useState("");
    
    function handleusn(e){
    setUsn(e.target.value)
    }
    
    function handlepwd(e){
    setPwd(e.target.value)
    }
    function handlesubmit(e){
        e.preventDefault();
        let obj={usn,pwd};
        console.log(obj);
        setUsn("");
        setPwd("");
    }

  return (
   <>
   <section>
    <div>
    <div className="row">
        <div className="card">
        <div className="col-4 m-auto">
            {/* <div className="card-header">
            </div> */}
            <div className="card-body">
            <form onSubmit={handlesubmit}>
                <div>
                    <input type="text" placeholder="username" className="form-control" value={usn} onChange={handleusn}/>
                </div>
                <div>
                    <input type="password" placeholder="pass" className="form-control mt-1" value={pwd} onChange={handlepwd}/>
                </div>
                <div>
                    <input type="submit" className="btn btn-warning mt-1" />
                </div>
            </form>
            </div>
            {/* <div className="card-footer">
               
            </div> */}
        </div>

    </div>
                </div>
    </div>

   </section>
   </>
  )
}
