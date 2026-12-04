import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

function App(){
  const [user, setUser] = useState(() => localStorage.getItem('username'));
  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('username');
    setUser(null);
  };

    return (
      <BrowserRouter>
        <Navbar user={user} onLogout={handleLogout}/>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
        
    );
}

export default App;
        

