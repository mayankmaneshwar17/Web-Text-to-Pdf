chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "convertPDF",
    title: "Convert Text to PDF",
    contexts: ["page", "selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab || !tab.id) return;

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: collectAndSendText
  });
});

function collectAndSendText() {
  const selectedText = window.getSelection().toString();
  const text = selectedText || document.body.innerText;

  fetch("http://localhost:5000/api/generate-pdf", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  })
    .then(res => res.blob())
    .then(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "text.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    })
    .catch(err => console.error("PDF Error:", err));
}
