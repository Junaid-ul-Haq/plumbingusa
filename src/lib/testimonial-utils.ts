export type TextSegment = {
  text: string;
  highlight?: boolean;
};

const HIGHLIGHT_PATTERN =
  /\b(professional|friendly|fairly priced|quickly|excellent|outstanding|perfect|highly recommend|recommend|lifesavers|knowledgeable|punctual|same day|on time|on budget|minimal disruption|saved us|hidden|within \d+ minutes?|under an hour|within an hour|transformed|warm and comfortable|no mess|tidy work|great communication|thoroughly|detection equipment|hydro-jetting|thermal imaging|tankless unit|cleaned up perfectly|stopped the damage|sorted quickly|fair quote)\b/gi;

export function getHighlightedSegments(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const regex = new RegExp(HIGHLIGHT_PATTERN.source, HIGHLIGHT_PATTERN.flags);
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index) });
    }
    segments.push({ text: match[0], highlight: true });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text }];
}

export function getAvatarUrl(name: string, id: string): string {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name + id)}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
}

export function formatTestimonialHandle(service: string, location: string): string {
  const city = location.split(",")[0]?.trim() ?? location;
  return `${service} · ${city}`;
}
