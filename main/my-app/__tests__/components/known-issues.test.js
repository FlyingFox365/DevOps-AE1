//
// KNOWN ISSUE (it.failing: passes while the bug exists, fails once fixed. Then switch to `it`).
//
import fs from 'node:fs';
import path from 'node:path';

describe('known UI issues', () => {
  // /edit-profile was moved to /signed-in-only-pages/edit-profile, so a successful login lands on a 404.
  it('sign-in redirects to a page that exists', () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'app/guest-only-pages/signIn-page/page.js'), 'utf8');
    expect(src).not.toMatch(/location\.href\s*=\s*["']\/edit-profile["']/);
  });
});
