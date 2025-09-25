import React from 'react';
import './FeaturedArticles.css';

const FeaturedArticles = () => {
  
  const articles = [
    {
      id: 1,
      title: "Article's Name", //customise later :)
      description: "blah",
      rating: 5,
      author: "Author's name",
      image: "Article image"
    },
    {
      id: 2,
      title: "Article's Name",
      description: "blah2",
      rating: 5,
      author: "Author's name",
      image: "Article image"
    },
    {
      id: 3,
      title: "Article's Name",
      description: "blah3",
      rating: 5,
      author: "Author's name",
      image: "Article image"
    }
  ];

  return (
    <div className="featured-articles">
      <div className="container">
        <h2 className="section-title">Featured Articles</h2>
        
        <div className="articles-grid">
          {articles.map((article) => (
            <div key={article.id} className="article-card">
              <div className="article-image-placeholder">
                <span>{article.image}</span>
              </div>
              <div className="article-content">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-description">{article.description}</p>
                <div className="article-rating">
                  <span className="star">⭐</span>
                  <span>{article.rating}</span>
                  <span className="author-name">{article.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="see-all-button">
          <button className="btn-grey">See all articles</button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedArticles; 