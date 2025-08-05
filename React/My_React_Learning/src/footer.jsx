import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* About Section */}
        <div style={styles.section}>
          <h3>About Us</h3>
          <p>
            We are a team of developers building secure and scalable applications.
            Our mission is to make the web safer and faster.
          </p>
        </div>

        {/* Quick Links Section */}
        <div style={styles.section}>
          <h3>Quick Links</h3>
          <ul style={styles.list}>
            <li><a href="/home" style={styles.link}>Home</a></li>
            <li><a href="/about" style={styles.link}>About</a></li>
            <li><a href="/projects" style={styles.link}>Projects</a></li>
            <li><a href="/contact" style={styles.link}>Contact</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div style={styles.section}>
          <h3>Contact Us</h3>
          <p>Email: support@example.com</p>
          <p>Phone: +91-9876543210</p>
          <p>Location: Bengaluru, India</p>
        </div>
      </div>

      <div style={styles.bottomBar}>
        <p>&copy; 2025 MyCompany. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#222',
    color: '#fff',
    paddingTop: '2rem',
    paddingBottom: '1rem',
    // marginTop: '10rem',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    padding: '0 2rem',
  },
  section: {
    flex: '1 1 250px',
    margin: '1rem',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  link: {
    color: '#ccc',
    textDecoration: 'none',
    display: 'block',
    margin: '0.5rem 0',
  },
  bottomBar: {
    textAlign: 'center',
    marginTop: '1rem',
    borderTop: '1px solid #444',
    paddingTop: '1rem',
    fontSize: '0.9rem',
  }
};

export default Footer;
