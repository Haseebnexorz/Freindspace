// FriendSpace front-end demonstration.
// This file intentionally uses local demo interactions only.
// It does NOT implement real accounts, networking, or encryption.

const friends = ["You", "Ayesha", "Ali", "Sara", "Hamza", "Zain", "Mina"];
let currentName = "You";
let currentConversation = "";

const $ = (id) => document.getElementById(id);

function showOnly(screenId) {
  ["welcome-screen", "auth-screen", "home-screen"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== screenId);
  });
}

function setAuthMode(mode) {
  const isSignup = mode === "signup";
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authMode === mode);
  });
  $("auth-title").textContent = isSignup ? "Create your account" : "Welcome back";
  $("auth-description").textContent = isSignup
    ? "Sign up with your private invitation."
    : "Log in to your private FriendSpace.";
  $("name-field").classList.toggle("hidden", !isSignup);
  $("invite-field").classList.toggle("hidden", !isSignup);
  $("auth-submit").textContent = isSignup ? "Create account" : "Log in";
}

function openAuth() {
  showOnly("auth-screen");
  setAuthMode("login");
}

function enterDemo() {
  const nameInput = $("display-name").value.trim();
  if (nameInput) currentName = nameInput;
  updateProfileDisplay();
  showOnly("home-screen");
  $("bottom-nav").classList.remove("hidden");
  renderFriendList();
  showPage("chat");
}

function updateProfileDisplay() {
  $("profile-name").textContent = currentName;
  $("profile-avatar").textContent = currentName.charAt(0).toUpperCase();
  $("profile-name-input").value = currentName;
}

function renderFriendList() {
  const list = $("friend-list");
  list.replaceChildren();
  friends.filter((name) => name !== currentName).forEach((name) => {
    const row = document.createElement("button");
    row.className = "chat-row";
    row.type = "button";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = name.charAt(0);

    const details = document.createElement("span");
    details.className = "chat-details";
    const title = document.createElement("strong");
    title.textContent = name;
    const subtitle = document.createElement("small");
    subtitle.textContent = "Open private chat";
    details.append(title, subtitle);

    const dot = document.createElement("span");
    dot.className = "online-dot";
    row.append(avatar, details, dot);
    row.addEventListener("click", () => openConversation(name));
    list.append(row);
  });
}

function showPage(page) {
  $("chat-page").classList.toggle("hidden", page !== "chat");
  $("profile-page").classList.toggle("hidden", page !== "profile");
  $("conversation-page").classList.add("hidden");

  document.querySelectorAll("[data-page]").forEach((button) => {
    const active = button.dataset.page === page;
    button.classList.toggle("active", active);
    if (button.hasAttribute("aria-selected")) {
      button.setAttribute("aria-selected", String(active));
    }
  });
}

function openConversation(name) {
  currentConversation = name;
  $("conversation-title").textContent = name;
  $("chat-page").classList.add("hidden");
  $("profile-page").classList.add("hidden");
  $("conversation-page").classList.remove("hidden");
}

function closeConversation() {
  $("conversation-page").classList.add("hidden");
  $("chat-page").classList.remove("hidden");
}

function addDemoMessage(message) {
  const bubble = document.createElement("div");
  bubble.className = "message-bubble mine";
  bubble.textContent = message;
  $("message-list").append(bubble);
  bubble.scrollIntoView({ block: "nearest" });
}

function saveProfile(event) {
  event.preventDefault();
  const name = $("profile-name-input").value.trim();
  if (!name) return;
  currentName = name;
  updateProfileDisplay();
  renderFriendList();
  window.alert("Profile updated in this local preview.");
}

function logout() {
  $("bottom-nav").classList.add("hidden");
  showOnly("welcome-screen");
}

function showTerms(event) {
  event.preventDefault();
  window.alert(
    "FriendSpace Terms & Conditions (demo): This is intended as a private space for invited members. Be respectful, keep account credentials private, and do not share other members' private conversations without permission. Real legal terms should be reviewed before launch."
  );
}

$("continue-button").addEventListener("click", openAuth);
document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
});
$("auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const mode = document.querySelector("[data-auth-mode].active").dataset.authMode;
  if (mode === "signup" && !$("invite-code").value.trim()) {
    window.alert("This demo expects a private invite code. Real invite validation must be implemented on the backend.");
    return;
  }
  enterDemo();
});
document.querySelectorAll(".main-tab, .bottom-nav-button").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});
$("group-chat-button").addEventListener("click", () => openConversation("Group Chat · 7 members"));
$("back-to-chats").addEventListener("click", closeConversation);
$("message-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = $("message-input").value.trim();
  if (!message) return;
  addDemoMessage(message);
  $("message-input").value = "";
});
$("profile-form").addEventListener("submit", saveProfile);
$("logout-button").addEventListener("click", logout);
$("terms-link").addEventListener("click", showTerms);
