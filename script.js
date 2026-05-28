const sidebar = document.querySelector("#sidebar");
const toggleButton = document.querySelector("#toggleSidebar");

toggleButton.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});