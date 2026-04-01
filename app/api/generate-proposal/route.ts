import { fetchUrlContent } from '@/lib/urlFetcher';
import { generateProposal } from '@/lib/openrouter';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url, length, customPrompt } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Invalid URL provided' },
        { status: 400 }
      );
    }

    if (!length || !['short', 'medium', 'long'].includes(length)) {
      return NextResponse.json(
        { error: 'Invalid proposal length' },
        { status: 400 }
      );
    }

    // Fetch content from URL
    const content = await fetchUrlContent(url);

    // Generate proposal using OpenRouter
    const proposal = await generateProposal({
      content,
      length,
      customPrompt,
    });

    return NextResponse.json({ proposal }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Proposal generation error:', message);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
