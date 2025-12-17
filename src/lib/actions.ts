'use server';

import { summarizeForumActivity } from '@/ai/flows/summarize-forum-activity';
import { aiPoweredNotifications } from '@/ai/flows/ai-powered-notifications';
import { communityPosts, jobs, users, workshops } from './data';
import type { SummarizeForumActivityOutput } from '@/ai/flows/summarize-forum-activity';
import type { AIPoweredNotificationsOutput } from '@/ai/flows/ai-powered-notifications';

export async function getForumSummary(): Promise<SummarizeForumActivityOutput | null> {
  try {
    const postContents = communityPosts.map(p => `Post by ${p.user.name}: ${p.title} - ${p.content}`);
    const summary = await summarizeForumActivity({ forumPosts: postContents });
    return summary;
  } catch (error) {
    console.error("Error getting forum summary:", error);
    return null;
  }
}

export async function getSmartNotifications(): Promise<AIPoweredNotificationsOutput | null> {
    try {
        const currentUser = users[0]; // Mock current user
        const userProfileString = `User: ${currentUser.name}, Skills: ${currentUser.skills.join(', ')}, Interests: ${currentUser.interests.join(', ')}. Bio: ${currentUser.bio}`;
        
        const availableJobsString = jobs.map(j => `${j.title} in ${j.category}`).join('; ');
        const availableWorkshopsString = workshops.map(w => `${w.title} by ${w.mentor}`).join('; ');
        const communityPostsString = communityPosts.map(p => p.title).join('; ');

        const notifications = await aiPoweredNotifications({
            userProfile: userProfileString,
            availableJobs: availableJobsString,
            availableWorkshops: availableWorkshopsString,
            communityPosts: communityPostsString
        });
        return notifications;
    } catch (error) {
        console.error("Error getting smart notifications:", error);
        return null;
    }
}
