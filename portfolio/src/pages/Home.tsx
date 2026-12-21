import { useNavigate } from "react-router-dom";
import style from "./styles/home.module.css";
import WIP from "../assets/WIP.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/*<div className={style.hero}>
        <div className={style.overlay}>
          <SectionHeading
            title="Welcome to my Portfolio"
            level={1}
            align="center"
            color="white"
          />

          <p>My name's Kaela</p>
          <p>I am a student at the Malta College of Arts, Science & Technology (MCAST), currently pursuing a Bachelors Degree (Bsc) with honors in Creative Computing.</p>
          <p>Take a look around to see some of my work!</p>
        </div>
      </div>
      */}
      <div className={style.wipPage}>
        <div className={style.wipStage}>
          <img
            src={WIP}
            alt="Uh oh! Looks like some busy bees are currently still working on this site. Don't worry, you can still see some of the previous work here."
            className={style.wipImage}
          />
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className={style.projectsButton}
          >
            Projects
          </button>
        </div>
      </div>
    </>
  );
}