import { useContext } from "react";
import "./about.scss";
import { AuthContext } from "../../context/AuthContext";

function AboutPage() {

  const { currentUser } = useContext(AuthContext)

  return (
    <div className="aboutPage">
      <div className="textContainer">
        <div className="wrapper">
          <h1 className="title">About GouRam Estate</h1>
          <p>
            At GouRam Estate, we are committed to helping individuals find their
            perfect property with ease and confidence. Founded by K. Gowtham Kumar and
            M. Ram Saketh, we bring our combined expertise in real estate and technology to create a 
            seamless property discovery and listing platform.
            Whether you're looking to buy, rent, or list, our goal is to simplify your journey
            and connect you with the ideal space.
          </p>
          <p>
            We believe in a client-centered approach, offering support from experienced professionals
            and a rich portfolio of properties. Our advanced search tools, detailed property listings,
            and transparent information empower you to make well-informed decisions.
          </p>
          <div className="boxes">
            <div className="box">
              <h1>100%</h1>
              <h2>Client Satisfaction</h2>
            </div>
            <div className="box">
              <h1>500+</h1>
              <h2>Properties Listed</h2>
            </div>
            <div className="box">
              <h1>24/7</h1>
              <h2>Customer Support</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="imgContainer">
        <img src="https://png.pngtree.com/template/20190217/ourmid/pngtree-real-estate-logohome-logohouse-logosimple-design-image_56618.jpg" alt="About GouRam Estate" />
      </div>
    </div>
  );
}

export default AboutPage;
