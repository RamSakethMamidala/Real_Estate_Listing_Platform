import "./contact.scss";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function ContactPage() {
  return (
    <div className="contactPage">
      <div className="header">
        <h1>Contact Us</h1>
        <p>We’re here to help you with any inquiries about GouRam Estate. Reach out to us, and let's discuss how we can assist in finding your dream property!</p>
      </div>
      <div className="contactDetails">
        <div className="contactItem">
          <FaPhoneAlt className="icon" />
          <div>
            <h2>Phone</h2>
            <p>+91 87132 31497 (Gowtham)</p>
            <p>+91 90327 11232 (Ram Saketh)</p>
          </div>
        </div>
        <div className="contactItem">
          <FaEnvelope className="icon" />
          <div>
            <h2>Email</h2>
            <p>gowthamkatirala@gmail.com</p>
            <p>ramsakethmamidala@gmail.com</p>
          </div>
        </div>
        <div className="contactItem hours">
          <h2>Business Hours</h2>
          <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
          <p>Saturday: 10:00 AM - 4:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
