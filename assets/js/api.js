// assets/js/api.js
(function(){
  const cfg = window.TTT_CONFIG || {};
  const SCRIPT_URL = cfg.SCRIPT_URL;

  function assertConfigured(){
    if (!SCRIPT_URL || SCRIPT_URL.includes("PASTE_YOUR")) {
      throw new Error("SCRIPT_URL is not configured. Set it in /assets/js/config.js");
    }
  }

  async function getJSON(params = {}){
    assertConfigured();
    const url = new URL(SCRIPT_URL);
    Object.entries(params).forEach(([k,v]) => url.searchParams.set(k, v));
    const res = await fetch(url.toString(), { method: "GET" });
    if (!res.ok) throw new Error(`GET failed: ${res.status}`);
    return res.json();
  }

  async function postJSON(payload = {}){
    assertConfigured();
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`POST failed: ${res.status}`);
    return res.json();
  }

  // Public API
  window.TTT_API = { getJSON, postJSON };
})();
