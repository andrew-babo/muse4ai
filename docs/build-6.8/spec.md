# Build 6.8 — Community PRs #59, #61, #62, #64 and dependency PRs #66, #67, #68

## Scope
Accept the seven reviewed pull requests with their original GitHub histories and add separate maintainer follow-ups for the two reviewer findings. No installer release, version bump, website content change, Cloud service or production account action. The beta.10 downloads stay as published.

## Confirmed baseline
Review on 2027-01-02 against public main 12eaa74392 (beta.10): issue #58 (a weekly figure written “99,5% used” is read as 5 %) and issue #63 (4,000 emoji are refused as 8,000 characters) reproduce on beta.10 source. Issue #60 reproduces for “moderated”, not for the “generation” example. PR #59 still lets a later part's 0 % stand in when the weekly percent line is refused by the strict pattern and the additional heading is not recognised. PR #62 reconnects for an empty range, and then fails and deletes a complete file, when every byte has arrived but the connection never signals its end. Issue #65 (slow update downloads) is a network-speed report; PR #62 addresses stalls, not speed.

## Acceptance criteria
- AC-C68-01: The weekly percent accepts a decimal comma or point with one or two fraction digits. A percent line that cannot be read, or reads above 100, leaves the weekly figure unread; no later line is used in its place, with or without a recognised additional heading. A line without a percent figure is still skipped.
- AC-C68-02: An update download reconnects after a stalled response or body within PR #62's bounds and resumes only an exact range. Once every byte has arrived the file is verified at once, without waiting for end-of-stream and without another request. Size and SHA-256 failures are never retried and always delete the partial file.
- AC-C68-03: Media prompts are limited by characters, not UTF-16 units, in the composer, the shared validator and batch rows (PR #64). Vibes quota words match on word boundaries (PR #61).
- AC-C68-04: The three dependency PRs change only `desktop/package.json` and `desktop/package-lock.json`; the fonts the app imports still resolve; no install script or unexpected package is added.
- AC-C68-05: Full desktop regression and type check pass on the integrated source; GitHub's tests, dependency and secret scans pass on every merged head and on final main.
- AC-C68-06: Merge the exact reviewed heads with contributor histories, synchronise the maintainer follow-ups separately, read back public source and merge states, thank each contributor, and close #58, #60 and #63 with a source-only notice. #65 is answered with what PR #62 does and does not change.

## Limits
Unit and loopback tests only: no claim about a real slow network, the live Muse usage panel or the installed Windows app. Chat and task prompt transport limits (IPC, REST, MCP schemas) are unchanged. #44 remains outside this change.
