## Deferred from: code review of story-an-interior-page-shows-the-full-bleed-hero-plan (2026-12-12)

- An empty stored headline or subheadline is not rejected. `resolveLocalizedField` treats `""` as a value, so a blank heading is possible if that string is stored. Unverified. If true this would be medium. Settle it by checking whether a published `heroHeadline` or `heroSubheadline` can be empty or whitespace.
