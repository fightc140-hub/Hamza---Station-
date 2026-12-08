function selectVersion() {
const version = document.getElementById("version").value;
const status = document.getElementById("status");

if (version === "") {
status.textContent = "Please choose a version first.";
return;
}

status.textContent =
"Selected PS4 version: " + version +
". Compatibility needs verification.";
}

function showGoldhenMessage() {
const message = document.getElementById("goldhen-status");

message.textContent =
"GoldHEN launcher is not configured on this page.";
}
