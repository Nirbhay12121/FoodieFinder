import React from 'react';
import { FaStar, FaBolt, FaShieldAlt, FaUsers, FaMotorcycle, FaPhoneAlt } from 'react-icons/fa';

function About() {
  const containerStyle = {
    maxWidth: '1550px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
    color: '#333',
    lineHeight: '1.6',
    backgroundColor: '#732d2d',
    minHeight: '100vh'
  };

  const headerStyle = {
    textAlign: 'center',
    color: '#ff6b35',
    marginBottom: '10px',
    fontSize: '3em',
    fontWeight: '700',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
  };

  const subHeaderStyle = {
    textAlign: 'center',
    color: '#666',
    fontSize: '1.2em',
    marginBottom: '50px',
    maxWidth: '800px',
    margin: '0 auto 50px',
    lineHeight: '1.8'
  };

  const cardListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '50px',
    marginBottom: '60px'
  };

  const cardStyle = (index) => ({
    display: 'flex',
    flexDirection: window.innerWidth < 768 ? 'column' : (index % 2 === 0 ? 'row' : 'row-reverse'),
    alignItems: 'center',
    backgroundColor: '#fff',
    border: 'none',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    padding: '0',
    gap: '0',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 40px rgba(0,0,0,0.12)'
    }
  });

  const imageStyle = {
    width: window.innerWidth < 768 ? '100%' : '50%',
    height: '350px',
    borderRadius: '0',
    objectFit: 'cover',
    flexShrink: '0'
  };

  const contentStyle = {
    width: window.innerWidth < 768 ? '100%' : '50%',
    padding: '40px',
    backgroundColor: '#fff'
  };

  const cardTitleStyle = {
    fontSize: '1.8em',
    marginBottom: '15px',
    color: '#ff6b35',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const cardDescriptionStyle = {
    fontSize: '1.05em',
    color: '#555',
    lineHeight: '1.8'
  };

  const statsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
    margin: '60px 0',
    padding: '40px',
    backgroundColor: '#fff9f0',
    borderRadius: '15px',
    textAlign: 'center'
  };

  const statItemStyle = {
    padding: '20px'
  };

  const statValueStyle = {
    fontSize: '2.5em',
    fontWeight: '700',
    color: '#ff6b35',
    marginBottom: '10px'
  };

  const statLabelStyle = {
    fontSize: '1.1em',
    color: '#666',
    fontWeight: '500'
  };

  const ctaContainerStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: 'linear-gradient(135deg, #ff6b35 0%, #ffa500 100%)',
    borderRadius: '15px',
    marginTop: '40px',
    color: '#fff'
  };

  const ctaButtonStyle = {
    backgroundColor: '#fff',
    color: '#ff6b35',
    padding: '15px 40px',
    fontSize: '1.2em',
    fontWeight: '600',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    marginTop: '30px',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'scale(1.05)',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
    }
  };

  // Food delivery specific content
  const cards = [
    { 
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      title: 'Our Story',
      icon: '📖',
      description: 'FoodExpress started with a simple mission: to deliver restaurant-quality meals to your doorstep within 30 minutes. Founded in 2020, we\'ve grown to serve 50+ cities, partnering with 1000+ restaurants to bring you the best culinary experiences.'
    },
    { 
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      title: 'Our Promise',
      icon: '⚡',
      description: 'We guarantee lightning-fast delivery, with most orders arriving in under 30 minutes. Our real-time tracking lets you watch your food\'s journey from kitchen to your door. Quality is our priority - every meal is packed to perfection.'
    },
    { 
      image: 'https://images.unsplash.com/photo-1579113800032-c38bd7635818?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      title: 'Fresh & Safe',
      icon: '🛡️',
      description: 'Your safety is our priority. All delivery partners undergo health checks daily. Contactless delivery options, tamper-proof packaging, and strict hygiene protocols ensure your food arrives safe and delicious every time.'
    },
    { 
      image: 'https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      title: 'How It Works',
      icon: '🚀',
      description: '1. Browse restaurants & menus in your area 2. Select your favorite dishes 3. Customize your order 4. Track delivery in real-time 5. Enjoy fresh, hot food at your doorstep! We make food delivery simple, fast, and delightful.'
    }
  ];

  const stats = [
    { value: '500K+', label: 'Happy Customers' },
    { value: '50+', label: 'Cities Served' },
    { value: '1000+', label: 'Restaurant Partners' },
    { value: '30min', label: 'Average Delivery Time' }
  ];

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>About FoodExpress</h1>
      <p style={subHeaderStyle}>
        Delivering happiness, one meal at a time. We connect food lovers with their favorite local restaurants, 
        ensuring fresh, hot meals reach your doorstep in record time.
      </p>

      <div style={cardListStyle}>
        {cards.map((card, index) => (
          <div key={index} style={cardStyle(index)} className="about-card">
            <img 
              src={card.image} 
              alt={card.title} 
              style={imageStyle}
              loading="lazy"
            />
            <div style={contentStyle}>
              <div style={cardTitleStyle}>
                <span>{card.icon}</span> {card.title}
              </div>
              <div style={cardDescriptionStyle}>{card.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div style={statsContainerStyle}>
        {stats.map((stat, index) => (
          <div key={index} style={statItemStyle}>
            <div style={statValueStyle}>{stat.value}</div>
            <div style={statLabelStyle}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div style={{
        background: 'linear-gradient(135deg, #ff6b35 0%, #ffa500 100%)',
        borderRadius: '15px',
        padding: '60px 20px',
        textAlign: 'center',
        color: '#fff',
        marginTop: '40px'
      }}>
        <h2 style={{ fontSize: '2.5em', marginBottom: '20px' }}>Ready to Order?</h2>
        <p style={{ fontSize: '1.2em', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
          Download our app and get 50% off on your first order!
        </p>
        <button 
          style={{
            backgroundColor: '#fff',
            color: '#ff6b35',
            padding: '15px 40px',
            fontSize: '1.2em',
            fontWeight: '600',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Order Now 🍔
        </button>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        
        .about-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.12) !important;
        }
        
        @media (max-width: 768px) {
          h1 {
            font-size: 2.2em !important;
          }
          
          .about-card {
            flex-direction: column !important;
          }
          
          div[style*="width: 50%"] {
            width: 100% !important;
          }
          
          img[style*="width: 50%"] {
            width: 100% !important;
            height: 250px !important;
          }
        }
        
        @media (max-width: 480px) {
          h1 {
            font-size: 1.8em !important;
          }
          
          .stats-container {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}

export default About;