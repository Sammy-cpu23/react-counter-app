import { useState } from "react"
export  function Counter () {
      const [count, setCount] = useState(0) 

  function increase () {
    if(count >= 10) {
      alert("You cannot go above 10")
      return
    } 
    setCount(count + 1)
    console.log(count)
  }
  function decrease () {
    if(count <= 0) {
      alert("You can't go below zero")
      return
    }
    setCount(count - 1)
    console.log(count)
  }
    return (
    <>
<h1>{count}</h1>

     <div style={{backgroundColor : "white" , padding : 10 , display : "flex" , gap : 4}}>
      <button onClick={decrease}>Decrese</button>
      <button onClick={increase}>Increase</button>
     </div> 
    </>)
}