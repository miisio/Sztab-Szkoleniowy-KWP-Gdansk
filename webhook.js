// Webhooky Discord
const webhookPolicja = "https://discord.com/api/webhooks/1453896735339581532/u3Vc9Xf6T9HJ4ANb7Nc-doLIaEshMMxXeG6uYSerL6b4iF-vKgaKaEpRwL5oPJpnaZ2Y";
const webhookUCK = "https://discord.com/api/webhooks/1453897360890663002/9td7qGQ1RaZEnjJhh7XvDwBiQzjbyk6Q0bkbSnh6Sn6_eZ2RpEDh2DjFrwZDBUQxkfmf";
const webhookAdaptacja = "https://discord.com/api/webhooks/1453899121382653962/2-pKVCsfszoPdDoaIEIJRw9Zy8QtdDijF_kPDh4ZvYd5mUQLnd4gxbyaXPEFBXuEnJJD";

// Funkcja wysyłająca embed do Discord
async function sendEmbedToDiscord(url, title, description, fields=[], footer="") {
  const body = {
    embeds: [{
      title: title,
      description: description,
      color: 3447003, // niebieski
      fields: fields,
      footer: footer ? { text: footer } : undefined
    }]
  };
  
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      console.error("Błąd webhooka:", res.status, res.statusText);
    }
  } catch (err) {
    console.error("Błąd wysyłki webhooka:", err);
  }
}

// Funkcja do zapisania historii w localStorage
function saveHistory(type, data) {
  let history = JSON.parse(localStorage.getItem("sztab_history")) || [];
  history.push({ type, data, date: new Date().toLocaleString() });
  localStorage.setItem("sztab_history", JSON.stringify(history));
}
