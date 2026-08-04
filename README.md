# ArchFX Toolkit

This repo has two independent parts. Use whichever fits what you're doing — they don't depend on each other.

- 🐍 **API Scripts (Python)** — authenticate and call the ArchFX Platform APIs.
- 🎨 **Design Kit (no Python needed)** — a design system for building ArchFX custom apps, prototypes and mockups.

---

## 🐍 API Scripts (Python)

Sample scripts leveraging the ArchFX Platform APIs.

📚 **API Reference (Swagger UI)**  
---
[https://{{tenant_name}}.archfx.io/api/docs/#/](https://{{tenant_name}}.archfx.io/api/docs/#/) <br><br>
Don't know your tenant name? Reach out to support because you're going to need that for everything. Similiarly, you must have username and password access to Arch. SSO won't work here.


### 🚀 Getting Started

The best way to get started is to run the `authenticate.py` script.

```bash
python3 authenticate.py
```

If this runs successfully: You're authenticated!<br>
✅ You have valid credentials<br>
✅ You can now make all kinds of API requests using the access_token.

---

## 🎨 Design Kit (no Python needed)

A design system for building **ArchFX custom apps, prototypes and mockups** — plain HTML/CSS with no build step, meant to be handed to an AI coding tool (Claude Code, Copilot, etc.) or used by hand.

It lives in the [`archfx_customapp_design_kit/`](archfx_customapp_design_kit/) subfolder of this repo. Download or clone this repo, then open that folder — see [`archfx_customapp_design_kit/README.md`](archfx_customapp_design_kit/README.md) for how to use it.
