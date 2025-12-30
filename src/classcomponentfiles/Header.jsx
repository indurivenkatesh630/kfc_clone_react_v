import React from "react";
export default class Header extends React.Component{
    render(){
        return <>
        <div id="header-div1" className="header">
              <i class="fa-solid fa-location-dot" id="loc-icon"></i><p> Allow location access for local store menu and promos</p>
              <button id="set-loc-but">Set Location</button>
        </div>
        <div id="header-div2" className="header">
            <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="KFC-logo" id="kfc-img"/>
            <p id="menu">Menu</p>
            <p id="deals">Deals</p>
            <button id="sign-but"><i class="fa-solid fa-user"></i><span>    Sign in</span></button>
            
            <img src="public\img\kfc.png" alt="kfc-bucket" id="kfc-bucket"></img>
        </div>
        </>
        
    }
}