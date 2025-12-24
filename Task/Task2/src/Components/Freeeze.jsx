import "./Freeeze.css";
import naven from "../Images/Bg_im1.jpg"
import text from "../Images/Textlogo.png"
import im2 from "../Images/yogurt.jpg"

export default function Freeeze() {
  return (
    <div className="navbar">
      <div className="logo"><img src={text}></img></div>

      <div className="menu">
        <a href="#">HOME</a>
        <a href="#">ABOUT</a>
        <a href="#">BLOG</a>
        <a href="#">CONTACT</a>
      </div>
    </div>
  );
}

export function Bg_im(){
    return(
        <div className="content">
            {/* <h1>This is the image </h1> */}
            <img className="im2"  src={naven}></img>

            <div className="badge">
              <a href="#products">Freeze <br/> Delight</a>
            </div>

        </div>
    );
}




export function Content1() {
  return (
    <section className="content2">
      <div className="text-section">
        <h5 className="label">NEW PRODUCT</h5>

        <h3 className="title">The Twist of Healthy Yogurt</h3>

        <p className="desc">
          This website template has been designed by freewebsitetemplates.com
          for you, for free. You can replace all this text with your own text.
        </p>
      </div>

      <div className="image-section">
        <img src={im2} alt="Healthy Yogurt" />
      </div>
    </section>
  );
}


export function Features() {
  return (
    <section className="features">
      <div className="feature">
        <i className="bi bi-cup-straw"></i>
        <h4>PRODUCTS</h4>
      </div>

      <div className="feature">
        <i className="bi bi-people"></i>
        <h4>OUR STORY</h4>
      </div>

      <div className="feature">
        <i className="bi bi-droplet"></i>
        <h4>FLAVORS</h4>
      </div>

      <div className="feature">
        <i className="bi bi-geo-alt"></i>
        <h4>OUR LOCATION</h4>
      </div>
    </section>
  );
}




export function Footer() {
  return (
    <footer className="footer">
      <div className="social">
        <a href="#" className="fb">f</a>
        <a href="#" className="tw">t</a>
        <a href="#" className="gp">g+</a>
        <a href="#" className="pt">p</a>
      </div>

      <p>© 2023 Freeeze. All Rights Reserved.</p>
    </footer>
  );
}


