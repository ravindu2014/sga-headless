import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { modelsForMake, resolveCatalogQuery } from "./catalogQuery.ts";

const stock = [
  { make: "Nissan", model: "Dayz Highway Star" },
  { make: "Nissan", model: "Note" },
  { make: "Toyota", model: "Aqua" },
];

const en = JSON.parse(
  readFileSync(new URL("../../messages/en.json", import.meta.url), "utf8"),
) as { home: { searchSlogan: string } };
const si = JSON.parse(
  readFileSync(new URL("../../messages/si.json", import.meta.url), "utf8"),
) as { home: { searchSlogan: string } };

describe("home search slogan", () => {
  it("stores the English slogan in sentence case", () => {
    assert.equal(
      en.home.searchSlogan,
      "Explore Our Handpicked Collection of Imported Cars",
    );
    assert.notEqual(en.home.searchSlogan, en.home.searchSlogan.toUpperCase());
  });

  it("stores an empty Sinhala slogan so the line is omitted", () => {
    assert.equal(si.home.searchSlogan, "");
  });
});

describe("resolveCatalogQuery", () => {
  it("selects a known make only", () => {
    assert.deepEqual(resolveCatalogQuery("make=Nissan", stock), {
      make: "Nissan",
      model: "",
    });
  });

  it("selects a make and a model that belongs to it", () => {
    assert.deepEqual(
      resolveCatalogQuery("make=Nissan&model=Dayz Highway Star", stock),
      { make: "Nissan", model: "Dayz Highway Star" },
    );
  });

  it("treats empty query values as unfiltered", () => {
    assert.deepEqual(resolveCatalogQuery("make=&model=", stock), {
      make: "",
      model: "",
    });
  });

  it("leaves an unknown make unselected", () => {
    assert.deepEqual(resolveCatalogQuery("make=REVEX", stock), {
      make: "",
      model: "",
    });
  });

  it("leaves a model unselected when it does not belong to the make", () => {
    assert.deepEqual(resolveCatalogQuery("make=Nissan&model=Aqua", stock), {
      make: "Nissan",
      model: "",
    });
  });
});

describe("home search band markup", () => {
  const band = readFileSync(
    new URL("../components/home/HomeSearchBand.tsx", import.meta.url),
    "utf8",
  );

  it("stacks slogan, Make, Model, and Search on a phone", () => {
    assert.match(band, /flex flex-col gap-3/);
    assert.match(band, /name="make"/);
    assert.match(band, /name="model"/);
    assert.match(band, /type="submit"/);
  });

  it("omits an empty slogan and does not uppercase the line", () => {
    assert.match(band, /\{slogan \?/);
    assert.doesNotMatch(band, /uppercase/);
  });

  it("uses dark closed selects and crimson Search, not field-select", () => {
    assert.doesNotMatch(band, /field-select/);
    assert.match(band, /bg-on-background/);
    assert.match(band, /text-on-primary/);
    assert.match(band, /bg-accent/);
  });
});

describe("modelsForMake", () => {
  it("lists models for the chosen make", () => {
    assert.deepEqual(modelsForMake(stock, "Nissan"), [
      "Dayz Highway Star",
      "Note",
    ]);
  });

  it("lists every stored model when no make is chosen", () => {
    assert.deepEqual(modelsForMake(stock, ""), [
      "Aqua",
      "Dayz Highway Star",
      "Note",
    ]);
  });
});
