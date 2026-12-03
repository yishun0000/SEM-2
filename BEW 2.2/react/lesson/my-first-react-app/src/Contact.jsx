import PhoneNumber from "./PhoneNumber.jsx";
import "./Contact.css";

const Contact = () => {
  const contactElement = (
    <div className="contact-section">
      <h2>Contact Me</h2>
      <p>Email: ngshun8911@gmail.com</p>
      <PhoneNumber />
    </div>
  );
  return contactElement;
};

export default Contact;
