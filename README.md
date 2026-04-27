# Agent Pasar 🏮

> *Pasar* — Malay for "market". As in pasar malam. As in, your AI agent haggles so you don't have to.

A simulated demo of an AI-powered peer-to-peer marketplace where Claude agents negotiate on behalf of sellers. Inspired by [Anthropic's Project Deal](https://www.anthropic.com/research/project-deal) experiment.

---

## What This Is

Agent Pasar demonstrates an agentic negotiation loop:

1. **Intake interview** — You configure your agent's negotiation style, persona, and floor prices
2. **Agent goes live** — Your agent handles all buyer conversations autonomously
3. **Deals close (or don't)** — Watch the agent hold firm, counter-offer, or walk away

All conversations in this demo are **simulated/canned** — no live API calls required. The focus is on the agentic UX pattern and negotiation dynamics.

---

## Demo Scenarios

Three listings, three different outcomes:

| Item | Asking | Outcome | Final Price |
|------|--------|---------|-------------|
| ⌨️ Keychron K2 Mechanical Keyboard | $85 | ✅ Deal | $72 |
| 📷 Canon AE-1 Film Camera | $120 | ✅ Deal | $105 |
| 💡 BenQ ScreenBar Halo Lamp | $35 | 🚶 Walk | — |

The agent persona is Singaporean — friendly but practical, with some Singlish flavour. It doesn't entertain lowballers, but stays civil.

---

## Running Locally

No build step needed. Just open `index.html` in a browser:

```bash
git clone https://github.com/enter-di/agent-pasar.git
cd agent-pasar
open index.html   # or just drag into Chrome
```

---

## Project Structure

```
agent-pasar/
├── index.html   # App shell + screen structure
├── style.css    # Night market aesthetic (dark, amber, mono)
├── data.js      # Listings + canned conversations + interview script
└── app.js       # Screen logic, interview flow, replay engine
```

---

## Tech

- Vanilla HTML/CSS/JS — zero dependencies, zero build tooling
- No API calls — fully static, runs offline
- Typewriter effect for agent messages
- Adjustable replay speed (1x / 2x / 3x)

---

## Inspiration

Built after reading Anthropic's [Project Deal](https://www.anthropic.com/research/project-deal) — a real internal experiment where Claude agents negotiated actual physical goods between employees. Key finding: **model quality matters more than negotiation instructions**. Opus agents consistently got better prices than Haiku agents, and people on the losing end didn't notice.

---

## Author

[Dinesh](https://github.com/enter-di) — Cloud & AI Architect, Singapore
