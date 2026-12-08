
document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("goldhen");
  const status = document.getElementById("goldhen-status");

  if (!button || !status) {
    console.error("GOLDHEN button or status element not found.");
    return;
  }

  button.addEventListener("click", function () {
    status.textContent = "GOLDHEN: Ready.";
    button.disabled = true;

    status.textContent =
      "Button activated. No GoldHEN files have been loaded or executed.";

    button.disabled = false;
  });
});
