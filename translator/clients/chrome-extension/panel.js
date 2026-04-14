chrome.storage.local.get("selectedText", async (data) => {
  const text = data.selectedText;
  const response = await fetch("http://localhost:8080/api/translate?text=" + encodeURIComponent(text), {
    headers: { "Authorization": "Basic " + btoa("admin:password") }
  });
  const result = await response.json();
  document.getElementById("output").innerText = result.translation;
});
