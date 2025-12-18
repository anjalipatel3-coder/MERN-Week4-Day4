import React from 'react';

function TaskCard({ id, title, status, onDelete }) {
  return (
    <div style={{ 
      border: '1px solid black', 
      padding: '15px', 
      margin: '10px', 
      width: '250px',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>{title}</h3>
      <p style={{ color: 'orange' }}>Status: {status}</p>
      <button 
        onClick={() => onDelete(id)} 
        style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}
      >
        Delete ❌
      </button>
    </div>
  );
}

export default TaskCard;