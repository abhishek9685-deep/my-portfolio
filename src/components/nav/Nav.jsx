
import { useRef } from 'react'
import './nav.css'
import {Link} from 'react-scroll'
import {useGSAP} from "@gsap/react"
import gsap from "gsap"


const Nav = () => {

  useGSAP(()=>{
    let tl = gsap.timeline()
    tl.from("nav h1",{
      y:-100,
      duration:1,
      opacity:0
    })
    tl.from("nav ul li",{
      y:-100,
      duration:0.5,
      opacity:0,
      stagger:1,
    })
  })

   let menu = useRef()   
   let mobile = useRef()
   

  return (
    <nav>
        <h1>PORTFOLIO</h1>
        <ul className='desktopmenu'>
           <Link to="home" smooth={true} activeClass="active" duration={500} spy={true}><li>Home</li></Link>
           <Link to="about" smooth={true} activeClass="active" duration={500} spy={true}><li>About</li></Link>
           <Link to="projects"smooth={true} activeClass="active" duration={500} spy={true}><li>Projects</li></Link>
           <Link to="contact" smooth={true} activeClass="active" duration={500} spy={true}><li>Contact</li></Link>
        </ul>

        <div className="hamburger" ref={menu} onClick={()=>{
             mobile.current.classList.toggle("activeMobile")
             menu.current.classList.toggle("activeham")
        }} >
            <div className="ham"></div>
            <div className="ham"></div>
            <div className="ham"></div>
        </div>

         <ul className='mobilemenu' ref={mobile}>
           <Link to="home" smooth={true} activeClass="active" duration={500} spy={true}><li>Home</li></Link>
           <Link to="about" smooth={true} activeClass="active" duration={500} spy={true}><li>About</li></Link>
           <Link to="projects"smooth={true} activeClass="active" duration={500} spy={true}><li>Projects</li></Link>
           <Link to="contact" smooth={true} activeClass="active" duration={500} spy={true}><li>Contact</li></Link>
        </ul>
    </nav>
  )
}

export default Nav
