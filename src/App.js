import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedArticles from './components/FeaturedArticles';
import FeaturedTutorials from './components/FeaturedTutorials';
import Footer from './components/Footer';
import Login from './components/Login';
import SignUp from './components/SignUp';
import NewPost from './components/NewPost';
import FindQuestion from './components/FindQuestion';
import PricingPlans from './components/PricingPlans';
import Payment from './components/Payment';
import './App.css';

const Home = () => {
  return (
    <div className="App">
      <Header />
      <Hero />
      <FeaturedArticles />
      <FeaturedTutorials />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/find-question" element={<FindQuestion />} />
          <Route path="/plans" element={<PricingPlans />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App; 