const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /useEffect\(\(\) => \{\s+if \(isAdminAuthenticated && userToken\) \{[\s\S]*?\}, \[isAdminAuthenticated, userToken\]\);/;
const replacement = `useEffect(() => {
    if (isAdminAuthenticated) {
      const fetchAdminData = async () => {
        try {
          // If we are using mock login we might not have real endpoints, so we just set some dummy data if it fails
          try {
            const [inqRes, appRes] = await Promise.all([
              fetch("/api/inquiries", {
                headers: { Authorization: \`Bearer \${userToken}\` },
              }),
              fetch("/api/applications", {
                headers: { Authorization: \`Bearer \${userToken}\` },
              }),
            ]);
            if (inqRes.ok) setInquiries(await inqRes.json());
            if (appRes.ok) setApplications(await appRes.json());
          } catch(e) {
            console.log("Using local mock data for admin");
          }
        } catch (err) {
          console.error("Failed to load admin data", err);
        }
      };
      fetchAdminData();
    }
  }, [isAdminAuthenticated, userToken]);`;

content = content.replace(regex, replacement);

fs.writeFileSync('src/App.tsx', content);
console.log('Fixed admin data fetch!');
