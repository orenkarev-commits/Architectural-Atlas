// One chat turn for the Ask screen, entirely on the device: the atlas-chat engine reads the
// loose message (Hebrew, misspellings, "it", "the one next to it"), then the Atlas's own
// composer (lib/localAssistant.ts) answers from data/*.ts. Nothing leaves the phone.
import { createChat, type ChatMemory, type Understood } from './engine';
import { atlasAdapter } from './atlasAdapter';
import { answerLocally } from '../localAssistant';
import type { AtlasAnswer, Citation } from '../assistant';

const chat = createChat(atlasAdapter);
export const emptyMemory: ChatMemory = { focus: [] };

export type ChatTurn = AtlasAnswer & { memory: ChatMemory; understood: Understood; clarifying: boolean };

function keyOf(c: Citation): string {
  return c.type === 'building' ? `b:${c.id}` : `a:${c.name}`;
}

export function chatTurn(message: string, memory: ChatMemory = emptyMemory): ChatTurn {
  const u = chat.understand(message, memory);
  if (u.clarify) {
    return { answer: u.clarify.question, citations: [], mapFocus: [], memory: chat.remember(memory, u, []), understood: u, clarifying: true };
  }
  // Nothing in the Atlas matched, and the message names something we do not hold:
  // say so instead of letting a loose keyword pick a building.
  if (!u.entities.length && u.unknown.length && !memory.focus.length) {
    const what = u.unknown.join(' ');
    const answer = u.lang === 'he'
      ? `לא מצאתי את "${what}" באטלס, ולכן לא אנחש. נסו שם של בניין, אדריכל, רחוב או סגנון.`
      : `I can't find “${what}” in the Atlas, so I won't guess. Try a building, architect, street or style the Atlas holds.`;
    return { answer, citations: [], mapFocus: [], memory: chat.remember(memory, u, []), understood: u, clarifying: false };
  }
  const res = answerLocally(u.rewritten);
  let answer = res.answer;
  if (u.nearby) {
    answer = `The nearest building to ${u.nearby.from.name} in the Atlas is ${u.nearby.to.name}, about ${u.nearby.metres} m away. ${answer}`;
  }
  if (u.lang === 'he') answer = `${chat.copy.heLead}\n${answer}`;
  return { ...res, answer, memory: chat.remember(memory, u, res.citations.map(keyOf)), understood: u, clarifying: false };
}
