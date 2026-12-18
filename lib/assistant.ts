// Shared answer types for "Ask the Atlas". Answers are composed on the device
// (lib/chat/atlasChat.ts → lib/localAssistant.ts); there is no server route.
export type ChatMsg = { role: 'user' | 'assistant'; content: string };
export type Citation = { type: 'building' | 'architect'; id: number | null; name: string };
export type AtlasAnswer = { answer: string; citations: Citation[]; mapFocus: number[] };
