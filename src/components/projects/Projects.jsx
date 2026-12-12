import React from "react";
import "./projects.css";
import Card from "../card/Card";
import { useGSAP} from "@gsap/react";
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)

const Projects = () => {

    useGSAP(()=>{
       gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"end 30%"
      }
    })

    gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"end 30%"
      }
    })

    })
     

  return (
    <div id="projects">
      <h1 id="para">Turning Ideas Into Interactive Web Experiences.</h1>
      <div className="slider">
        <Card
          title="Interview Ai"
          image={
            "https://lookingforresume.com/wp-content/uploads/2025/05/scenario-based-ai-interview-chat.png"
          }
        />
        <Card
          title="Notepad"
          image={
            "https://cdn.dribbble.com/userupload/42815113/file/original-b70534744999fbeecabe37b4494dbe99.png?resize=%7Bwidth%7Dx%7Bheight%7D&vertical=center"
          }
        />
        <Card
          title="Instagram Clone"
          image={
            "https://mir-s3-cdn-cf.behance.net/projects/404/76e1db127830015.Y3JvcCwxMzA5LDEwMjQsNjQsMA.png"
          }
        />
        <Card
          title="Music Stream"
          image={
            "https://mir-s3-cdn-cf.behance.net/projects/404/a8f03d246215985.Y3JvcCwxNTk4LDEyNDksODMsMA.jpg"
          }
        />
      </div>
    </div>
  );
};

export default Projects;
