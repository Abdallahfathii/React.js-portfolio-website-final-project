import Lottie from "lottie-react";
import "./hero.css";
import devAnimation from "../../animation/dev.json";
import { useRef } from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const lottieRef = useRef();

  return (
    <section className="hero flex">
      <div className="left-section  ">
        <div className="parent-avatar flex">
          <motion.img
            initial={{ transform: "scale(0)" }}
            animate={{ transform: "scale(1.1)" }}
            transition={{ damping: 6, type: "spring", stiffness: 100 }}
            src="./pro.png"
            className="avatar"
            alt=""
          />
          <div className="icon-verified"></div>
        </div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="title"
        >
          Software Engineer / Front-End Developer Amataur
        </motion.h1>

        <p className="sub-title">
          Hi I'm Abdallah Fathy , Iam Front-End Amataur and I Graduated from
            CS and IT collage so I have a lot of knowledge about digital
            infrastructure and Networking and I worked in projects Data
            analysis
        </p>

        <div  className="all-icons flex">
          <a href="" className="icon icon-twitter"></a>
          <a href="https://www.instagram.com/_.abdallah_99/" className="icon icon-instagram"></a>
          <a href="https://github.com/Abdallahfathii" className="icon icon-github"></a>
          <a href="https://www.linkedin.com/in/abdallah-fat%E2%80%99hii-52445b314/" className="icon icon-linkedin"></a>
        </div>
      </div>

      <div className="right-section animation ">
        <Lottie
          lottieRef={lottieRef}
          className=""
          onLoadedImages={() => {
            // @ts-ignore
            // https://lottiereact.com/
            lottieRef.current.setSpeed(0.5);
          }}
          animationData={devAnimation}
        />
      </div>
    </section>
  );
};

export default Hero;
