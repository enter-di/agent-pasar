// ─────────────────────────────────────────────
//  Agent Pasar — App Logic
// ─────────────────────────────────────────────

const $ = (id) => document.getElementById(id);

// ── State ──────────────────────────────────────
const state = {
  currentScreen: "intro",
  interviewStep: 0,
  interviewCtx: {},
  activeListingId: null,
  replayActive: false,
  replaySpeed: 1,
  dealsLog: [],
  replayed: new Set(),
};

// ── Screen management ──────────────────────────
function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(`${name}-screen`).classList.add("active");
  state.currentScreen = name;
}

// ── Interview ──────────────────────────────────
function startInterview() {
  showScreen("interview");
  state.interviewStep = 0;
  state.interviewCtx = {};
  $("interview-chat").innerHTML = "";
  askNextQuestion();
}

function askNextQuestion() {
  const step = INTERVIEW_SCRIPT[state.interviewStep];
  if (!step) return;

  const q = typeof step.q === "function" ? step.q(state.interviewCtx) : step.q;
  const isLast = step.key === null;

  setTimeout(() => {
    appendInterviewMsg("agent", q);

    if (isLast) {
      $("interview-input-wrap").style.display = "none";
      setTimeout(() => buildMarketplace(), 1800);
    } else {
      const input = $("interview-input");
      input.placeholder = step.placeholder || "Type your answer...";
      input.focus();
    }
  }, 400);
}

function submitInterviewAnswer() {
  const input = $("interview-input");
  const val = input.value.trim();
  if (!val) return;

  const step = INTERVIEW_SCRIPT[state.interviewStep];
  appendInterviewMsg("user", val);
  state.interviewCtx[step.key] = val;
  input.value = "";
  state.interviewStep++;
  askNextQuestion();
}

function appendInterviewMsg(role, text) {
  const chat = $("interview-chat");
  const div = document.createElement("div");
  div.className = `interview-msg ${role}`;
  div.innerHTML = `
    <div class="interview-bubble">
      ${role === "agent" ? '<span class="agent-tag">AGENT</span>' : ""}
      <span class="bubble-text"></span>
    </div>`;
  chat.appendChild(div);

  // Typewriter for agent messages
  const span = div.querySelector(".bubble-text");
  if (role === "agent") {
    typewrite(span, text, 18);
  } else {
    span.textContent = text;
  }

  chat.scrollTop = chat.scrollHeight;
}

// ── Marketplace ────────────────────────────────
function buildMarketplace() {
  showScreen("marketplace");

  // Agent card
  const name = state.interviewCtx.name || "Your Agent";
  const style = state.interviewCtx.style || "firm but fair";
  const vibe = state.interviewCtx.vibe || "Singlish casual";
  $("agent-name-display").textContent = `${name}'s Agent`;
  $("agent-style-display").textContent = `${style} · ${vibe}`;

  // Listing tabs
  const tabs = $("listing-tabs");
  tabs.innerHTML = "";
  LISTINGS.forEach((listing) => {
    const tab = document.createElement("div");
    tab.className = "listing-tab";
    tab.dataset.id = listing.id;
    tab.innerHTML = `
      <span class="listing-tab-emoji">${listing.emoji}</span>
      <div class="listing-tab-info">
        <div class="listing-tab-name">${listing.name}</div>
        <div class="listing-tab-price">$${listing.askingPrice} asking</div>
      </div>
      <div class="listing-tab-badge ${listing.outcome}">${listing.outcome === "deal" ? "SOLD" : "HELD"}</div>`;
    tab.addEventListener("click", () => selectListing(listing.id));
    tabs.appendChild(tab);
  });

  // Auto-select first
  selectListing(LISTINGS[0].id);
}

