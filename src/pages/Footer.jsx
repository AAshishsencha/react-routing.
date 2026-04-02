import './Footer.css'

function Footer() {
  return (
    <div>  <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>We provide quality content and services for users.</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <p><a href="#">Home</a></p>
            <p><a href="#">Category</a></p>
            <p><a href="#">Contact</a></p>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: example@gmail.com</p>
            <p>Phone: +91 9876543210</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Your Website | All Rights Reserved
        </div>
      </footer></div>
  )
}

export default Footer