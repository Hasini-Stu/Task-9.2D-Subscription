import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { useAuth } from '../contexts/AuthContext';
import './Payment.css';

// Replace with your actual Stripe publishable key
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_stripe_publishable_key_here');

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Only redirect if auth is loaded and user is not authenticated
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Show loading while auth is being checked
  if (authLoading) {
    return (
      <div className="payment-container">
        <div className="payment-content">
          <div className="loading-message">
            <p>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setError('');

    const cardElement = elements.getElement(CardElement);

    try {
      // Create payment method
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          email: user?.email,
        },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      // In a real application, you would send the payment method to your backend
      // and create a subscription. For demo purposes, we'll simulate success
      console.log('Payment method created:', paymentMethod);
      
      // Simulate API call to backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      
      // Redirect to success page or dashboard after 3 seconds
      setTimeout(() => {
        navigate('/');
      }, 3000);

    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setLoading(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  if (success) {
    return (
      <div className="payment-success">
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <p>Welcome to DEV@Deakin Premium!</p>
        <p>You now have access to all premium features.</p>
        <p>Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-content">
        <div className="payment-header">
          <h1>Upgrade to Premium</h1>
          <p>Complete your subscription to unlock all premium features</p>
        </div>

        <div className="plan-summary">
          <h3>Premium Plan</h3>
          <div className="plan-details">
            <div className="plan-price">
              <span className="currency">$</span>
              <span className="amount">9.99</span>
              <span className="period">/month</span>
            </div>
            <div className="plan-features">
              <p>✓ Custom messages and banners</p>
              <p>✓ Advanced themes and customization</p>
              <p>✓ Analytics dashboard</p>
              <p>✓ Priority support</p>
              <p>✓ And much more!</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-group">
            <label>Card Information</label>
            <div className="card-element-container">
              <CardElement options={cardElementOptions} />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="email-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            disabled={!stripe || loading}
            className="payment-button"
          >
            {loading ? 'Processing...' : `Subscribe for $9.99/month`}
          </button>
        </form>

        <div className="payment-footer">
          <p>🔒 Your payment information is secure and encrypted</p>
          <p>You can cancel your subscription at any time</p>
        </div>
      </div>
    </div>
  );
};

const Payment = () => {
  return (
    <Elements stripe={stripePromise}>
      <PaymentForm />
    </Elements>
  );
};

export default Payment;
