const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace text-slate-900 with text-white mix-blend-difference in h1, h2, h3
content = content.replace(/<(h1|h2|h3)[^>]*className="[^"]*text-slate-900[^"]*"[^>]*>/g, (match) => {
  return match.replace('text-slate-900', 'text-white mix-blend-difference');
});

// Also replace text-slate-500 and text-slate-600 for the main Hero paragraph
content = content.replace(/<p[^>]*className="[^"]*text-slate-500[^"]*max-w-xl[^"]*"[^>]*>/g, (match) => {
    return match.replace('text-slate-500', 'text-white mix-blend-difference opacity-80');
});

fs.writeFileSync('src/App.tsx', content);
console.log('Fixed headings and hero paragraph!');
