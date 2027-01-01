ALIREZA HOST - Integrated package

Open index.html for the personalized dashboard.
home.html is the personalized launcher. The actual jailbreak engine is host/index.html.
settings.html links to the real settings/history panel inside the host.
running.html explains the actual execution stages; live progress is displayed by host/index.html.

Offline cache:
- Root cache.appcache covers the personalized pages and theme CSS.
- host/cache.appcache covers the original host engine and payload files.
- On firmware 14.05, while online, open the host and press Start once so the 14.05 branch can cache too.
- AppCache is legacy browser technology; offline use depends on PS4 browser support and successful initial cache completion.

Browser close:
- After confirmed success, the host makes a best-effort window.close() call after 2.5 seconds.
- The PS4 browser may block script-initiated closing of a top-level page. If blocked, the success screen remains and the browser must be closed manually.

Local Windows host:
  Run start-host.ps1 from this project folder.
  Open the printed http://LAN-IP:8080/ URL in the PS4 browser.
  The server now serves the project root, so the personalized dashboard and host/ engine are both available.

Original exploit/payload files and the 14.05 branch are preserved; no exploit logic was rewritten.
