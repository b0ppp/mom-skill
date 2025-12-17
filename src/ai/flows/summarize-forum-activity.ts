'use server';
/**
 * @fileOverview An AI agent that summarizes forum activity and highlights trending discussions for content moderation and topic identification.
 *
 * - summarizeForumActivity - A function that summarizes forum activity.
 * - SummarizeForumActivityInput - The input type for the summarizeForumActivity function.
 * - SummarizeForumActivityOutput - The return type for the summarizeForumActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeForumActivityInputSchema = z.object({
  forumPosts: z.array(z.string()).describe('An array of forum post contents.'),
});
export type SummarizeForumActivityInput = z.infer<typeof SummarizeForumActivityInputSchema>;

const SummarizeForumActivityOutputSchema = z.object({
  summary: z.string().describe('A summary of the forum activity.'),
  trendingTopics: z.array(z.string()).describe('A list of trending topics in the forum.'),
});
export type SummarizeForumActivityOutput = z.infer<typeof SummarizeForumActivityOutputSchema>;

export async function summarizeForumActivity(input: SummarizeForumActivityInput): Promise<SummarizeForumActivityOutput> {
  return summarizeForumActivityFlow(input);
}

const summarizeForumActivityPrompt = ai.definePrompt({
  name: 'summarizeForumActivityPrompt',
  input: {schema: SummarizeForumActivityInputSchema},
  output: {schema: SummarizeForumActivityOutputSchema},
  prompt: `You are an AI assistant helping to moderate a community forum.
  Your task is to summarize the recent activity in the forum and identify trending topics.

  Here are the forum posts:
  {{#each forumPosts}}
  - {{{this}}}
  {{/each}}

  Please provide a concise summary of the forum activity and list the trending topics.
  Format the trending topics as bullet points.

  Summary:
  
  Trending Topics:
  `,
});

const summarizeForumActivityFlow = ai.defineFlow(
  {
    name: 'summarizeForumActivityFlow',
    inputSchema: SummarizeForumActivityInputSchema,
    outputSchema: SummarizeForumActivityOutputSchema,
  },
  async input => {
    const {output} = await summarizeForumActivityPrompt(input);
    return output!;
  }
);
