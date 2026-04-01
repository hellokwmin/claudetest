const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export interface GenerateProposalParams {
  content: string;
  length: 'short' | 'medium' | 'long';
  customPrompt?: string;
}

function buildPrompt(params: GenerateProposalParams): string {
  const { content, length, customPrompt } = params;

  const lengthGuide = {
    short: '200-300 words',
    medium: '400-600 words',
    long: '800-1200 words',
  };

  const defaultPrompt = `Based on the following content, generate a professional ${length} proposal (${lengthGuide[length]}) that:
1. Summarizes the key points and main ideas
2. Provides actionable insights and recommendations
3. Uses clear, professional language
4. Is well-structured with introduction, main sections, and conclusion

Content to analyze:
${content}`;

  return customPrompt ? `${customPrompt}\n\nContent:\n${content}` : defaultPrompt;
}

export async function generateProposal(
  params: GenerateProposalParams
): Promise<string> {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is not set');
  }

  const prompt = buildPrompt(params);

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'AI Proposal Generator',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-haiku-4.5-20251001',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenRouter API error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();

    if (
      !data.choices ||
      !data.choices[0] ||
      !data.choices[0].message ||
      !data.choices[0].message.content
    ) {
      throw new Error('Invalid response from OpenRouter API');
    }

    return data.choices[0].message.content;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate proposal: ${error.message}`);
    }
    throw new Error('Failed to generate proposal: Unknown error');
  }
}
