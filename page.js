// Insérer ici le lien public HTTPS de la cagnotte dès son ouverture.
const cagnotte = "";
const select = s => document.querySelector(s);
if (cagnotte.startsWith("https://")) {
  const don = select("#don");
  don.href = cagnotte;
  don.hidden = false;
  select("#aide [data-share]").classList.add("outline");
  select("#info").textContent = "La cagnotte aide maman et papa à régler mes frais vétérinaires. Même un petit don compte. Si vous ne pouvez pas donner, partager mon histoire serait déjà une aide énorme.";
}

const viewer = select("#viewer");
const cover = select("#open");
const thumbs = document.querySelectorAll(".thumbs button");
let current = thumbs[0];
for (const thumb of thumbs) {
  thumb.onclick = () => {
    if (thumb === current) return cover.click();
    current.setAttribute("aria-pressed", "false");
    current = thumb;
    current.setAttribute("aria-pressed", "true");
    cover.querySelector("img").replaceWith(current.firstElementChild.cloneNode());
    select("#play").hidden = !current.dataset.video;
    cover.setAttribute("aria-label", "Ouvrir — " + current.getAttribute("aria-label"));
  };
}
cover.onclick = () => {
  const id = current.dataset.video;
  const item = id ? document.createElement("video") : current.firstElementChild.cloneNode();
  if (id) {
    item.controls = true;
    item.playsInline = true;
    item.src = "media/video-" + id + ".mp4";
    item.poster = current.firstElementChild.src;
    item.setAttribute("aria-label", current.firstElementChild.alt);
  }
  viewer.append(item);
  viewer.showModal();
  if (id) item.play().catch(() => {});
};
viewer.onclose = () => {
  viewer.querySelector("video")?.pause();
  viewer.lastElementChild.remove();
};
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.onclick = e => { if (e.target === dialog && dialog === viewer) dialog.close(); };
}

const url = location.origin + location.pathname;
const links = select("#links");
const field = links.querySelector("input");
const message = links.querySelector("p");
field.value = url;
field.onclick = () => field.select();
for (const button of document.querySelectorAll("[data-share]")) {
  button.onclick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({title: document.title, text:"Un coup de patte pour Walle ❤️ À 7 mois, il a besoin de soins vétérinaires. Voici son histoire.", url});
        return;
      } catch (e) { if (e.name === "AbortError") return; }
    }
    message.textContent = "";
    links.showModal();
  };
}
select("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(url);
    message.textContent = "Lien copié, merci pour Walle !";
  } catch {
    field.select();
    message.textContent = "Copiez le lien sélectionné pour le partager.";
  }
};
