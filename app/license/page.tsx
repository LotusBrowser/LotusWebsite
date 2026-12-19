export const metadata = { title: "Software License - Lotus" };

const LICENSE_TEXT = `Lotus Source-Available License

Copyright (c) 2026 Lotus. All rights reserved.

1. GRANT
You are granted a non-exclusive, non-transferable, revocable license to:
  (a) download, view, and run the Software;
  (b) modify the Software for your own personal use.

2. RESTRICTIONS
You may not:
  (a) distribute, publish, sublicense, sell, or otherwise make available
      the Software, in source or compiled form, to any third party;
  (b) distribute, publish, or make available any modified version of the
      Software, or any work derived from it, to any third party;
  (c) use the Software or any modified version for commercial purposes;
  (d) remove or alter this license or copyright notices.

3. GITHUB
This Software is hosted on GitHub. GitHub's Terms of Service allow
users to view and fork public repositories within GitHub. Such forks
may be used only in accordance with this license. Forking does not grant
any right to redistribute the Software or any modified version beyond
what this license permits, and forks may be used only for personal use.

4. CONTRIBUTIONS
If you submit changes to the Licensor (e.g. a pull request), you grant the
Licensor a perpetual, worldwide, royalty-free license to use, modify, and
distribute your contribution as part of the Software under any terms.

5. OWNERSHIP
The Software is licensed, not sold. The Licensor retains all rights not
expressly granted here.

6. TERMINATION
This license terminates automatically if you breach any of its terms.
On termination you must delete all copies of the Software and any
modified versions.

7. NO WARRANTY
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE, AND NONINFRINGEMENT. IN NO EVENT SHALL THE LICENSOR BE
LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY ARISING FROM THE USE OF
THE SOFTWARE.
`;

export default function Page() {
  return (
    <section className="doc mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <div className="page-card">
        <h1>Software License</h1>
        <p className="effective">Applies to Lotus Browser and SysInfo by Lotus</p>
        <p>Lotus Browser and SysInfo are licensed under the Lotus Source-Available License below. See also our <a href="/terms">Terms of Service</a>.</p>
        <pre className="license-text">{LICENSE_TEXT}</pre>
        <h2>Lotus Games</h2>
        <p>Lotus Games is closed-source software and is not covered by the license above. It is provided free of charge under our <a href="/terms">Terms of Service</a>. Games in the store belong to their developers and may have their own licenses.</p>
        <h2>LotusPlay</h2>
        <p>LotusPlay is closed-source software, distributed through Lotus Games, and is not covered by the license above. It is provided free of charge for personal use under our <a href="/terms">Terms of Service</a>. The Nixani Engine it runs is a separate program licensed under the GNU Affero General Public License v3, and its source code is available at <a href="https://github.com/Nixani/nixani-engine" target="_blank" rel="noopener noreferrer">github.com/Nixani/nixani-engine</a>. The licence texts for the engine and its bundled components are included with the LotusPlay download.</p>
      </div>
    </section>
  );
}
