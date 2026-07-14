const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Revert h1 back to normal text-slate-900
content = content.replace(/<h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white mix-blend-difference leading-none uppercase">/g, '<h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-none uppercase [text-shadow:_0_0_20px_rgba(255,255,255,1),_0_0_10px_rgba(255,255,255,1)]">');

// Revert p back to normal text-slate-500
content = content.replace(/<p className="text-sm sm:text-base text-white mix-blend-difference opacity-80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">/g, '<p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans [text-shadow:_0_0_15px_rgba(255,255,255,1),_0_0_5px_rgba(255,255,255,1)]">');

fs.writeFileSync('src/App.tsx', content);
console.log('Added text shadow to hero text!');
