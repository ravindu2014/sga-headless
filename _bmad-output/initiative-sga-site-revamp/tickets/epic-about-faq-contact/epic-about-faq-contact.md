---
type: epic
title: About, FAQ, and Contact
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
covers: ["R1", "R2", "R8"]
refined: true
risk: low
---

# About, FAQ, and Contact

## Description

About, FAQ, and Contact each use the interior hero and keep the content they have now: prose, the accordion, and phone, WhatsApp, and email.

## Outcome

A visitor can read About and the FAQ, and can reach the business from Contact, inside the new frame.

## Requirements

1. **R1 (parent R1):** About, FAQ, and Contact each show the one sticky white header from the shared frame, and do not add a second header.
2. **R2 (parent R2):** Their Latin titles follow the headline rule. A Sinhala title is not forced into uppercase.
3. **R3 (parent R8):** Each page uses the interior hero. About keeps its prose. FAQ keeps the accordion. Contact keeps phone, WhatsApp, and email.

## Constraints

1. **C1 (parent C1):** Contact does not add a showroom, a map, or an address the business has not published.
2. **C2 (parent C2):** Contact does not add a stored enquiry form.

## Done when

1. About shows the hero and its prose, in English and in Sinhala.
2. FAQ shows the hero and the accordion, and a question still opens and closes.
3. Contact shows the hero and phone, WhatsApp, and email, and WhatsApp still hands off.
4. The three pages are on the deployed site, inside the shared frame.

## Boundaries

- Belongs here: the body of About, FAQ, and Contact under the hero.
- Belongs to chrome: the hero shell, header, footer, and WhatsApp button.
- Must not change: FAQ answers, and the rule that a missing site setting does not invent a phone number.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R8

## Notes

- Decision: 2026-12-11 — the tracer is story 1, About, the thinnest of the three pages. Contact is next because the channels depend on site settings, which was the least certain of the three.
- Decision: 2026-12-11 — this epic waits on the chrome sweep (story 1.6) because each page uses the interior hero.
- Decision: 2026-12-12 — these pages use the shared white header. None of them adds its own.
- Decision: 2026-12-12 — none of the three stories needs a person. Contact does not invent a phone number when site settings are unpublished.
