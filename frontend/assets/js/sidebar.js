async function loadSidebar() {
  const container = document.getElementById("sidebar-container");
  if (!container) return;

const isInPages = window.location.pathname.includes("/pages/");
const basePath = isInPages ? "../" : "";

const response = await fetch(`${basePath}components/sidebar.html`);
  if (!response.ok) {
    container.innerHTML = '<p class="p-3 text-danger">No se pudo cargar el menú.</p>';
    return;
  }

  container.innerHTML = await response.text();

  const currentPage = window.location.pathname.split("/").pop().replace(".html", "");
  const activeLink = container.querySelector(`[data-page="${currentPage}"]`);
  if (activeLink) activeLink.classList.add("active");

  const sidebar = document.getElementById("appSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const toggle = document.getElementById("sidebarToggle");

  function closeSidebar() {
    sidebar?.classList.remove("is-open");
    backdrop?.classList.remove("is-visible");
  }

  toggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("is-open");
    backdrop?.classList.toggle("is-visible");
  });

  backdrop?.addEventListener("click", closeSidebar);
}

document.addEventListener("DOMContentLoaded", loadSidebar);
