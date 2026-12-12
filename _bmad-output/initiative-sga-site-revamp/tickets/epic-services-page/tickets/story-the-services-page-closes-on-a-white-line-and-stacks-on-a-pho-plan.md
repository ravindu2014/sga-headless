---
title: "The services page closes on a white line and stacks on a phone"
ticket: 3
status: draft
blocked_at: "2026-12-12"
blocked_reason: "intent gap: the closing line has no specified words or source"
---

## Auto Run Result

- Status: blocked
- Blocking condition: intent gap. The story requires one closing line in a white band under the five services, and it does not say what the line says or where the words come from.
- Evidence: the story, the services epic, and the approved scope all name a white closing line and say it is not a sixth service. None of them gives the sentence. `messages/en.json` has `servicesDescription` and `servicesTeaser`, and neither is identified as this line. A new sentence would be invented.
- Phone stack was not built in this pass. Stories 2.1 and 2.2 already place the photo before the copy below the `md` breakpoint.
- Unresolved question: what is the closing line, in English and in Sinhala, and does it come from a message, a CMS field, or a fixed sentence?
- Closed 2026-12-12: the line is `metadata.servicesDescription` in the active locale. English: "Auction sourcing, shipping, and clearance support from one team." Sinhala: "වෙන්දේසිය, නැව්ගත කිරීම සහ නිදහස් කිරීමේ සහය." Not a CMS field and not a button. Plan status is draft so the next build can continue.

