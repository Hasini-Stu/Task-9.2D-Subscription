import React from 'react';
import './FeaturedTutorials.css';

const FeaturedTutorials = () => {
  
  const tutorials = [
    {
      id: 1,
      title: "Tutorial's Name", //arays
      description: "blah",
      rating: 5,
      author: "username",
      image: "Tutorial image"
    },
    {
      id: 2,
      title: "Tutorial's Name",
      description: "blahhhh",
      rating: 5,
      author: "username",
      image: "Tutorial image"
    },
    {
      id: 3,
      title: "Tutorial's Name",
      description: "idk",
      rating: 4.9,
      author: "username",
      image: "Tutorial image"
    }
  ];

  return (
    <div className="featured-tutorials">
      <div className="container">
        <h2 className="section-title">Featured Tutorials</h2>
        
        <div className="tutorials-grid">
          {tutorials.map((tutorial) => (
            <div key={tutorial.id} className="tutorial-card">
              <div className="tutorial-image-placeholder">
                <span>{tutorial.image}</span>
              </div>
              <div className="tutorial-content">
                <h3 className="tutorial-title">{tutorial.title}</h3>
                <p className="tutorial-description">{tutorial.description}</p>
                <div className="tutorial-rating">
                  <span className="star">⭐</span>
                  <span>{tutorial.rating}</span>
                  <span className="author-name">{tutorial.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="see-all-button">
          <button className="btn-grey">See all tutorials</button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedTutorials; 