import type { GenerateEmailRequest, GenerateEmailResponse } from "@/types";

// ─── Mock Generator ───────────────────────────────────────────────────────────
const MOCK_EMAILS: Record<string, { subject: string; body: string }> = {
  default: {
    subject: "Exciting Opportunity We'd Love to Share With You",
    body: `Dear [Recipient],

I hope this message finds you well. I'm reaching out because I believe we have an exciting opportunity that aligns perfectly with your goals and interests.

Our team has been working on something truly remarkable, and after careful consideration, we believe you would be an ideal partner in this endeavor.

Here's what we're proposing:
• A collaboration that benefits both parties
• Clear timelines and deliverables
• Transparent communication throughout the process
• Measurable results from day one

We understand your time is valuable, which is why we've structured this to be as efficient as possible. Our commitment is to deliver exceptional value while respecting your schedule and priorities.

I would love to schedule a brief 20-minute call to discuss this further and answer any questions you might have. Would next week work for you?

Looking forward to your response.

Best regards,
[Your Name]`,
  },
};

function getMockEmail(topic: string, tone: string, length: string) {
  const subjects: Record<string, string[]> = {
    professional: [
      `Re: ${topic} — Next Steps`,
      `Proposal: ${topic}`,
      `${topic} — Action Required`,
    ],
    friendly: [
      `Hey! About ${topic}`,
      `Quick note on ${topic} 👋`,
      `Let's talk ${topic}!`,
    ],
    formal: [
      `Formal Notice Regarding ${topic}`,
      `Official Communication: ${topic}`,
      `Subject: ${topic} — Formal Request`,
    ],
    casual: [`${topic} update`, `Quick thing about ${topic}`, `FYI: ${topic}`],
    persuasive: [
      `Don't Miss Out on ${topic}`,
      `Why ${topic} Matters More Than Ever`,
      `The ${topic} Opportunity You've Been Waiting For`,
    ],
  };

  const subjectList = subjects[tone] || subjects.professional;
  const subject = subjectList[Math.floor(Math.random() * subjectList.length)];

  const lengthMap: Record<string, number> = { short: 150, medium: 300, long: 500 };
  const targetWords = lengthMap[length] || 300;

  const body = `Dear [Recipient],

I hope this email finds you in great spirits. I'm writing to you today regarding ${topic}, which I believe deserves your immediate attention.

${
  tone === "professional" || tone === "formal"
    ? `As we continue to navigate the complexities of our industry, it has become increasingly clear that ${topic} represents a significant opportunity for strategic alignment. Our analysis indicates that addressing this matter promptly will yield substantial benefits for all stakeholders involved.`
    : tone === "friendly" || tone === "casual"
    ? `So I was thinking about ${topic} the other day and couldn't help but reach out! It's one of those things that I genuinely believe could make a real difference, and I'd love to get your thoughts on it.`
    : `The data is compelling. Companies that prioritize ${topic} see an average of 3x better outcomes within the first quarter. I've seen this firsthand, and I don't want you to miss this window of opportunity.`
}

Here's what I propose:
• We schedule a dedicated time to explore ${topic} together
• I'll share the key insights our team has gathered
• We define clear next steps with accountability metrics
• We move forward with confidence and a shared vision

${
  targetWords > 200
    ? `I want to be transparent with you: the reason I'm reaching out now is that timing matters. The landscape around ${topic} is shifting rapidly, and those who act decisively will be in a far stronger position moving forward.\n\nOur team has spent considerable time researching the best approaches, and we're confident in what we've put together. I'd be happy to walk you through our thinking at your convenience.`
    : ""
}

${
  targetWords > 350
    ? `Please don't hesitate to reach out if you have any questions or concerns. I'm committed to making this process as smooth and transparent as possible. Your trust means everything to us, and we'll do whatever it takes to earn and maintain it.\n\nI look forward to connecting with you soon and exploring how we can work together on ${topic}. Together, I believe we can achieve something truly meaningful.`
    : ""
}

${
  tone === "persuasive"
    ? "The window for action is now. I urge you to take the next step today."
    : tone === "casual" || tone === "friendly"
    ? "Can't wait to hear what you think! Drop me a line whenever. 😊"
    : "Please do not hesitate to contact me should you require any further information."
}

${tone === "formal" ? "Yours sincerely," : tone === "casual" ? "Cheers," : "Best regards,"}
[Your Name]`;

  return { subject, body };
}

// ─── Real Anthropic Generator ─────────────────────────────────────────────────
async function generateWithAnthropic(
  request: GenerateEmailRequest
): Promise<GenerateEmailResponse> {
  const Anthropic = (await import("@anthropic-ai/sdk")).default;
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const lengthGuide = { short: "100-150 words", medium: "200-300 words", long: "400-500 words" };
  const prompt = `Generate a ${request.tone} email about: "${request.topic}".
Length: ${lengthGuide[request.length]}.
${request.additionalContext ? `Additional context: ${request.additionalContext}` : ""}

Respond ONLY with valid JSON in this exact format (no markdown, no extra text):
{"subject":"email subject here","body":"full email body here"}`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";
  const parsed = JSON.parse(text.trim());
  const wordCount = parsed.body.split(/\s+/).length;

  return { subject: parsed.subject, body: parsed.body, wordCount };
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export async function generateEmail(
  request: GenerateEmailRequest
): Promise<GenerateEmailResponse> {
  const mode = process.env.AI_MODE || "mock";

  if (mode === "anthropic" && process.env.ANTHROPIC_API_KEY) {
    try {
      return await generateWithAnthropic(request);
    } catch (err) {
      console.error("Anthropic API error, falling back to mock:", err);
    }
  }

  // Mock fallback
  await new Promise((r) => setTimeout(r, 1200)); // simulate latency
  const { subject, body } = getMockEmail(request.topic, request.tone, request.length);
  const wordCount = body.split(/\s+/).length;
  return { subject, body, wordCount };
}