function selectListing(id) {
  state.activeListingId = id;
  state.replayActive = false;

  document.querySelectorAll(".listing-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.id === id);
  });

  const listing = LISTINGS.find((l) => l.id === id);
  $("chat-item-name").textContent = `${listing.emoji} ${listing.name}`;
  $("chat-item-price").textContent = `${listing.subtitle} · Asking $${listing.askingPrice}`;

  const statusEl = $("chat-status");
  if (listing.outcome === "deal") {
    statusEl.className = "chat-status deal";
    statusEl.textContent = `Closed $${listing.finalPrice}`;
  } else {
    statusEl.className = "chat-status walk";
    statusEl.textContent = "No deal";
  }

  // Reset chat
  $("chat-messages").innerHTML = "";
  $("chat-replay-bar").style.display = "flex";
  $("replay-btn").textContent = "▶ Replay Negotiation";
  $("replay-btn").disabled = false;
}

// ── Replay ─────────────────────────────────────
$("replay-btn").addEventListener("click", () => {
  if (state.replayActive) return;
  const id = state.activeListingId;
  if (!id) return;
  state.replayActive = true;
  $("replay-btn").textContent = "Replaying...";
  $("replay-btn").disabled = true;
  $("chat-messages").innerHTML = "";
  playConversation(CONVERSATIONS[id], 0);
});

function playConversation(msgs, index) {
  if (index >= msgs.length) {
    $("replay-btn").textContent = "▶ Replay Again";
    $("replay-btn").disabled = false;
    state.replayActive = false;

    // Log deal if applicable
    const listing = LISTINGS.find((l) => l.id === state.activeListingId);
    if (listing.outcome === "deal" && !state.replayed.has(listing.id)) {
      state.replayed.add(listing.id);
      logDeal(listing);
    }
    return;
  }

  const msg = msgs[index];
  const delay = (msg.delay || 800) / state.replaySpeed;

  setTimeout(() => {
    appendChatMsg(msg);
    playConversation(msgs, index + 1);
  }, delay);
}

function appendChatMsg(msg) {
  const container = $("chat-messages");
  const div = document.createElement("div");

  if (msg.from === "deal" || msg.from === "walk") {
    div.className = `chat-event ${msg.from}`;
    div.textContent = msg.text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return;
  }

  div.className = `chat-bubble-wrap ${msg.from}`;
  const isAgent = msg.from === "agent";
  div.innerHTML = `
    <div class="chat-avatar">${isAgent ? "🤖" : "👤"}</div>
    <div class="chat-bubble-inner">
      <div class="chat-sender">${isAgent ? "Your Agent" : msg.name || "Buyer"}</div>
      <div class="chat-bubble">${msg.text}</div>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function logDeal(listing) {
  const log = $("deals-log");
  const noDeals = log.querySelector(".no-deals");
  if (noDeals) noDeals.remove();

  const entry = document.createElement("div");
  entry.className = "deal-entry";
  entry.innerHTML = `
    <span class="deal-emoji">${listing.emoji}</span>
    <div class="deal-info">
      <div class="deal-name">${listing.name}</div>
      <div class="deal-price">$${listing.finalPrice} <span class="deal-vs">of $${listing.askingPrice} ask</span></div>
    </div>`;
  log.appendChild(entry);
}

// ── Speed buttons ──────────────────────────────
document.querySelectorAll(".speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.replaySpeed = parseInt(btn.dataset.speed);
  });
});

// ── Interview wiring ───────────────────────────
$("start-interview-btn").addEventListener("click", startInterview);
$("back-to-intro").addEventListener("click", () => showScreen("intro"));
$("interview-send-btn").addEventListener("click", submitInterviewAnswer);
$("interview-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitInterviewAnswer();
});

// ── Typewriter utility ─────────────────────────
function typewrite(el, text, speed = 20) {
  let i = 0;
  el.textContent = "";
  const tick = () => {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, speed);
    }
  };
  tick();
}

// ── Terminal preview animation (intro screen) ──
(function animateTerminalPreview() {
  const lines = document.querySelectorAll("#terminal-preview-body .t-line");
  lines.forEach((line, i) => {
    line.style.opacity = "0";
    line.style.transform = "translateY(4px)";
    setTimeout(() => {
      line.style.transition = "opacity 0.4s, transform 0.4s";
      line.style.opacity = "1";
      line.style.transform = "translateY(0)";
    }, 600 + i * 500);
  });
})();
