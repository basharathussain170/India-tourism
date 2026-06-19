// ============================================
// frontend/src/App.jsx
// ============================================
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import TouristDetailPage from './pages/TouristDetailPage';
import ProfilePage from './pages/ProfilePage';
import AddPlacePage from './pages/AddPlacePage';
import EditPlacePage from './pages/EditPlacePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotFound from './pages/NotFound';
import PrivateRoute from './components/common/PrivateRoute';
import HostRoute from './components/common/HostRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/place/:id" element={<TouristDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              
              {/* Protected Routes */}
              <Route path="/profile" element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              } />
              
              {/* Host Only Routes */}
              <Route path="/add-place" element={
                <HostRoute>
                  <AddPlacePage />
                </HostRoute>
              } />
              <Route path="/edit-place/:id" element={
                <HostRoute>
                  <EditPlacePage />
                </HostRoute>
              } />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;