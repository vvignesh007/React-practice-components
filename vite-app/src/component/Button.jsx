function Button(){
    function handleclick(){
        console.log("clicked button")
        
    }
    function handlegreet(params) {
        console.log(params)
    }
    return(
        <>
        <h1>Event handling</h1>
        <button onClick={handleclick}>clickhere</button>
        <button onClick={()=>handlegreet('sangavi maam')}>greet</button>
        </>
    )
}
export default Button;