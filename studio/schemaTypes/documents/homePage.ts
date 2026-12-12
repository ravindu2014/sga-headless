import { defineField, defineType } from "sanity";
import { marketingPageFields } from "../fields/marketingPageFields";

/** Singleton — one published home document. */
export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    ...marketingPageFields,
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
      description: "Optional photograph. Shown on the right on a wide screen, and first on a phone.",
    }),
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "localeString",
      description: "Optional small line above the headline. Leave empty to hide it.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home page" };
    },
  },
});