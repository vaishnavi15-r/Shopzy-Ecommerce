
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Shopzy<span>.</span></h2>
          <p>Everything you love. One place.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/products">Shop</a>
          <a href="/bag">Shopping Bag</a>
        </div>

        <div className="footer-links">
          <h4>Customer Support</h4>
          <a href="#">Contact Us</a>
          <a href="#">Shipping Policy</a>
          <a href="#">Returns & Refunds</a>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>Twitter</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>Made with ❤️ by Vaishnavi</p>
        <p>© 2026 Shopzy. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
