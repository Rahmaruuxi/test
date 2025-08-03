import React from "react";

const footerStyle = {
  width: "100%",
  padding: "3.5rem 0 2.5rem 0",
  background: "#e5e7eb", // slightly darker gray for separation
  color: "#222",
  borderTop: "1px solid #d1d5db",
  fontFamily: 'Inter, sans-serif',
};

const containerStyle = {
  maxWidth: 1200, // reduce max width for better centering
  margin: "0 auto",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "2.5rem", // reduce gap for closer layout
  padding: "0 1.5rem",
};

const logoSection = {
  flex: "1 1 220px",
  minWidth: 180,
  textAlign: "left",
  marginRight: 0, // remove extra margin
};

const logoText = {
  fontWeight: 700,
  fontSize: "2.2rem",
  letterSpacing: 1,
  color: "#222",
  marginBottom: 8,
};

const copyright = {
  fontSize: "1rem",
  color: "#6b7280",
  marginTop: 8,
  lineHeight: 1.6,
};

const columnsWrapper = {
  flex: "3 1 700px",
  display: "flex",
  justifyContent: "center",
  width: "100%",
};

const columns = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "3.5rem",
  minWidth: 320,
};

const col = {
  minWidth: 150,
  marginBottom: 16,
  textAlign: "left",
};

const colTitle = {
  fontWeight: 600,
  fontSize: "1.08rem",
  marginBottom: 14,
  color: "#222",
  letterSpacing: 0.5,
};

const linkList = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const linkItem = {
  marginBottom: 10,
};

const linkStyle = {
  color: "#374151",
  textDecoration: "none",
  fontWeight: 400,
  fontSize: "1rem",
  transition: "color 0.2s",
};

const Footer = () => (
  <footer style={footerStyle}>
    <div style={containerStyle}>
      <div style={logoSection}>
        <div style={logoText}>ShopZone.</div>
        <div style={copyright}>&copy; {new Date().getFullYear()} ShopZone.<br />All Rights Reserved</div>
      </div>
      <div style={columnsWrapper}>
        <div style={columns}>
          <div style={col}>
            <div style={colTitle}>ABOUT US</div>
            <ul style={linkList}>
              <li style={linkItem}><a href="/about" style={linkStyle}>About us</a></li>
              <li style={linkItem}><a href="/contact" style={linkStyle}>Contact</a></li>
              <li style={linkItem}><a href="/shop" style={linkStyle}>Shop</a></li>
              <li style={linkItem}><a href="/dashboard" style={linkStyle}>Dashboard</a></li>
            </ul>
          </div>
          <div style={col}>
            <div style={colTitle}>SUPPORT</div>
            <ul style={linkList}>
              <li style={linkItem}><a href="#" style={linkStyle}>Returns</a></li>
              <li style={linkItem}><a href="#" style={linkStyle}>Support Policy</a></li>
              <li style={linkItem}><a href="#" style={linkStyle}>FAQs</a></li>
            </ul>
          </div>
          <div style={col}>
            <div style={colTitle}>LINKS</div>
            <ul style={linkList}>
              <li style={linkItem}><a href="https://facebook.com" style={linkStyle} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li style={linkItem}><a href="https://twitter.com" style={linkStyle} target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li style={linkItem}><a href="https://instagram.com" style={linkStyle} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer; 