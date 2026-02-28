type ChoiceState = 'idle' | 'selected' | 'correct' | 'wrong' | 'reveal-correct';

interface ChoiceButtonProps {
  label: string;
  text: string;
  state: ChoiceState;
  disabled?: boolean;
  onClick: () => void;
}

const stateClasses: Record<ChoiceState, string> = {
  idle: 'bg-white hover:bg-[#FFF0F3] border-2 border-[#FFD6DF] hover:border-[#FF91A4] text-[#5C2F47] hover:shadow-md active:scale-[0.98]',
  selected: 'bg-[#FFF0F3] border-2 border-[#FF91A4] text-[#5C2F47] scale-[0.99]',
  correct: 'bg-[#D4F5E0] border-2 border-[#4CAF50] text-[#1A5C2F] shadow-md',
  wrong: 'bg-[#FFE4E8] border-2 border-[#FF6B8A] text-[#8B1A2F]',
  'reveal-correct': 'bg-[#D4F5E0] border-2 border-[#4CAF50] text-[#1A5C2F] opacity-90',
};

const stateIcon: Record<ChoiceState, string> = {
  idle: '',
  selected: '○',
  correct: '✓',
  wrong: '✗',
  'reveal-correct': '✓',
};

const CHOICE_LABELS = ['A', 'B', 'C', 'D'];

export function ChoiceButton({ label, text, state, disabled, onClick }: ChoiceButtonProps) {
  const labelIndex = CHOICE_LABELS.indexOf(label);

  return (
    <button
      className={`
        w-full flex items-start gap-3 p-4 rounded-2xl text-left
        transition-all duration-200 font-semibold
        disabled:cursor-not-allowed
        ${stateClasses[state]}
      `}
      disabled={disabled}
      onClick={onClick}
    >
      {/* Label badge */}
      <span className={`
        flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
        font-black text-sm shadow-sm
        ${state === 'correct' || state === 'reveal-correct'
          ? 'bg-[#4CAF50] text-white'
          : state === 'wrong'
            ? 'bg-[#FF6B8A] text-white'
            : 'bg-[#FF91A4] text-white'
        }
      `}>
        {stateIcon[state] || CHOICE_LABELS[labelIndex]}
      </span>

      {/* Choice text */}
      <span className="math-display pt-0.5 text-sm sm:text-base leading-relaxed">
        {text}
      </span>
    </button>
  );
}
