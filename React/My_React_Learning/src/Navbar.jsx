function Navbar() {
  return (
    // inline CSS for simplicity, but you can use a CSS file for better organization
    <nav style={{ backgroundColor: '#333',padding :'25px' }}>
      <ul style={{ 
        display: 'flex', 
        listStyle: 'none', 
        margin: 0, 
        padding: 0, 
        gap: '1.5rem',
        color: 'white',
        width: '100%',
      }}>
        <li><a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
        <li><a href="/about" style={{ color: 'white', textDecoration: 'none' }}>About</a></li>
        <li><a href="/services" style={{ color: 'white', textDecoration: 'none' }}>Services</a></li>
        <li><a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
