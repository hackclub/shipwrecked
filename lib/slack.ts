import { Block, MessageAttachment, WebClient } from '@slack/web-api';
import { User } from '@slack/web-api/dist/types/response/UsersLookupByEmailResponse';
import metrics from '@/metrics';

// Initialize Slack client
const slack = new WebClient(process.env.SLACK_BOT_TOKEN);

interface SlackMessageOptions {
  text: string;
  blocks?: Block[]; // Slack block kit blocks
  attachments?: MessageAttachment[]; // Slack message attachments
  thread_ts?: string; // Thread timestamp for replies
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const lookup = await slack.users.lookupByEmail({ email: email });
  return lookup.user;
}

export async function checkSlackUserExists(email: string): Promise<boolean> {
  try {
    await getUserByEmail(email);
    metrics.increment('success.check_slack_user_exists', 1);
    return true;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_) {
    metrics.increment('errors.check_slack_user_exists', 1);
    return false;
  }
}
