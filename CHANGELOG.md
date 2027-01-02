# Changelog

All notable changes to Muse4AI, newest first. Downloads and the Vietnamese notes:
[muse4ai.andrewbabo.com/download](https://muse4ai.andrewbabo.com/download) · [Tiếng Việt](https://muse4ai.andrewbabo.com/vi/download).

<!-- Generated from content/site.ts (RELEASES) by `bun scripts/changelog.ts`. Edit the release notes there, not here. -->

## 2.1.1-beta.11 — 2027-01-02

- Usage quota: a percent written with a comma (99,5%) is read correctly, and a line the app cannot parse is left blank instead of showing another section's 0% (issue #58; thanks to xcdr-123, PR #59).
- In-app updates no longer stall: a download that stops making progress is resumed with a bounded, verified retry, and a file that has already arrived in full is checked immediately instead of being deleted (issue #65; thanks to bigxinyuan222, PR #62, with maintainer follow-ups).
- Vibes no longer reports "out of quota" from a word that merely contains a quota term; matches now need whole words (issue #60; thanks to xcdr-123, PR #61).
- Prompt length counts characters, not UTF-16 code units, so emoji-heavy prompts are measured the same way everywhere (issue #63; thanks to 20241714221, PR #64).
- Dependencies refreshed: @tanstack/react-virtual, lucide-react and vite, plus the Be Vietnam Pro and JetBrains Mono web fonts (PRs #66, #67, #68).
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 177.0 MB · SHA-256 `409FC466F747E24D4CAF3D485F7B1F0BE69F172B72219ACA19E4264F1975383C`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 140.3 MB · SHA-256 `2266e09ff0d145e666b339365fe983ea0f5f4f840548100e200e466b1e231cfc`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 136.5 MB · SHA-256 `24eb4397174910e60c62574f6ff993c9db9eca9285a66554e4871bad69c04177`

## 2.1.1-beta.10 — 2027-01-01

- Saved secrets: a malformed vault or an unreadable entry is reported without overwriting the existing file. Failed writes preserve the previous file (issue #55; thanks to 20241714221, PR #57).
- After manual control, accounts retain their paused, cooling-down or limited state. If hiding the Muse window fails, Done can be retried without releasing control early (thanks to LY-19418, PR #54, with maintainer follow-ups).
- Windows ZIP verification discovers runnable Python 3 correctly in the test environment (thanks to ZhangChengBo-NO1, PR #56).
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 177.1 MB · SHA-256 `6EE99D143F6438039EF4CA81629EF9A5EFEB673657AE7D5A0A3BE1D8DE9ADA45`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 140.5 MB · SHA-256 `55a7a69588d4f199c7e4edbde5657be3fc0377a73494867265486139c0a4ad96`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 136.7 MB · SHA-256 `6bb0716e556ca916f651b7d3c2f03be38365eaefcb92905f8525a0db27785ec8`

## 2.1.1-beta.9 — 2027-01-01

- Arabic interface: a shortened English request in the Queue keeps its cut-off mark at the end of the line, and a running time keeps its own order (23 s, no longer s 23).
- The Arabic setup window keeps the version number in its own order in the title bar.
- The app now tells Muse the system it actually runs on: a Linux or macOS build no longer announces itself as Windows (issue #52).
- The proxy box now shows an address without a user name and password as an example, since those proxies work too (issue #52).
- Start-up waits for the operating system's key store to be ready before deciding whether secrets can be encrypted, instead of answering too early (issue #52).
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 177.1 MB · SHA-256 `9C6CEE482DFC5A9FDF7BB7D43FC40799634459FDAF1FE93001A69D0F2EFA62F7`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 140.5 MB · SHA-256 `5b236f72f48ee348ebb31650e62c8f1ab1d0cba9bdddcc125f622added45cbe5`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 136.7 MB · SHA-256 `51965ee5dcbf08ca6eda77a36e2a3f85f2566d1af3f219e30d11ec6e0a0bbf20`

## 2.1.1-beta.6 — 2027-01-01

- Proxy check (issue #46, thanks to AngelaHelloKittyBaby, PR #48): a proxy is judged by whether it reaches Muse. When the IP lookup service is down or rate-limited, a working proxy is no longer shown as broken; the last known exit IP and country are kept.
- Connected apps (issue #45): when an app asks to create, the consent page lets you choose View only or View and create; Manage employees needs its own tick. A new option, Status only over MCP, keeps download links, previews, file names, prompts and answers out of the agent's conversation.
- Thanks to bigxinyuan222 (PR #51): when Auto cannot start because the ready accounts are kept for employees, the composer and the job card say so and offer to pick an account, instead of waiting silently.
- Thanks to LY-19418 (PR #49): a job resent after "needs review" is checked against Muse again instead of staying in "submitting". Thanks to kingdream-cn (PR #50, PR #53): on Linux a refused privileged port is no longer reported as "port 80 is busy", and the built-in browser sends a valid Accept-Language header.
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 177.1 MB · SHA-256 `0AB02BC34A7449CA25FE6F2D0044B878247FA5FAC1C7F451E2F6630D9B21C98E`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 140.5 MB · SHA-256 `9936a39d047b18b49a464bead8a609735486393258337d21c7fd6b798039d797`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 136.6 MB · SHA-256 `a7ec753237f40dd66b873ba032820c5ec963ca17de447ac49cedadc1cb067ad2`

## 2.1.1-beta.5 — 2026-12-29

- Thanks to x19af (PR #42): Arabic for the app, the installer and the in-app guide, with a right-to-left layout. Choose العربية in setup or in Settings › Language. The guide's screenshots stay in English for now.
- Sign-in diagnostics (issue #44): while a Muse sign-in window is waiting, the app's log records which step it is at — connection, Muse's own error page, or session not ready — in status words only, never page text or cookies. A report can now show where sign-in stopped.
- Eight library updates, including Electron 45.8.2 (PR #43).
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 177.1 MB · SHA-256 `A1195A931D409C38D34CAB08E72B18B4D9320FB18FC65BE7FF97DCBFF7BAAD1E`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 140.5 MB · SHA-256 `517f5a1b36be0ea6f852b9b5916c68982f1134211f8a8c445b82898d04a30281`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 136.6 MB · SHA-256 `8c86b5dfa7f59dbc391832401057b676c8f02679f9dc495c9b6a52a0ce53a93f`

## 2.1.1-beta.4 — 2026-12-19

- Thanks to samniu: an experimental macOS build for Apple silicon (PR #33) — an unsigned zip with an install script — and an opt-in direct connection for an account that should not use a proxy (PR #34). No account goes out without a proxy unless you add that entry in Settings › Proxy and choose it for that account.
- Thanks to cmaguire001 (PR #35): the muse4ai wait and muse4ai task commands show the options Muse offers, and muse4ai reply CODE --pick N answers with one of them.
- Thanks to eltociear for the Japanese README (PR #15), Edson-Edwin for the guide's glossary fix (PR #21) and lunar-me for wording fixes (PR #7, #8, #9). Nine library updates, including Electron 45.7.0 (PR #32).
- Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.

Installer `muse4ai-setup-win-x64.exe` · 176.2 MB · SHA-256 `72CB1B61F23A186EAA2AEC7A29B09D66BDB5CD696D24231C431A829A263F6428`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 139.4 MB · SHA-256 `bfc25c5fa923320bf9a137f900bbe01711bc3acde50d917bc889ac0e438ed340`

macOS Apple-silicon zip (experimental, unsigned) `muse4ai-mac-arm64.zip` · 135.6 MB · SHA-256 `4144e1c1fdc1dd2b0607d16c9f0b91e3536da65badcd0caa53eb37b267f789db`

## 2.1.1-beta.3 — 2026-12-18

- Thanks to samniu for PR #30: Settings → API & agent refreshes when an agent requests connection, showing the confirmation code without reopening the page.
- Unanswered connection requests disappear when their ten-minute lifetime expires; the connected-app list also refreshes when a connection is closed for token reuse. Includes all beta.2 Muse follow-up and remembered-login fixes.
- Unsigned Windows EXE/ZIP and experimental Linux x64 archive. No macOS package or CLI expansion in this release; separate community contributions remain under review when submitted.

Installer `muse4ai-setup-win-x64.exe` · 176.3 MB · SHA-256 `6536C9A36A402CA13D631B0F22BB0862FCFEF9AFCE518FACED963357951BBD06`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 139.6 MB · SHA-256 `3b7dfb75066963c10f3886cc49157e1b58e873f0025c3dfdf842ab7f96156e31`

## 2.1.1-beta.2 — 2026-12-17

- Muse option widgets are returned as verified labels to the app and API/MCP agents. Choose a label or send your own answer in the same conversation. Media replies keep their text and choices even when no file was returned; this does not guarantee a video when Muse reports provider or region limits.
- Per-task automatic follow-up is off by default. Opt in to let Muse choose within the original request, at most six additional turns in the same conversation. The counter survives restarting. Real Muse verification completed a two-turn lighting choice; six-turn limits, cancellation and restart were tested separately. Plain-text questions without structured options still need a person or external agent to reply.
- Includes the large-reference and remembered-login fixes from beta.1. Real Windows login recovery used one click and verified the session; passwords and verification remain user-controlled. Updated desktop dependencies passed the vulnerability audit. Unsigned Windows EXE/ZIP and experimental Linux x64 archive; no macOS package is announced.

Installer `muse4ai-setup-win-x64.exe` · 176.3 MB · SHA-256 `160539A1541E085710B98D81B7B192974BEAB0971422771DA8CDE04CDF08A117`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 139.6 MB · SHA-256 `8545bb3c5a8f065fb09a075dc20e1c893f5898ee74fa76243e2aa364bc729e3d`

## 2.1.1-beta.1 — 2026-12-17

- Large PNG/JPEG references are resized to fit Muse's direct channel without changing the original file. Live Windows checks produced videos from 5 MB and 7.49 MB inputs. A video showing only its cover is no longer immediately rejected as an image; the page is reopened once before a bounded review handoff.
- After a session expires, the app attempts Log in once only when Muse offers one remembered account. Passwords, verification and account switching remain user-controlled. Two signed-out accounts correctly handed back to the user when no remembered-login offer was available; successful automatic recovery still needs live verification.
- Unsigned Windows EXE and ZIP, plus experimental Linux x64 archive. Native Muse option buttons and per-task autonomous follow-up are not included in this release.

Installer `muse4ai-setup-win-x64.exe` · 176.3 MB · SHA-256 `FBBED1C8CD6F0F356A170763C73641E680B3FA07C7DDFEB69FA24BB38D244338`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 139.6 MB · SHA-256 `4fdfecf01f0ac2fc67e140f8a1b6863e31d3185bc60af119d732e266ee82a438`

## 2.1.0-beta.4 — 2026-12-15

- Simplified Chinese and Japanese join English and Vietnamese across the app, website and built-in guide. Choose your language in setup or change it in Settings; updating keeps your saved language and local data.
- The built-in Muse account browser sends the interface language to websites. External pages may still follow the language saved in your Muse account. Screenshots and sample films on the Chinese and Japanese pages currently use English.
- Thanks to BlindTechLab for the Simplified Chinese contribution in PR #25. Japanese translations received automated checks and a wording review, but have not been reviewed by a native speaker. Community corrections are welcome.

Installer `muse4ai-setup-win-x64.exe` · 176.2 MB · SHA-256 `35DBEDEA0348BD9932027436D29D54DA0096B059BCD06FDCFD938A64D9B19C28`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 139.5 MB · SHA-256 `2164ab0c7e3464a4c44f21c49ce06787cbcc87f290397975b1ca16ca66eaaf23`

## 2.1.0-beta.3 — 2026-12-08

- Adding or opening an account behind a proxy that does not answer no longer looks like nothing happened or shows a blank window. The Muse window opens straight away and, if the page cannot load, explains that the proxy failed, what to check and offers Try again. The app never switches to a direct connection on its own.
- The account and its proxy are now marked as having a proxy error, with a notice in English or Vietnamese, instead of the sign-in ending silently.
- Settings › Proxies: tick several proxies, then Check selected or Delete selected. Deleting stops before removing anything if one of them is serving a busy account.
- Updating from 2.1.0-beta.2 keeps your accounts, employees, queue and library, and you can still go back from Settings › About.

Installer `muse4ai-setup-win-x64.exe` · 175.1 MB · SHA-256 `C44E8275B99687E57A81238B4FB2DFA8CE1BA3115135CE62E0DC649D609A11C8`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 138.4 MB · SHA-256 `22db47e9a8b5f94deba96d55c0b392dec4a9e2aa0779045d0aa0b0c746ff8634`

## 2.1.0-beta.2 — 2026-12-07

- For AI agents: an agent can now tidy up after itself. With DELETE /v1/assets/{id} or the MCP tool muse_delete_output, a key or a connected app moves a result it created to your computer's Recycle Bin. Nothing is erased for good: you can put the file back from the Recycle Bin, and the task stays in the queue.
- An agent can only remove its own results. Files made by another key, by you in the app or by an employee's task are out of its reach, and so is a video that a running extension chain still needs. No new permission is added: this is part of “create”, and a read-only key cannot do it.
- Settings › API & agent › API call log now shows the name of a connected app on each of its calls instead of “—”, so you can see who created or removed what.
- Updating from 2.1.0-beta.1 keeps your accounts, employees, queue and library. This version does not change the app's data, so you can still go back to 2.1.0-beta.1 from Settings › About.

Installer `muse4ai-setup-win-x64.exe` · 175.1 MB · SHA-256 `97D0AF758F3D8B8A08CD248A65983C425D002FC1EDBD084EAD28C209CAFD9A9B`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 138.4 MB · SHA-256 `54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d`

## 2.1.0-beta.1 — 2026-12-07

- New: Muse employees. Give the identity, memory and skills that live in a Muse account a name, and Muse4AI keeps a copy of them on your computer: backups you can restore, files you can read and edit, and a ZIP you can export or import.
- Assign tasks to an employee and follow each one by its task code (such as V-0001): status, result, follow-up messages in the same conversation, cancel and run again. One employee can work on several tasks at once, up to the account's “Maximum concurrent jobs” setting (1–20, default 10).
- Move an employee to another of your Muse accounts in seven checked steps: the target account is backed up first, you choose Load on top or Clean, then load, every file is read back and compared, and you can undo. Old conversations stay in the old account. This is for moving your own work between your own accounts, not for getting around Muse's limits or terms.
- For AI agents: new REST routes and MCP tools for employees and tasks, behind a separate “staff” permission that you grant per key or per connected app, plus a muse4ai command line for Windows and Linux.
- An experimental Linux build (x64, tar.gz) is now on the download page. It is the same app; signing in to Muse on Linux needs a screen and has not been tested by us with the real Muse yet.
- Accounts whose Muse machine was asleep no longer pause themselves after a few failed connections: the app wakes the machine, waits for it, and replaces a hidden Muse page that failed to load when the app started.
- Connecting an agent without a key (OAuth) no longer stops with 403 on the approval page. MCP clients now get caching hints for the tool list, and the app's built-in browser engine is updated to Electron 45.5.0.
- Updating keeps your accounts, queue and library. The first start upgrades the app's data once and makes a backup first; after that, “go back to the previous version” is not offered for 2.0.0-beta.35, because that version cannot read the upgraded data.

Installer `muse4ai-setup-win-x64.exe` · 174.9 MB · SHA-256 `939939A16E0E8AD03322727FF572160E31C17C6A0B6AF6B8B7A05BE22080C109`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 138.0 MB · SHA-256 `c17e7a694efb2299443391b2f1b706979075985fc1efc907e8d4ab569641f863`

## 2.0.0-beta.35 — 2026-11-10

- When one Muse account cannot connect, new jobs now go to your healthy accounts first. A job that has not been sent yet waits at most about a minute and a half, then moves to another account by itself — no more jobs stuck on “Preparing”.
- For AI agents: the REST API now also accepts request_id in the body (same as MCP), so one recipe works on both.

Installer `muse4ai-setup-win-x64.exe` · 171.8 MB · SHA-256 `D485A6A635257183DC7821E4636B7472242017E06A54FA71C0DDB59F6A519151`

## 2.0.0-beta.34 — 2026-11-06

- Muse4AI now checks for new versions by itself. When one is out, open Settings › About and choose Download and install: it downloads, checks the file, installs and opens again in about a minute — your accounts, queue and library stay as they are.
- If a new version gives you trouble, go back to the previous one from the same screen. The app only offers this when that version can still read your data.
- Muse4AI now appears in Windows Settings › Apps. Uninstalling opens a small window in your language: your image and video library is always kept, and you choose whether to keep accounts and settings for later.
- Pages opened from the Muse window now show each site's own icon on their tabs.

Installer `muse4ai-setup-win-x64.exe` · 171.8 MB · SHA-256 `B59214CAEDCF71C45F68DDC9ADFE0CCD405F8B9F941E07286A561D844B4655C5`

## 2.0.0-beta.33 — 2026-11-06

- If Muse4AI is open when you install, setup now closes it for you (the normal way, like choosing Quit) and carries on — no need to quit first.
- When setup cannot finish, it now tells you the real reason. It also works on computers where it is started from the newer PowerShell 7.
- A friendlier first screen in the installer, and the app's built-in browser engine (Electron 45.2.1) and other parts are updated to their latest patch releases.

Installer `muse4ai-setup-win-x64.exe` · 171.7 MB · SHA-256 `C650505DD6BFFC6EDCE6E8ED3FB5843C62412CEDD43E3BCFFAFEF2E6E69C2C48`

## 2.0.0-beta.32 — 2026-11-04

- When adding an account, each proxy now says which accounts already use it. Sharing a proxy is allowed — you just see it clearly.
- In the Muse sign-in window, small pop-ups (like a tool's Connect or OAuth step) and links that open a new page now show up — the window itself stays as clean as before.

## 2.0.0-beta.31 — 2026-11-03

- Settings › API & agent now shows a no-key OAuth setup, and OAuth also works through your own domain, not only the temporary tunnel.

## 2.0.0-beta.30 — 2026-11-03

- Agents can now connect with OAuth: you approve each app by typing the 6-digit code shown in the Muse4AI window, and can disconnect it any time.

## 2.0.0-beta.29 — 2026-11-03

- The installer now shows the app's own mascot art and friendly bilingual steps — no command window.
- A video made through HTTP/API can now be extended, and every step follows the video's own path.

## 2.0.0-beta.28 — 2026-11-03

- Extend always follows the source video's path: agents calling REST or MCP never have to change an account setting.

## 2.0.0-beta.27 — 2026-11-03

- The Extend button and the API say why a video cannot be extended before you click.
- A video conversation now reports its extend steps and its newest video.

## 2.0.0-beta.24 — 2026-11-02

- New name: Muse4AI (your data and settings stay where they were).
- Installer and app in English and Vietnamese.

## 2.0.0-beta.23 — 2026-11-02

- Queue shows a picture and the prompt for every job, with a quick preview on hover.
- The whole app is available in English and Vietnamese; English is the default.
- Faster Queue filtering and smooth scrolling with thousands of jobs.

## 2.0.0-beta.19 — 2026-11-02

- Answers in Ask are shown as tidy articles (headings, lists, tables).
- Muse4AI now works with Muse only; support for another site was removed.
