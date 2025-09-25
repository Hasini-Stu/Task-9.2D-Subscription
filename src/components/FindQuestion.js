import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import './FindQuestion.css';

const FindQuestion = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [expandedCard, setExpandedCard] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [questionToDelete, setQuestionToDelete] = useState(null);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const questionsRef = collection(db, 'posts');
      const q = query(questionsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const questionsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).filter(post => post.postType === 'question');
      
      setQuestions(questionsData);
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!questionToDelete) return;

    try {
      await deleteDoc(doc(db, 'posts', questionToDelete.id));
      setQuestions(questions.filter(q => q.id !== questionToDelete.id));
      setDeleteModalOpen(false);
      setQuestionToDelete(null);
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  const openDeleteModal = (question) => {
    setQuestionToDelete(question);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setQuestionToDelete(null);
  };

  const toggleCardExpansion = (questionId) => {
    setExpandedCard(expandedCard === questionId ? null : questionId);
  };

  // Get unique tags from all questions
  const availableTags = [...new Set(questions.flatMap(q => q.tags || []))].map(tag => ({
    key: tag,
    text: tag,
    value: tag
  }));

  // Filter questions based on search term and selected tag
  const filteredQuestions = questions.filter(question => {
    const matchesSearch = question.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || (question.tags && question.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  if (loading) {
    return (
      <div className="container find-question-container">
        <div className="loading">Loading questions...</div>
      </div>
    );
  }

  return (
    <div className="container find-question-container">
      <h1 className="page-title">Find Questions</h1>
      
      {/* Filters Section */}
      <div className="filters-section">
        <div className="filter-row">
          <input
            type="text"
            placeholder="Search by question title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="tag-filter"
          >
            <option value="">All Tags</option>
            {availableTags.map(tag => (
              <option key={tag.key} value={tag.value}>
                {tag.text}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="questions-list">
        {filteredQuestions.length === 0 ? (
          <div className="no-questions">
            <div className="no-questions-icon">❓</div>
            <h3>No questions found</h3>
            <p>Try adjusting your search criteria or check back later for new questions.</p>
          </div>
        ) : (
          filteredQuestions.map(question => (
            <div key={question.id} className="question-card">
              <div className="question-header">
                <h3 className="question-title">
                  {question.title}
                </h3>
                {isAuthenticated && user && user.uid === question.authorId && (
                  <button
                    className="delete-button"
                    onClick={() => openDeleteModal(question)}
                    title="Delete question"
                  >
                    🗑️
                  </button>
                )}
              </div>
              
              <div className="question-meta">
                <span className="meta-item">
                  📅 {question.createdAt?.toDate?.()?.toLocaleDateString() || 'Unknown date'}
                </span>
                <span className="meta-item">
                  👤 {question.authorEmail || 'Anonymous'}
                </span>
              </div>
              
              <div className="question-description">
                {expandedCard === question.id ? (
                  <div>
                    <p>{question.articleText}</p>
                    {question.codeContent && (
                      <div className="code-snippet">
                        <h4>Code:</h4>
                        <pre><code>{question.codeContent}</code></pre>
                      </div>
                    )}
                  </div>
                ) : (
                  <p>{question.articleText?.substring(0, 200)}...</p>
                )}
              </div>

              {question.tags && question.tags.length > 0 && expandedCard !== question.id && (
                <div className="question-tags">
                  {question.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="question-actions">
                <button
                  className="expand-button"
                  onClick={() => toggleCardExpansion(question.id)}
                >
                  {expandedCard === question.id ? 'Show Less' : 'Show Details'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>🗑️ Delete Question</h3>
            </div>
            <div className="modal-content">
              <p>Are you sure you want to delete this question?</p>
              <p><strong>{questionToDelete?.title}</strong></p>
              <p>This action cannot be undone.</p>
            </div>
            <div className="modal-actions">
              <button onClick={closeDeleteModal} className="cancel-button">
                Cancel
              </button>
              <button onClick={handleDeleteQuestion} className="delete-confirm-button">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindQuestion;