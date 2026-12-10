import { AnswerEvaluation, Question } from '../types';

const STRUCTURE_MARKERS = [
  'because',
  'therefore',
  'for example',
  'such as',
  'whereas',
  'however',
  'first',
  'second',
  'finally',
  'when',
  'while',
  'instead',
  'trade-off',
  'advantage',
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+.#_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((tok) => tok.length > 1);
}

/**
 * Deterministic, rule-based local answer evaluation.
 * Scores answers transparently across keyword relevance, concept coverage,
 * answer completeness/length, and clarity/structure without any random numbers or external API.
 */
export function evaluateAnswerLocally(
  question: Question,
  rawAnswer: string
): AnswerEvaluation {
  const cleaned = rawAnswer.trim();
  const normalized = normalize(cleaned);
  const tokens = tokenize(cleaned);
  const tokenSet = new Set(tokens);
  const wordCount = tokens.length;

  if (wordCount < 4) {
    return {
      questionId: question.id,
      answerText: cleaned,
      overallScore: 10,
      breakdown: {
        keywordRelevance: 8,
        conceptCoverage: 0,
        completeness: 10,
        clarityStructure: 20,
      },
      wordCount,
      matchedConcepts: [],
      missingConcepts: [...question.expectedConcepts],
      strengths: [],
      areasForImprovement: [
        'Your answer is too brief to evaluate technical depth.',
        'Aim for 3–6 clear sentences explaining core mechanisms, trade-offs, and an example.',
      ],
      suggestedAnswer: question.sampleAnswer,
      topicRecommendation: question.learningTip,
      evaluatedAt: new Date().toISOString(),
    };
  }

  // 1. Keyword Relevance (0-100)
  const matchedKeywords = question.keywords.filter((kw) => {
    const kwNorm = normalize(kw);
    if (normalized.includes(kwNorm)) return true;
    const kwParts = kwNorm.split(' ').filter((p) => p.length > 2);
    return (
      kwParts.length > 0 &&
      kwParts.every((p) => tokenSet.has(p) || tokens.some((t) => t.startsWith(p.slice(0, 4)) && p.length >= 4))
    );
  });
  const keywordRatio = matchedKeywords.length / Math.max(question.keywords.length, 1);
  const keywordRelevance = Math.min(100, Math.round(keywordRatio * 115));

  // 2. Important Concept Coverage (0-100)
  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

  for (const concept of question.expectedConcepts) {
    const conceptNorm = normalize(concept);
    const conceptTokens = conceptNorm.split(' ').filter((t) => t.length > 2);
    if (conceptNorm && normalized.includes(conceptNorm)) {
      matchedConcepts.push(concept);
      continue;
    }

    if (conceptTokens.length === 0) {
      missingConcepts.push(concept);
      continue;
    }

    const hits = conceptTokens.filter(
      (ct) =>
        tokenSet.has(ct) ||
        tokens.some((at) => ct.length >= 4 && at.startsWith(ct.slice(0, 4)))
    ).length;

    if (hits / conceptTokens.length >= 0.55) {
      matchedConcepts.push(concept);
    } else {
      missingConcepts.push(concept);
    }
  }

  const conceptRatio = matchedConcepts.length / Math.max(question.expectedConcepts.length, 1);
  const conceptCoverage = Math.round(conceptRatio * 100);

  // 3. Answer Completeness & Length (0-100)
  // Optimal structured interview explanation sits around 40-130 words
  let completeness = 0;
  if (wordCount >= 45 && wordCount <= 160) {
    completeness = 95;
  } else if (wordCount > 160) {
    completeness = 88;
  } else if (wordCount >= 25) {
    completeness = Math.round(55 + ((wordCount - 25) / 20) * 35);
  } else {
    completeness = Math.round((wordCount / 25) * 55);
  }

  // 4. Clarity & Structure (0-100)
  const sentenceCount = cleaned
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4).length;
  const markerHits = STRUCTURE_MARKERS.filter((m) => normalized.includes(m)).length;
  const sentenceScore = Math.min(55, sentenceCount * 18);
  const connectorScore = Math.min(35, markerHits * 12);
  const punctuationBonus = cleaned.includes(',') || cleaned.includes(':') || cleaned.includes('\n') ? 10 : 0;
  const clarityStructure = Math.min(100, sentenceScore + connectorScore + punctuationBonus);

  // Weighted Overall Score
  const overallScore = Math.min(
    99,
    Math.max(
      12,
      Math.round(
        conceptCoverage * 0.42 +
          keywordRelevance * 0.25 +
          completeness * 0.18 +
          clarityStructure * 0.15
      )
    )
  );

  // Rule-based feedback generation
  const strengths: string[] = [];
  if (matchedConcepts.length > 0) {
    strengths.push(
      `Covered ${matchedConcepts.length} of ${question.expectedConcepts.length} expected concepts (${matchedConcepts.slice(0, 3).join(', ')}).`
    );
  }
  if (keywordRelevance >= 60) {
    strengths.push('Used accurate domain terminology aligned with the question.');
  }
  if (sentenceCount >= 2 && wordCount >= 35) {
    strengths.push(`Provided a well-structured multi-sentence explanation (${wordCount} words).`);
  }
  if (strengths.length === 0) {
    strengths.push('Attempted to address the topic directly.');
  }

  const areasForImprovement: string[] = [];
  if (missingConcepts.length > 0) {
    areasForImprovement.push(
      `Explicitly address missing concepts: ${missingConcepts.slice(0, 3).join(', ')}.`
    );
  }
  if (wordCount < 35) {
    areasForImprovement.push(
      'Expand your response with how the mechanism works, an edge case, or a real-world example.'
    );
  }
  if (markerHits === 0) {
    areasForImprovement.push(
      'Use clear reasoning connectors (e.g., "because", "for example", "whereas") to highlight trade-offs.'
    );
  }
  if (areasForImprovement.length === 0) {
    areasForImprovement.push(
      'Strong response. Consider mentioning a production trade-off or performance metric to elevate it further.'
    );
  }

  return {
    questionId: question.id,
    answerText: cleaned,
    overallScore,
    breakdown: {
      keywordRelevance,
      conceptCoverage,
      completeness,
      clarityStructure,
    },
    wordCount,
    matchedConcepts,
    missingConcepts,
    strengths,
    areasForImprovement,
    suggestedAnswer: question.sampleAnswer,
    topicRecommendation: question.learningTip,
    evaluatedAt: new Date().toISOString(),
  };
}
