# Build 6.8 — Implementation plan

1. Snapshot the seven PR heads and checks; approve the pending first-time-contributor runs for #59 and #61 (AC-C68-05).
2. Apply each reviewed diff as its own local commit with contributor attribution (AC-C68-06).
3. Maintainer follow-ups in one separate commit: unreadable percent line ends the search; a complete download verifies without end-of-stream. Regression tests for both, failing before and passing after (AC-C68-01/02).
4. Run the related suites, then the full desktop suite and type check with bounded workers (AC-C68-03/04/05).
5. Merge the exact heads on GitHub once their checks pass; rebase the third dependency PR if the second one conflicts with it. Mirror the follow-ups through the leak-checked mirror and read back (AC-C68-06).
6. Read final-main Audit; reply to contributors and issues; record evidence and limits. Do not publish an installer or change beta.10 downloads.
