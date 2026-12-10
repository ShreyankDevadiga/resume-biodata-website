document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const printResume = document.getElementById("printResumeBtn");
  if (printResume) printResume.addEventListener("click", () => window.print());

  const printBiodata = document.getElementById("printBiodataBtn");
  if (printBiodata) printBiodata.addEventListener("click", () => window.print());

  const editButton = document.getElementById("toggleEditBiodata");
  const editableCells = document.querySelectorAll("[data-editable]");
  let editing = false;
  if (editButton) {
    editButton.addEventListener("click", () => {
      editing = !editing;
      editableCells.forEach(cell => {
        cell.contentEditable = String(editing);
        cell.classList.toggle("editable", editing);
      });
      editButton.textContent = editing ? "Finish editing" : "Edit details";
      const hint = document.getElementById("editHint");
      if (hint) hint.textContent = editing
        ? "Click any outlined value to edit it. Changes are temporary; copy them into the HTML to keep them permanently."
        : "Editing finished. For permanent changes, update the HTML file.";
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const notice = document.getElementById("formNotice");
      if (notice) notice.textContent = "Your form is valid, but this demo does not send messages. Connect a form service to receive submissions.";
      contactForm.reset();
    });
  }
});
