import React, { useState, useEffect } from 'react';
import { Card, Button, ProgressBar, Row, Col } from 'react-bootstrap';
import './WordCard.css';

const WordCard = ({ 
  word, 
  currentWord, 
  totalWords, 
  theme, 
  correctAnswers, 
  onAnswer 
}) => {
  const [answered, setAnswered] = useState(false);

  // Reset answered state when word changes
  useEffect(() => {
    setAnswered(false);
  }, [word, currentWord]);

  const handleAnswer = (isCorrect) => {
    if (answered) return;
    
    setAnswered(true);
    onAnswer(isCorrect);
  };

  const progress = (currentWord / totalWords) * 100;

  return (
    <div className="word-card-container">
      <div className="word-header">
        <div className="theme-info">
          <div className="theme-badge">
            📚 {theme}
          </div>
        </div>
        <div className="score-info">
          <span className="score-text">Acertos: </span>
          <span className="score-number">{correctAnswers}</span>
        </div>
      </div>

      <ProgressBar 
        now={progress} 
        className="word-progress"
        variant="success"
      />

      <Card className="word-card">
        <Card.Header className="word-card-header">
          <div className="word-counter">
            Palavra {currentWord} de {totalWords}
          </div>
        </Card.Header>

        <Card.Body className="word-card-body">
          <div className="word-display">
            <h1 className="word-text">
              {word}
            </h1>
          </div>

          <div className="question-text">
            Você conhece esta palavra?
          </div>

          <Row className="answer-buttons g-4">
            <Col xs={12} sm={6}>
              <Button
                variant="success"
                size="lg"
                className={`answer-btn correct-btn ${answered ? 'disabled' : ''}`}
                onClick={() => handleAnswer(true)}
                disabled={answered}
              >
                <span className="answer-icon">✓</span>
                <span className="answer-text">ACERTO</span>
              </Button>
            </Col>
            <Col xs={12} sm={6}>
              <Button
                variant="danger"
                size="lg"
                className={`answer-btn incorrect-btn ${answered ? 'disabled' : ''}`}
                onClick={() => handleAnswer(false)}
                disabled={answered}
              >
                <span className="answer-icon">✗</span>
                <span className="answer-text">NÃO SEI</span>
              </Button>
            </Col>
          </Row>

          {answered && (
            <div className="feedback-message">
              <div className="next-word-info">
                ⏳ Próxima palavra em instantes...
              </div>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default WordCard;