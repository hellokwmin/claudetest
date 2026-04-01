import * as cheerio from 'cheerio';

export async function fetchUrlContent(url: string): Promise<string> {
  try {
    // Validate URL format
    new URL(url);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove script and style elements
    $('script').remove();
    $('style').remove();
    $('noscript').remove();
    $('nav').remove();
    $('footer').remove();
    $('.advertisement').remove();
    $('[role="complementary"]').remove();

    // Extract main content
    // Try to find main content area
    let content = '';

    // Try common main content selectors
    const mainSelectors = ['main', 'article', '[role="main"]', '.content', '.post', '.entry'];

    for (const selector of mainSelectors) {
      const element = $(selector).first();
      if (element.length) {
        content = element.text();
        break;
      }
    }

    // Fallback to body if no main content found
    if (!content) {
      content = $('body').text();
    }

    // Clean up whitespace
    const cleanedContent = content
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .join('\n');

    // Limit content length to avoid overwhelming the API
    const maxLength = 5000;
    if (cleanedContent.length > maxLength) {
      return cleanedContent.substring(0, maxLength) + '...';
    }

    return cleanedContent;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch content: ${error.message}`);
    }
    throw new Error('Failed to fetch URL content');
  }
}
