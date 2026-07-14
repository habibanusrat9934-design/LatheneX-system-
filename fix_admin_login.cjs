const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<button\s+onClick=\{async \(\) => \{\s+try \{\s+const \{ auth, googleAuthProvider \} =[\s\S]*?Authorize with Google\s+<\/button>/;

const newLoginBlock = `<form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.target;
                      const email = form.email.value;
                      const password = form.password.value;
                      if (email === "Support.lathenex@gmail.com" && password === "1+1=$") {
                         setIsAdminAuthenticated(true);
                         setUserToken("admin-mock-token");
                         addNotification(
                          "success",
                          "Identity Verified",
                          "Welcome back. Dashboard decrypted.",
                        );
                      } else {
                         addNotification(
                          "error",
                          "Access Denied",
                          "Invalid credentials.",
                        );
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Admin Email"
                        className="w-full text-sm font-sans p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        name="password"
                        required
                        placeholder="Admin Password"
                        className="w-full text-sm font-sans p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-slate-900 flex items-center justify-center gap-3 hover:bg-slate-950 text-white font-mono font-bold py-3 rounded-lg transition-colors shadow-lg"
                    >
                      Login to Dashboard
                    </button>
                  </form>`;

content = content.replace(regex, newLoginBlock);
content = content.replace("Please sign in                    using your Google work account.", "Please sign in using your admin credentials.");

fs.writeFileSync('src/App.tsx', content);
console.log('Fixed admin login!');
