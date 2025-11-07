// src/lib/email-parser.ts
export function parseEmail(rawContent: string) {
  return {
    from: extractField(rawContent, 'From:'),
    subject: extractField(rawContent, 'Subject:'),
    content: extractContent(rawContent),
    timestamp: new Date(),
    links: extractLinks(rawContent)
  };
}

function extractField(content: string, field: string): string {
  const regex = new RegExp(`${field}\\s*(.*)`);
  const match = content.match(regex);
  return match ? match[1].trim() : 'Unknown';
}

function extractContent(content: string): string {
  // Simple content extraction
  const lines = content.split('\n');
  return lines.slice(2).join('\n'); // Skip header lines
}

function extractLinks(content: string): string[] {
  const urlRegex = /https?:\/\/[^\s]+/g;
  return content.match(urlRegex) || [];
}