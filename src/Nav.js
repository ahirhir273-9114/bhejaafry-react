// import React from 'react'
import "./Nav.css"
import { NavLink } from 'react-router-dom';
import { GiF1Car } from "react-icons/gi";
function Nav() {
  return (
    <div className='Nav'>
      <nav>
        <ul>
          <NavLink to={"/"} style={{ textDecoration: "none" }}><li>HOME</li></NavLink>
          <NavLink style={{ textDecoration: "none" }}><li>ABOUT US</li></NavLink>
        </ul>
        <ul>
          <li><GiF1Car /></li>
        </ul>
        <ul>
          <NavLink to={"/Sign"} style={{ textDecoration: "none" }}><li>SIGN IN</li></NavLink>
          <NavLink to={"/Login"} style={{ textDecoration: "none" }}><li>LOGIN</li></NavLink>
        </ul>

      </nav>

    </div>
  )
}

export default Nav
