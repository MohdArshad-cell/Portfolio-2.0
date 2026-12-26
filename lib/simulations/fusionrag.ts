export const corpus = {
  A: "WORKER_RETRIES sets the maximum number of retries for a failed job.",
  B: "Workers try failed jobs again after a delay.",
  C: "WORKER_TIMEOUT sets the deadline for a single attempt.",
};
type Source = keyof typeof corpus;
interface Example {
  question: string;
  keyword: Source[];
  vector: Source[];
  answer?: string;
}
export const examples: Example[] = [
  { question: "Which setting limits how often workers try again?", keyword: ["B","A","C"], vector: ["A","C","B"],
    answer: "Set WORKER_RETRIES to limit retries." },
  { question: "What does WORKER_TIMEOUT control?", keyword: ["C","A","B"], vector: ["C","B","A"],
    answer: "It limits the duration of one attempt." },
  { question: "What is the default retry count?", keyword: ["A","C","B"], vector: ["B","A","C"] },
];

export function rank({ keyword, vector }: Example) {
  return keyword.map((id, index) => {
    const bm25 = index + 1;
    const semantic = vector.indexOf(id) + 1;
    return { id, bm25, semantic, score: 1 / (60 + bm25) + 1 / (60 + semantic) };
  }).sort((a,b) => b.score - a.score || a.bm25 - b.bm25);
}
