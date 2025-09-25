import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './PricingPlans.css';

const PricingPlans = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const freeFeatures = [
    'Create and share posts',
    'Ask questions and get answers',
    'Basic search functionality',
    'Community access',
    'Standard themes',
    'Basic support'
  ];

  const premiumFeatures = [
    'Everything in Free plan',
    'Custom messages and banners',
    'Advanced themes and customization',
    'Content controls and moderation tools',
    'Analytics dashboard',
    'Priority support',
    'Advanced search filters',
    'Export data functionality',
    'Custom branding options',
    'API access'
  ];

  const handleChoosePremium = () => {
    if (!isAuthenticated) {
      alert('Please log in to subscribe to Premium plan');
      navigate('/login');
      return;
    }
    // Navigate to payment page using React Router
    navigate('/payment');
  };

  return (
    <div className="pricing-plans-container">
      <div className="pricing-plans-content">
        <div className="pricing-header">
          <h1>Choose Your Plan</h1>
          <p>Select the perfect plan for your development journey</p>
        </div>

        <div className="pricing-cards">
          {/* Free Plan */}
          <div className="pricing-card free-plan">
            <div className="plan-header">
              <h3>Free Plan</h3>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">0</span>
                <span className="period">/month</span>
              </div>
              <p className="plan-description">Perfect for getting started</p>
            </div>
            
            <div className="features-list">
              {freeFeatures.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="checkmark">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="plan-action">
              <Link to="/signup" className="plan-button free-button">
                Get Started Free
              </Link>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="pricing-card premium-plan">
            <div className="plan-badge">Most Popular</div>
            <div className="plan-header">
              <h3>Premium Plan</h3>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">9.99</span>
                <span className="period">/month</span>
              </div>
              <p className="plan-description">For power users and professionals</p>
            </div>
            
            <div className="features-list">
              {premiumFeatures.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="checkmark">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="plan-action">
              <button 
                onClick={handleChoosePremium}
                className="plan-button premium-button"
              >
                Choose Premium
              </button>
            </div>
          </div>
        </div>

        <div className="pricing-footer">
          <p>All plans include 30-day money-back guarantee</p>
          <p>Questions? <Link to="/contact">Contact our support team</Link></p>
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;
