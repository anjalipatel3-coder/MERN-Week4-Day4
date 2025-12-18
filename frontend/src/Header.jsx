function Header({ changePage }) {
  return (
    <div style={{ 
      backgroundColor: '#ffffff', // White clean background
      padding: '15px 40px', 
      display: 'flex', 
      justifyContent: 'space-between', // Logo left, Buttons right
      alignItems: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)', // Niche halki parchhai (Shadow)
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      
      {/* Left Side: Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '30px' }}>🚀</span>
        <h2 style={{ margin: 0, color: '#333', fontSize: '24px' }}>TaskMaster</h2>
      </div>
      
      {/* Right Side: Menu Buttons */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <button onClick={() => changePage('home')} style={btnStyle}>Home</button>
        <button onClick={() => changePage('tasks')} style={btnStyle}>My Tasks</button>
        <button onClick={() => changePage('about')} style={btnStyle}>About</button>
      </div>
    </div>
  );
}

// Professional Button Style
const btnStyle = {
  padding: '10px 20px',
  cursor: 'pointer',
  fontWeight: '600',
  border: 'none',
  borderRadius: '8px',
  backgroundColor: '#f0f2f5',
  color: '#333',
  fontSize: '14px'
};

export default Header;