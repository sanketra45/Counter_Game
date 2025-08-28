import { useState } from "react";
import './App.css'

function App2(){
function Showalert(){

    alert("Button is Clicked");

}

function OnMouse1(){
    
      console.log("Mouse is over me");

}

return(
    <>
        <button onClick={Showalert}>Click for Message</button>
        <button onClick={OnMouse1}>Click to Hover</button>
    </>
);
}
