import TaskList from './TaskList'; 
import TaskForm from './TaskForm'; 
import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import About from './About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  // Day 3 Logic: Refresh signal
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshTasks = () => {
    setRefreshKey(prev => prev + 1); 
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Helvetica Neue', Arial, sans-serif", backgroundColor: '#ffffff', color: '#111' }}>
      
      <Header changePage={setCurrentPage} />

      <div style={{ flex: 1 }}>
        
        {/* --- HOME PAGE --- */}
        {currentPage === 'home' && (
          <div>
            <div style={{ padding: '80px 20px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
              
              {/* --- YAHAN PURANI LINES WAPAS AA GAYI HAIN --- */}
              <h1 style={{ fontSize: '3.5rem', fontWeight: '600', letterSpacing: '-1px', margin: '0 0 20px 0' }}>
                Focus on what matters.
              </h1>
              <p style={{ fontSize: '1.2rem', color: '#666', lineHeight: '1.6', marginBottom: '40px' }}>
                Simplicity is the ultimate sophistication. Manage your daily tasks with clarity and precision.
              </p>
              
              <button 
                onClick={() => setCurrentPage('tasks')} 
                style={{ padding: '15px 40px', fontSize: '16px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer' }}
              >
                Get Started
              </button>

            </div>
          </div>
        )}

        {/* --- TASKS PAGE --- */}
        {currentPage === 'tasks' && (
          <div style={{ padding: '40px 20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>My Dashboard</h2>
            
            <div style={{ backgroundColor: '#f8f9fa', padding: '30px', borderRadius: '16px', border: '1px solid #e1e1e1' }}>
                
                {/* Day 3 Logic Yahan Abhi Bhi Hai */}
                <TaskForm onTaskAdded={refreshTasks} />

                <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #ccc' }}/>

                <h3 style={{ marginBottom: '15px', color: '#444' }}>Your Tasks</h3>
                <TaskList key={refreshKey} />
            </div>
          </div>
        )}

        {/* --- ABOUT PAGE --- */}
        {currentPage === 'about' && (
          <div style={{ padding: '60px 20px', maxWidth: '700px', margin: '0 auto' }}>
            <About />
          </div>
        )}

      </div>
      <Footer />
    </div>
  );
}

export default App;