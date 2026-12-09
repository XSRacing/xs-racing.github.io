const REPO = "XSRacing/XS-Racing-HD";

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}
async function loadLatestRelease() {
  const label = document.getElementById("version");
  const button = document.getElementById("download-btn");
  if (!label || !button) return;

  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    const release = await response.json();
    const date = new Date(release.published_at).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    label.textContent = `Latest version: ${release.tag_name} (released ${date})`;

    const zip = release.assets.find((asset) => asset.name.endsWith(".zip"));
    if (zip) {
      button.href = zip.browser_download_url;
    }
  } catch (error) {
    label.textContent = "See the releases page for the latest build.";
    console.warn("Could not load latest release:", error);
  }
}

loadLatestRelease();