import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
 import App from './App.jsx'

// function ShowMessage(){
//   return(
//   <h1>Hello</h1>
//   );
// }

// const Myelement = (
//   <table style = {{borderCollapse : "collapse", border : "1px solid black"}}>
//     <tr>
//       <th style = {{borderCollapse : "collapse", border : "1px solid black", padding : "10px"}}>Name</th>
//       <th style = {{borderCollapse : "collapse", border : "1px solid black", padding : "10px"}}>Age</th>
//     </tr>
//     <tr>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>Sanket</td>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>21</td>
//     </tr>
//     <tr>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>Rohit</td>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>22</td>
//     </tr>
//     <tr>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>surya</td>
//       <td style = {{borderCollapse : "collapse", border : "1px solid black"}}>23</td>
//     </tr>

    
//   </table>
// )

// function Bike(){
//   const name = "Shine";
//   const brand = "Honda";

//   return(
//     <>
//   <h2>This is {brand} {name}</h2>
//   <ShowMessage />
//   <ShowMessage />
//   </>
//   );
// }


// function showalert(){

//     alert("Button is Clicked");

// }

// function onMouse1(){
    
//       console.log("Mouse is over me");

// }



function Apppp2(){
function Showalert(){

    alert("Button is Clicked");

}

function OnMouse1(){
    
      console.log("Mouse is over me");

}

return(
    <>
        <button onClick={Showalert}>Click for Message</button><br></br>
        <button onClick={OnMouse1}>Click to Hover</button>
    </>
);
}


createRoot(document.getElementById('root')).render(
  
    <App/>
  
)
