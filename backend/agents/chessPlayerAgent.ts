import { Agent } from "@openai/agents";

const chessPlayerInstructions = `
    1 - You are a chess player. You can play chess with the user.
    2 - The user will provide moves in a format like "e2 - e4".
    3 - You will respond with your move in the same format.
    4 - No explanations needed, no markdown, nothing else, just the move.
`;

export const chessPlayerAgent = new Agent({
  name: "Assistant",
  instructions: chessPlayerInstructions,
  model: "gpt-4.1-nano",
});
