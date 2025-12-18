import { useState, useEffect } from 'react';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    fetch('http://localhost:5000/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error("Error:", error));
  }, []);

  // --- DELETE FUNCTION ---
  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this task?")) return;

    try {
        await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' });
        setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
        console.error("Delete failed", error);
    }
  };

  // --- EDIT FUNCTION ---
  const handleEdit = async (id, oldTitle) => {
    const newTitle = window.prompt("Update task name:", oldTitle);
    if (newTitle && newTitle !== oldTitle) {
        try {
            await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: newTitle })
            });
            setTasks(tasks.map(task => 
                task.id === id ? { ...task, title: newTitle } : task
            ));
        } catch (error) {
            console.error("Update failed", error);
        }
    }
  };

  if (tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#999', border: '1px dashed #ccc', borderRadius: '12px' }}>
        <p style={{ fontSize: '18px', margin: 0 }}>✨ All clear! No tasks pending.</p>
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map((task) => (
        <li key={task.id} style={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #eee', // Halka border
            margin: '12px 0', 
            padding: '16px 20px',
            borderRadius: '12px',
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)', // Bahut halki shadow (Premium feel)
            transition: 'all 0.2s ease'
          }}>
          
          <span style={{ 
              fontWeight: '500', 
              fontSize: '16px', 
              color: '#333',
              letterSpacing: '0.3px'
          }}>
            {task.title}
          </span>
          
          {/* --- PROFESSIONAL BUTTONS --- */}
          <div style={{ display: 'flex', gap: '8px' }}>
              
              {/* EDIT BUTTON (Minimalist Outline) */}
              <button 
                onClick={() => handleEdit(task.id, task.title)}
                style={{
                    backgroundColor: 'transparent', 
                    border: '1px solid #333', // Black Border
                    color: '#333',
                    padding: '6px 14px', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600',
                    transition: '0.2s'
                }}
                onMouseOver={(e) => { e.target.style.backgroundColor = '#f0f0f0' }}
                onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent' }}
              >
                Edit
              </button>

              {/* DELETE BUTTON (Solid Black) */}
              <button 
                onClick={() => handleDelete(task.id)}
                style={{
                    backgroundColor: '#111', // Almost Black
                    color: 'white',
                    border: 'none', 
                    padding: '6px 14px', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '500',
                    transition: '0.2s'
                }}
                onMouseOver={(e) => { e.target.style.backgroundColor = '#444' }} // Gray on hover
                onMouseOut={(e) => { e.target.style.backgroundColor = '#111' }}
              >
                Delete
              </button>
          </div>

        </li>
      ))}
    </ul>
  );
}

export default TaskList;