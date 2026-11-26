// Show the version and date of the latest APK build (public GitHub API, no auth needed).
(async () => {
  const meta = document.getElementById('release-meta');
  try {
    const res = await fetch('https://api.github.com/repos/jubele/pocket_rats/releases/tags/apk-latest', { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(String(res.status));
    const rel = await res.json();
    const apk = (rel.assets || []).find((a) => a.name === 'pocketrats.apk');
    if (!apk) throw new Error('no apk');
    const date = new Date(apk.updated_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    const size = (apk.size / 1048576).toFixed(1);
    const version = (rel.name || '').replace(/^Pocket Rats\s*/, '');
    meta.textContent = `Build ${version} · ${date} · ${size} MB · Android 7.0+`;
  } catch {
    meta.textContent = 'Development build · Android 7.0+';
  }
})();
