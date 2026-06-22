export type EmailTone =
  | "professional"
  | "friendly"
  | "formal"
  | "casual"
  | "persuasive";

export type EmailLength = "short" | "medium" | "long";

export interface GenerateEmailRequest {
  topic: string;
  tone: EmailTone;
  length: EmailLength;
  additionalContext?: string;
}

export interface GenerateEmailResponse {
  subject: string;
  body: string;
  wordCount: number;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  plan: "free" | "pro";
  emails_generated: number;
  created_at: string;
}

export interface EmailHistory {
  id: string;
  user_id: string;
  topic: string;
  tone: EmailTone;
  length: EmailLength;
  subject: string;
  body: string;
  created_at: string;
}
