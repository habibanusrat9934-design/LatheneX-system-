const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/<span>\s*Takes Flight\.\s*<\/span>/, '<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-500">\n                      Takes Flight.\n                    </span>');

fs.writeFileSync('src/App.tsx', content);
console.log('Restored gradient!');
