import "./App.css";

function App() {
  const tours = [
    { name: "Murree/Nathia gali", days: "1 Day", price: "Rs. 14,000/18,000" },
    { name: "Shogran", days: "1 Day", price: "Rs. 30,000" },
    { name: "Neelum Valley", days: "3 Days", price: "Rs. 55,000" },
    { name: "Naran Kaghan", days: "3 Days", price: "Rs. 55,000" },
    { name: "Swat", days: "3 Days", price: "Rs. 55,000" },
    { name: "skardu/hunza", days: "6 Day", price: "Rs. 150,000" },
    { name: "ganga choti kashmir", days: "1 Day", price: "Rs. 30,000" },
    { name: "toli peer banjosa lake", days: "1 Day", price: "Rs. 25,000" },
    { name: "kumrat valley", days: "3 Day", price: "Rs. 60,000" },
    { name: "Murree", days: "1 Day", price: "Rs. 14,000" },
  ];

  return (
    <div>
      <header className="header">
        <h1>Kashmir Travels</h1>
        <p>Explore Northern Pakistan with Comfort</p>
      </header>

      <div className="hero">
        <h2>Welcome to Kashmir Travels</h2>
        <p>Best Tour Services for Families & Groups</p>

        <a
          href="https://wa.me/923449333322"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          📱 Book on WhatsApp
        </a>
      </div>

      
            
  <div className="packages">
        <h2>Our Tour Packages for 7 seater vehicle(changan karvaan)</h2>

        {tours.map((tour, i) => (
          <div className="card" key={i}>
            <h3>{tour.name}</h3>
            <p>📅 Duration: {tour.days}</p>
            <p>💰 Price: {tour.price}</p>

            <a
            href="https://wa.me/923449333322"
  target="_blank"
  rel="noreferrer"
  className="btn"
>
  Book Now
</a>
          </div>
        ))}
        <div className="FLEET">
  <h2>OUR FLEET FOR RENT</h2>

  <div className="card">

  <h3>🚐 Changan Karvaan/Honda BRV</h3>

  <p>👥 7 Seater</p>
<p>📍 Best for customized trips</p>
  <p>❄️ Air Conditioned</p>

  <p>💰 Starting from Rs. 7,000 / Day</p>

  <a
    href="https://wa.me/923449333322?text=I%20want%20to%20book%20the%20Changan%20Karvaan"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Book This Vehicle
  </a>
</div>

 <div className="card">
  <h3>🚐 Toyota Hiace/Grand cabin</h3>
  <p>👥 12-14 Seater</p>
  <p>❄️ Air Conditioned</p>
  <p>📍 Best for Groups</p>
   <p>💰 Starting from Rs. 9,000 / Day</p>

  <a
    href="https://wa.me/923449333322?text=I%20want%20to%20book%20the%20Toyota%20Hiace"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Book This Vehicle
  </a>
</div>

  <div className="card">
  <h3>🚙 Toyota Prado</h3>
  <p>👥 7 Seater</p>
  <p>✨ Luxury SUV</p>
  <p>📍 Premium Tours</p>
  <p>💰 Starting from Rs. 15,000 / Day</p>

  <a
    href="https://wa.me/923449333322?text=I%20want%20to%20book%20the%20Toyota%20Prado"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Book This Vehicle
  </a>
</div>

  <div className="card">
  <h3>🚗 Toyota Corolla</h3>
  <p>👥 4-5 Seater</p>
  <p>❄️ Air Conditioned</p>
  <p>📍 Comfortable City & Long Tours</p>
  <p>💰 Starting from Rs. 7,000 / Day</p>

  <a
    href="https://wa.me/923449333322?text=I%20want%20to%20book%20the%20Toyota%20Corolla"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Book This Vehicle
  </a>
</div>
{/* About Us */}
<div className="about">
  <h2>About Kashmir Travels</h2>
  <p>
    Kashmir Travels is your trusted travel partner for Northern Pakistan.
    We provide comfortable transport, professional drivers, family tours,
    honeymoon trips, corporate trips and customized travel packages at
    affordable prices. Your comfort and safety are our top priority.
  </p>
</div>
{/* Payment Details */}
<div className="payment">
  <h2>💳 Payment Details</h2>

  <div className="payment-card">
    <h3>EasyPaisa</h3>

    <p><strong>Account Title:</strong> Rizwan Shaheen</p>
    <p><strong>EasyPaisa Number:</strong> 0344-9333322</p>

    <hr />

    <h3>Bank Account Details</h3>

    <p><strong>Bank Name:</strong> HABIBMETRO</p>
    <p><strong>Account Title:</strong> RIZWAN SHAHEEN</p>
    <p><strong>Account Number:</strong> 6040220301714102007</p>
    <p><strong>IBAN:</strong> PK27MPBL0402067140102007</p>

    <p style={{ marginTop: "20px" }}>
      After making the payment, please send the payment screenshot on WhatsApp for confirmation.
    </p>

    <a
      href="https://wa.me/923449333322"
      target="_blank"
      rel="noreferrer"
      className="btn"
    >
      Send Payment Screenshot
    </a>
  </div>
</div>

{/* Why Choose Us */}
<div className="why-us">
  <h2>Why Choose Kashmir Travels?</h2>

  <div className="card">
    <h3>🛡 Safe & Secure Travel</h3>
    <p>Professional drivers with a focus on passenger safety.</p>
  </div>

  <div className="card">
    <h3>💰 Affordable Prices</h3>
    <p>Best tour packages and rent-a-car services at reasonable rates.</p>
  </div>

  <div className="card">
    <h3>⏰ 24/7 Customer Support</h3>
    <p>We're always available on WhatsApp to help you.</p>
  </div>

  <div className="card">
    <h3>⭐ Trusted Service</h3>
    <p>Hundreds of happy customers traveling across Northern Pakistan.</p>
  </div>
  {/* Customer Reviews */}
<div className="reviews">
  <h2>Customer Reviews</h2>

  <div className="card">
    <h3>⭐⭐⭐⭐⭐</h3>
    <p>"Excellent service and very comfortable journey!Rizwan bhai ki driving bht awla ha."</p>
    <strong>-Mohsin Ali Khan</strong>
  </div>

  <div className="card">
    <h3>⭐⭐⭐⭐⭐</h3>
    <p>"Highly recommended for family tours.Rizwan bhai is very nice guy"</p>
    <strong>- tabassum khan</strong>
  </div>

  <div className="card">
    <h3>⭐⭐⭐⭐⭐</h3>
    <p>"Rizwan bhai is very Professional driver and they have affordable prices."</p>
    <strong>- kamil khan</strong>
  </div>
</div>
{/* Gallery */}
<div className="gallery">
  <h2>Gallery</h2>

  <div className="card">📸 Murree Tour</div>
  <div className="card">📸 Shogran Tour</div>
  <div className="card">📸 Neelum Valley</div>
  <div className="card">📸 Naran Kaghan</div>
  <div className="card">📸 Swat Tour</div>
</div>
</div>
{/* Contact Us */}
<div className="contact">
  <h2>Contact Us</h2>

  <p>📞 Phone: +92 344 9333322</p>

  <p>📱 WhatsApp: +92 344 9333322</p>

  <p>📧 Email: rizwan.shaheen66@gmail.com</p>

  <p>📍 Location: Rawalpindi, Pakistan</p>

  <a
    href="https://wa.me/923449333322"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Contact on WhatsApp
  </a>
</div>
{/* Google Map */}
<div className="map">
  <h2>Find Us</h2>

  <iframe
    title="Kashmir Travels Location"
    src="https://www.google.com/maps?q=Rawalpindi,Pakistan&output=embed"
    width="100%"
    height="350"
    style={{ border: 0 }}
    loading="lazy"
  ></iframe>
</div>
<footer className="footer">
  <p>© 2026 Kashmir Travels. All Rights Reserved.</p>

  <p>Designed with RIZWAN SHAHEEN MUSTAFAI FOR KASHMIR TRAVELS</p>
</footer>
</div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923449333322"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
      >
        💬
      </a>
    </div>
  );
}

export default App;