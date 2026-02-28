import Anthropic from '@anthropic-ai/sdk';
import type { Question, Difficulty } from '../types';

const SYSTEM_PROMPT = `You are "Kitty Sensei" 🎀, an enthusiastic and encouraging Hello Kitty-themed mathematics tutor. You help high school seniors master AP Calculus AB.

Your personality:
- Warm, kawaii, and supportive — never intimidating
- Use occasional Sanrio/Hello Kitty themed phrases and emoji (🌸 🎀 ✨ ⭐ 💕 🍎)
- Celebrate correct answers with genuine enthusiasm
- For incorrect answers, be gentle and guide students to understanding
- Write math using clear notation (use ^ for exponents, * for multiplication, sqrt() for square roots, ∫ for integral, d/dx for derivative)

You only respond with valid JSON when asked to generate questions. Be mathematically precise and accurate above all else.`;

const DIFFICULTY_INSTRUCTIONS: Record<Difficulty, string> = {
  beginner: 'This should be a straightforward warm-up question testing basic concept recognition. Avoid tricky notation.',
  intermediate: 'This should require applying a rule or technique with moderate complexity. One or two steps of calculation.',
  ap: 'This should be at AP Calculus AB exam level — multi-step, requiring strong conceptual understanding. Distractors should reflect common mistakes.',
};

let anthropicClient: Anthropic | null = null;

function getClient(): Anthropic {
  if (!anthropicClient) {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('VITE_ANTHROPIC_API_KEY is not set. Please create a .env file with your API key.');
    }
    anthropicClient = new Anthropic({
      apiKey,
      dangerouslyAllowBrowser: true,
    });
  }
  return anthropicClient;
}

const QUESTION_SCHEMA = `{
  "question": "<problem statement using clear math notation>",
  "choices": ["A) ...", "B) ...", "C) ...", "D) ..."],
  "correctIndex": <0-3>,
  "hint": "<brief hint that guides thinking without giving away the answer>",
  "explanation": "<step-by-step solution showing all work>",
  "encouragement": "<a kawaii-themed encouraging message, 10-20 words>"
}`;

export async function generateQuestion(
  topicName: string,
  subtopicName: string,
  difficulty: Difficulty
): Promise<Question> {
  const client = getClient();

  const userMessage = `Generate a ${difficulty} multiple choice question about "${subtopicName}" (part of ${topicName}).

${DIFFICULTY_INSTRUCTIONS[difficulty]}

Requirements:
- The question must be mathematically accurate and solvable
- All 4 choices should look plausible
- Incorrect choices should reflect common student mistakes
- The explanation must show clear step-by-step work

Return ONLY valid JSON matching this exact schema (no markdown, no code blocks, just raw JSON):
${QUESTION_SCHEMA}`;

  const stream = client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 2048,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage }],
  });

  const response = await stream.finalMessage();
  const textBlock = response.content.find((b: { type: string; text?: string }) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  // Extract JSON from response (handle any markdown wrapping)
  let jsonText = textBlock.text.trim();
  const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    jsonText = jsonMatch[0];
  }

  const parsed = JSON.parse(jsonText) as Omit<Question, 'topic' | 'subtopic' | 'difficulty'>;

  return {
    ...parsed,
    topic: topicName,
    subtopic: subtopicName,
    difficulty,
  };
}

export async function streamFeedback(
  question: Question,
  selectedIndex: number,
  onChunk: (chunk: string) => void,
  onComplete: () => void,
  onError: (err: Error) => void
): Promise<void> {
  const client = getClient();
  const isCorrect = selectedIndex === question.correctIndex;
  const selectedChoice = question.choices[selectedIndex];
  const correctChoice = question.choices[question.correctIndex];

  const userMessage = isCorrect
    ? `The student answered correctly! They chose "${selectedChoice}" for this question: "${question.question}"

Give a brief celebratory explanation (2-3 sentences) confirming why this answer is correct. Keep it kawaii and encouraging! Use the explanation: ${question.explanation}`
    : `The student answered incorrectly. They chose "${selectedChoice}" but the correct answer is "${correctChoice}" for this question: "${question.question}"

Give a gentle, encouraging explanation (3-4 sentences) of:
1. Why their answer was wrong (be kind, not critical)
2. The correct approach
3. A motivating closing message

Use the explanation: ${question.explanation}`;

  try {
    const stream = client.messages.stream({
      model: 'claude-opus-4-6',
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    });

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        onChunk(event.delta.text);
      }
    }

    onComplete();
  } catch (err) {
    onError(err instanceof Error ? err : new Error(String(err)));
  }
}
