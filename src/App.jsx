// import { useState } from "react";
// import Home from "./Home";
// import studentContex from "./studentContex";




// function App(){

//   let [username,setusername]=useState("siddharth");
//   return(
// <>

//   <studentContex.Provider value={username}>
//   <Home uname={username}/>  
//   </studentContex.Provider>
// </>
//   )
  
// }

// export default App;

import { useReducer } from "react";

function App(){
  let initalState={count : 0}
  let[State,dispatch]=useReducer(myfun,initalState);

  function myfun(State,action){
    switch(action.type){
      case "incr":
        return {count: State.count + 1}
      
        case "decr":
        return {count: State.count - 1}

        case "reset":
        return initalState
      default:
        return State;
    }
  }
  return(
<>
<h1>{State.count}</h1>
<button onClick={()=>dispatch({type : "incr"})}>increase</button>
<button onClick={()=>dispatch({type : "decr"})}>decrease</button>
<button onClick={()=>dispatch({type : "reset"})}>reset</button>
</>
  )
  
}

export default App;

