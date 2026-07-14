const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Revert text-white mix-blend-difference to text-slate-900 in headings
content = content.replace(/<(h1|h2|h3)[^>]*className="[^"]*text-white mix-blend-difference[^"]*"[^>]*>/g, (match) => {
  return match.replace('text-white mix-blend-difference', 'text-slate-900');
});

// Revert hero paragraph
content = content.replace(/text-white mix-blend-difference opacity-80/g, 'text-slate-500');
content = content.replace(/text-white mix-blend-difference/g, 'text-slate-900');

fs.writeFileSync('src/App.tsx', content);
console.log('Reverted blends!');
