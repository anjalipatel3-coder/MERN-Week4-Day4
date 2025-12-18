import { useState } from 'react';

function TaskForm({ onTaskAdded }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // Check: Box khali hai ya nahi?
  const isInputEmpty = taskTitle.trim() === "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isInputEmpty) return; // Extra safety

    const newTask = { id: Date.now(), title: taskTitle, status: "Pending" };

    try {
        const response = await fetch('http://localhost:5000/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });

        if (response.ok) {
            setMessage("✅ Task added!");
            setIsError(false);
            setTaskTitle(""); 
            if(onTaskAdded) onTaskAdded(); 
            setTimeout(() => setMessage(""), 3000);
        }
    } catch (error) {
        setMessage("❌ Connection Error");
        setIsError(true);
    }
  };

  return (
    <div style={{ margin: '20px 0' }}>
      <h3 style={{marginBottom: '15px'}}>Add New Task</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Enter task details..." 
          value={taskTitle}
          onChange={(e) => {
              setTaskTitle(e.target.value);
              setMessage(""); 
          }}
          style={{ 
              padding: '12px', 
              flex: 1, 
              borderRadius: '8px', 
              border: '1px solid #ccc',
              outline: 'none',
              transition: 'all 0.3s' // Smooth effect
          }}
        />
        <button 
          type="submit" 
          disabled={isInputEmpty} // Button disable logic
          style={{ 
              padding: '12px 25px', 
              // Agar khali hai to Gray, nahi to Black
              backgroundColor: isInputEmpty ? '#ccc' : 'black', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: isInputEmpty ? 'not-allowed' : 'pointer', // Mouse cursor change
              fontWeight: 'bold',
              transition: 'background-color 0.3s' // Smooth color change
          }}>
          {isInputEmpty ? 'Write First' : 'Add Task'}
        </button>
      </form>
      
      {/* Stylish Message Box */}
      {message && (
          <div style={{ 
              marginTop: '15px', 
              padding: '10px', 
              borderRadius: '6px',
              backgroundColor: isError ? '#ffe6e6' : '#e6f4ea', // Red or Green background
              color: isError ? 'red' : 'green',
              border: `1px solid ${isError ? 'red' : 'green'}`,
              textAlign: 'center',
              fontSize: '14px'
          }}>
              {message}
          </div>
      )}
    </div>
  );
}

export default TaskForm;