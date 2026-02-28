import { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { generateQuestion, streamFeedback } from '../services/claude';
import { getTopicById } from '../data/curriculum';
import { Header } from '../components/layout/Header';
import { FloatingPetals } from '../components/layout/FloatingPetals';
import { ScoreHUD } from '../components/game/ScoreHUD';
import { QuestionCard } from '../components/game/QuestionCard';
import { ChoiceButton } from '../components/game/ChoiceButton';
import { FeedbackPanel } from '../components/game/FeedbackPanel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { KittySensei } from '../components/ui/KittySensei';
import type { Question, Difficulty } from '../types';

type PageState = 'generating' | 'answering' | 'feedback' | 'error';

export function PracticePage() {
  const { topicId } = useParams<{ topicId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const difficulty = (searchParams.get('difficulty') ?? 'beginner') as Difficulty;

  const { startSession, recordAnswer, currentSession } = useGameStore();

  const [pageState, setPageState] = useState<PageState>('generating');
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [isFeedbackStreaming, setIsFeedbackStreaming] = useState(false);
  const [isFirstTry, setIsFirstTry] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [questionNumber, setQuestionNumber] = useState(1);

  const topic = getTopicById(topicId ?? '');

  // Pick a random subtopic for variety
  const getRandomSubtopic = useCallback(() => {
    if (!topic) return null;
    return topic.subtopics[Math.floor(Math.random() * topic.subtopics.length)];
  }, [topic]);

  const loadQuestion = useCallback(async () => {
    if (!topic) return;
    setPageState('generating');
    setQuestion(null);
    setSelectedIndex(null);
    setFeedbackText('');
    setIsFirstTry(true);
    setShowHint(false);

    const subtopic = getRandomSubtopic();
    if (!subtopic) return;

    try {
      const q = await generateQuestion(topic.island, subtopic.name, difficulty);
      setQuestion(q);
      setPageState('answering');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to generate question');
      setPageState('error');
    }
  }, [topic, difficulty, getRandomSubtopic]);

  // Init
  useEffect(() => {
    if (!topic) {
      navigate('/map');
      return;
    }
    startSession(topic.id, difficulty);
    loadQuestion();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChoiceSelect = (index: number) => {
    if (selectedIndex !== null || pageState !== 'answering') return;

    setSelectedIndex(index);
    const isCorrect = index === question!.correctIndex;

    // Record before showing hint
    recordAnswer(isCorrect, isFirstTry);

    // Start streaming feedback
    setPageState('feedback');
    setIsFeedbackStreaming(true);

    streamFeedback(
      question!,
      index,
      (chunk) => setFeedbackText(prev => prev + chunk),
      () => setIsFeedbackStreaming(false),
      (err) => {
        setErrorMessage(err.message);
        setIsFeedbackStreaming(false);
      }
    );
  };

  const handleNext = () => {
    setQuestionNumber(n => n + 1);
    loadQuestion();
  };

  const handleViewResults = () => {
    navigate('/results');
  };

  const isCorrect = selectedIndex !== null && question !== null && selectedIndex === question.correctIndex;
  const sessionStars = currentSession?.starsEarned ?? 0;
  const sessionPoints = currentSession?.kittyPointsEarned ?? 0;
  const questionsAnswered = currentSession?.questionsAnswered ?? 0;

  const starsForQuestion = isCorrect ? (isFirstTry ? 3 : 2) : 0;
  const pointsForQuestion = isCorrect ? (isFirstTry ? 100 : 50) : 0;

  if (!topic) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFE4EF] via-[#FFF5F7] to-[#F9F0FF] relative">
      <FloatingPetals />
      <Header />

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-4">
        {/* HUD */}
        <div className="mb-4">
          <ScoreHUD
            questionsAnswered={questionsAnswered}
            sessionStars={sessionStars}
            sessionPoints={sessionPoints}
          />
        </div>

        {/* Topic badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">{topic.emoji}</span>
          <div>
            <p className="font-black text-[#3D1A2A] text-sm">{topic.name}</p>
            <p className="text-[#9A6675] text-xs font-semibold">{topic.island}</p>
          </div>
        </div>

        {/* GENERATING */}
        {pageState === 'generating' && (
          <Card className="text-center py-12">
            <KittySensei mood="thinking" size="md" className="mx-auto mb-4" />
            <p className="font-black text-[#5C2F47] text-lg mb-2">
              Kitty Sensei is writing your question...
            </p>
            <div className="flex justify-center gap-2 mt-3">
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  className="w-3 h-3 bg-[#FF91A4] rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </Card>
        )}

        {/* ERROR */}
        {pageState === 'error' && (
          <Card className="text-center py-8">
            <p className="text-4xl mb-3">😿</p>
            <p className="font-black text-[#5C2F47] text-lg mb-2">Oops! Something went wrong</p>
            <p className="text-[#9A6675] text-sm mb-4 font-semibold">{errorMessage}</p>
            {errorMessage.includes('API key') && (
              <p className="text-[#FF91A4] text-sm font-bold mb-4">
                Create a <code>.env</code> file in the project root with:<br />
                <code className="bg-[#FFF0F3] px-2 py-1 rounded">VITE_ANTHROPIC_API_KEY=your_key</code>
              </p>
            )}
            <Button onClick={loadQuestion}>Try Again 🌸</Button>
          </Card>
        )}

        {/* ANSWERING + FEEDBACK */}
        {question && (pageState === 'answering' || pageState === 'feedback') && (
          <div className="space-y-4">
            {/* Question */}
            <QuestionCard question={question} questionNumber={questionNumber} />

            {/* Choices */}
            <div className="space-y-2.5">
              {question.choices.map((choice, i) => {
                let state: 'idle' | 'selected' | 'correct' | 'wrong' | 'reveal-correct' = 'idle';
                if (selectedIndex !== null) {
                  if (i === question.correctIndex) {
                    state = i === selectedIndex ? 'correct' : 'reveal-correct';
                  } else if (i === selectedIndex) {
                    state = 'wrong';
                  }
                }

                const choiceLabels = ['A', 'B', 'C', 'D'];
                return (
                  <ChoiceButton
                    key={i}
                    label={choiceLabels[i]}
                    text={choice.replace(/^[A-D]\)\s*/, '')}
                    state={state}
                    disabled={selectedIndex !== null}
                    onClick={() => handleChoiceSelect(i)}
                  />
                );
              })}
            </div>

            {/* Hint button (before answering) */}
            {pageState === 'answering' && question.hint && !showHint && (
              <button
                onClick={() => {
                  setShowHint(true);
                  setIsFirstTry(false);
                }}
                className="text-sm font-bold text-[#C77DDE] hover:text-[#9B50C8] flex items-center gap-1 underline underline-offset-2 mx-auto"
              >
                <span>🌸</span> Show hint (costs 1 star)
              </button>
            )}

            {showHint && pageState === 'answering' && (
              <div className="bg-[#F9F0FF] rounded-2xl px-4 py-3 border border-[#E8D0FF]">
                <p className="text-sm font-semibold text-[#5C2F47]">
                  <span className="font-black text-[#C77DDE]">💜 Hint: </span>
                  {question.hint}
                </p>
              </div>
            )}

            {/* Feedback panel */}
            {pageState === 'feedback' && selectedIndex !== null && (
              <FeedbackPanel
                isCorrect={isCorrect}
                feedbackText={feedbackText}
                isStreaming={isFeedbackStreaming}
                stars={starsForQuestion}
                points={pointsForQuestion}
                encouragement={question.encouragement}
              />
            )}

            {/* Next / Results buttons */}
            {pageState === 'feedback' && !isFeedbackStreaming && feedbackText && (
              <div className="flex gap-3 pt-2">
                {questionsAnswered < 9 ? (
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1 font-black"
                    onClick={handleNext}
                  >
                    Next Question 🌸
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1 font-black"
                    onClick={handleViewResults}
                  >
                    See Results! ⭐
                  </Button>
                )}
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/map')}
                >
                  🏝️ Map
                </Button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
