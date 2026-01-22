import { useContext } from "react";
import studentContex from "./studentContex";


function Home({uname}){
 let username=useContext(studentContex)
    return(
<>
   
  <h1>Welcome to the Home Page mr.{username}</h1>

</>

    )
}

export default Home;