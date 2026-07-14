const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Change only the text that is above the 3D globe (hero section) to mix-blend-difference
content = content.replace(/<h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-none uppercase">/g, '<h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white mix-blend-difference leading-none uppercase">');
content = content.replace(/<p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">/g, '<p className="text-sm sm:text-base text-white mix-blend-difference opacity-80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">');

fs.writeFileSync('src/App.tsx', content);
console.log('Fixed text color over globe!');
