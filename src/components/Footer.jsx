export default function Footer() {
  return (
    <footer className="mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row justify-content-between pb-4 gap-3 footer-grid">
          <div className="footer-contents col-md-auto col-sm-auto">
            <a href="/" className="nav-brand fs-5">Spice<span className="nav-title">Haven</span></a>
            <p className="mt-3">Fresh food, delivered hot. An online-only cloud kitchen. No dine-in, just hot, freshly cooked meals at your door.</p>
          </div>
          <div className="footer-section col-md-auto col-sm-auto">
            <h5 className="mb-3">Delivery Info</h5>
            <ul>
              <li>Open daily: 11 AM to 11 PM</li>
              <li>Delivery time: 30 to 45 minutes</li>
            </ul>
          </div>
          <div className="footer-section col-md-auto col-sm-auto">
            <h5 className="mb-3">Contact</h5>
            <ul>
              <li>Email: spicehaven@gmail.com</li>
              <li>Kitchen address: Chennai, Tamil Nadu</li>
            </ul>
          </div>
          <div className="col-md-auto col-sm-auto social-icons">
            <h5 className="mb-3">Follow us on</h5>
            <a href="https://www.instagram.com/"><i className="fa-brands fa-instagram"></i></a>
            <a href="https://www.facebook.com/"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="https://x.com/"><i className="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>
        <p className="footer-copyright text-center pt-3">©2026 SpiceHavens. All rights reserved</p>
      </div>
    </footer>
  )
}
