import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EventPage from './pages/EventPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Timeline from './pages/Timeline';
import { AuthProvider } from './contexts/AuthContext';
import SiteFooter from './components/SiteFooter';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventPage />} />
            <Route path="/events" element={<Events />} />
            <Route path="/eventtimeline" element={<Timeline />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
          <SiteFooter />
        </>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
