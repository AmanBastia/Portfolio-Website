import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { FaArrowUp } from "react-icons/fa6";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact" style={{ position: 'relative' }}>
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:bastiaaman@gmail.com" data-cursor="disable">
                bastiaaman@gmail.com
              </a>
            </p>
            <h4 style={{ marginTop: "1rem" }}>Phone</h4>
            <p>
              <a href="tel:+917751860274" data-cursor="disable">
                +91-7751860274
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/aman-bastia"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/aman-bastia"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Aman Bastia</span>
            </h2>
            <h5>
              <MdCopyright /> 2025
            </h5>

          </div>
        </div>
      </div>
      <a
        href="/#"
        aria-label="Scroll to top"
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          color: '#fff',
          fontSize: '20px',
          transition: '0.3s',
          backdropFilter: 'blur(5px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          cursor: 'pointer',
          textDecoration: 'none',
          zIndex: 10,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(250, 204, 21, 0.2)';
          e.currentTarget.style.borderColor = 'var(--accentColor)';
          e.currentTarget.style.color = 'var(--accentColor)';
          e.currentTarget.style.transform = 'translateY(-5px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
          e.currentTarget.style.color = '#fff';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <FaArrowUp />
      </a>
    </div>
  );
};

export default Contact;
