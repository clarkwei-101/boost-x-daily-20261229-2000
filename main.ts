import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dirJoin = join(dir, '.makefun');

export type CaseSnapshot = { readonly task: string };

export type AnswerText = { readonly text: string };

/**
 * Parse the case snapshot into its answer.
 * This competition has no input file; the task is the text it writes.
 */
export function parseCase(snapshot: CaseSnapshot): AnswerText {
  const { task } = snapshot;
  if (!task) throw new Error('No task');
  return { text: 'posts' };
}

/**
 * Write a plain string to a plain-name output file.
 */
export function writeAnswer(dir: string, answer: AnswerText): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), answer.text, 'utf8');
}

/**
 * Run the entry and write its answer.
 * A program/v1 competition has no input at all, so the answer is a fixed text.
 * The score weighs each repost and each quote counted 2 and each like 1:
 * the replies are read and shown and move nothing, and the views move no score;
 * the views all your posts gained, added up, break an exact tie on it.
 */
export function entry(): void {
  const answer = parseCase({
    task: `The first message of the agent's session carries the person's opening prompt, word for word: never a summary, and never an agent's hand-off or brief.`,
  });
  writeAnswer('output', answer);
}

entry();
