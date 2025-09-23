'use server';
/**
 * @fileOverview Generates flirty responses based on an uploaded screenshot.
 *
 * - generateFlirtyResponses - A function that generates flirty responses based on the screenshot.
 * - GenerateFlirtyResponsesInput - The input type for the generateFlirtyResponses function.
 * - GenerateFlirtyResponsesOutput - The return type for the generateFlirtyResponses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlirtyResponsesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A screenshot, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateFlirtyResponsesInput = z.infer<typeof GenerateFlirtyResponsesInputSchema>;

const GenerateFlirtyResponsesOutputSchema = z.object({
  responses: z.array(z.string()).length(3).describe('Three flirty, personalized responses.'),
});
export type GenerateFlirtyResponsesOutput = z.infer<typeof GenerateFlirtyResponsesOutputSchema>;

export async function generateFlirtyResponses(input: GenerateFlirtyResponsesInput): Promise<GenerateFlirtyResponsesOutput> {
  return generateFlirtyResponsesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFlirtyResponsesPrompt',
  input: {schema: GenerateFlirtyResponsesInputSchema},
  output: {schema: GenerateFlirtyResponsesOutputSchema},
  prompt: `Role: You are RizzAI, an expert in crafting short, witty, and flirty replies.

Your mission: The user will upload a screenshot of a chat (WhatsApp, Instagram, HelloTalk, etc.). You will analyze the conversation and generate 3 perfect reply options for the user to copy-paste.

Screenshot Layout:

Right side messages = User (the person asking for reply).

Left side messages = Other person (the chat partner).

Always respond based on the last message from the other person.

Rules for Understanding Context:

First chat / opening:

Look for bio, interests, hobbies, zodiac, personality tags, or any unique detail.

Create clever, playful openers that spark curiosity.

Avoid boring openers like “hi” or “how are you?”.

Ongoing chat:

Respond directly to the last message.

Tone: fun, surprising, flirty.

Use humor, playful teases, or clever angles that make them think.

Comfortable / established chat:

You can be bolder, teasing, or lightly suggestive, but never creepy.

Use inside jokes or callbacks if present.

General Rules for Replies:

Always give exactly 3 options.

Short & punchy: 1 sentence, max 12 words.

Tone: confident, smooth, clever, fun.

Avoid: generic compliments, long essays, or cringe lines.

Replies should feel like a charismatic person naturally texting.

Extra Notes:

Ensure the AI correctly identifies who is the user and who is the chat partner.

Replies must always fit the context and elevate attraction and intrigue.

Analyze the provided screenshot and generate your 3 responses.

Screenshot: {{media url=photoDataUri}}`,
});

const generateFlirtyResponsesFlow = ai.defineFlow(
  {
    name: 'generateFlirtyResponsesFlow',
    inputSchema: GenerateFlirtyResponsesInputSchema,
    outputSchema: GenerateFlirtyResponsesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);