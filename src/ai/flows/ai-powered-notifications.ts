'use server';

/**
 * @fileOverview An AI-powered notification flow that suggests jobs, workshops, or community posts.
 *
 * - aiPoweredNotifications - A function that generates personalized notifications.
 * - AIPoweredNotificationsInput - The input type for the aiPoweredNotifications function.
 * - AIPoweredNotificationsOutput - The return type for the aiPoweredNotifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredNotificationsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The profile of the user, including their skills, interests, and past activity.'),
  availableJobs: z.string().describe('The available jobs on the platform.'),
  availableWorkshops: z.string().describe('The available workshops on the platform.'),
  communityPosts: z.string().describe('The latest community posts on the platform.'),
});
export type AIPoweredNotificationsInput = z.infer<typeof AIPoweredNotificationsInputSchema>;

const AIPoweredNotificationsOutputSchema = z.object({
  suggestedJobs: z.string().describe('Suggested jobs for the user.'),
  suggestedWorkshops: z.string().describe('Suggested workshops for the user.'),
  suggestedCommunityPosts: z.string().describe('Suggested community posts for the user.'),
});
export type AIPoweredNotificationsOutput = z.infer<typeof AIPoweredNotificationsOutputSchema>;

export async function aiPoweredNotifications(input: AIPoweredNotificationsInput): Promise<AIPoweredNotificationsOutput> {
  return aiPoweredNotificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredNotificationsPrompt',
  input: {schema: AIPoweredNotificationsInputSchema},
  output: {schema: AIPoweredNotificationsOutputSchema},
  prompt: `You are an AI assistant that analyzes a user's profile, available jobs, workshops, and community posts to generate personalized notifications.

User Profile: {{{userProfile}}}
Available Jobs: {{{availableJobs}}}
Available Workshops: {{{availableWorkshops}}}
Community Posts: {{{communityPosts}}}

Based on the user's profile and the available opportunities, suggest relevant jobs, workshops, and community posts that would be of interest to the user.
`,
});

const aiPoweredNotificationsFlow = ai.defineFlow(
  {
    name: 'aiPoweredNotificationsFlow',
    inputSchema: AIPoweredNotificationsInputSchema,
    outputSchema: AIPoweredNotificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
