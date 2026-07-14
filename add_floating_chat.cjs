const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const replacement = `      )}
      <FloatingChat />
    </div>
  );
}`;

content = content.replace(/      \)}\s*<\/div>\s*\);\s*\}/, replacement);
fs.writeFileSync('src/App.tsx', content);
console.log('Added FloatingChat!');
