import React from "react";
import "./home.css";
import man from "../../assets/man.png";
import { TypeAnimation } from "react-type-animation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap"

const Home = () => {
 
  useGSAP(()=>{
    let tl1 = gsap.timeline()
    tl1.from(".line1",{
       y:80,
       duration:1,
       opacity:0
    })
    tl1.from(".line2",{
       y:80,
       duration:1,
       opacity:0
    })
    tl1.from(".line3",{
       y:80,
       duration:1,
       opacity:0
    })
    gsap.from(".right-home img",{
      x:200,
      duration:1,
      opacity:0
    })
  })


  return (
    <div id="home">
      <div className="left-home">
        <div className="homeDetails">
          <div className="line1">I'M</div>
          <div className="line2">ABHISHEK CHOURASIYA</div>
          <div className="line3">
            <TypeAnimation
              sequence={["WEB DEVELOPER", 1000, "SOFTWARE DEVELOPER", 1000]}
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="right-home">
        <img src={man} alt="" />
      </div>
    </div>
  );
};

export default Home;
