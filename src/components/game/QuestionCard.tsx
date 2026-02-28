import { Card } from '../ui/Card';
import type { Question, Difficulty } from '../../types';
import { DIFFICULTY_LABELS } from '../../data/curriculum';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
}

export function QuestionCard({ question, questionNumber }: QuestionCardProps) {
  const diffLabel = DIFFICULTY_LABELS[question.difficulty as Difficulty];

  return (
    <Card className="w-full">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-[#FF91A4] text-white font-black rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-sm">
            {questionNumber}
          </span>
          <span className="text-[#9A6675] font-semibold text-sm">
            {question.subtopic}
          </span>
        </div>
        <span className="bg-[#FFF0F3] text-[#FF6B8A] font-bold text-xs rounded-full px-3 py-1 border border-[#FFD6DF] whitespace-nowrap">
          {diffLabel?.emoji} {diffLabel?.label}
        </span>
      </div>

      <div className="math-display font-semibold text-[#3D1A2A] leading-relaxed text-base sm:text-lg">
        {question.question}
      </div>
    </Card>
  );
}
