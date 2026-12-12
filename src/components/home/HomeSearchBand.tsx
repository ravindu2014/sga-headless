"use client";

import { useMemo, useState } from "react";
import { modelsForMake } from "@/lib/catalogQuery";
import type { Locale } from "@/i18n/routing";

export type HomeSearchStock = {
  make: string;
  model: string;
};

type Props = {
  locale: Locale;
  stock: HomeSearchStock[];
  slogan: string;
  makeLabel: string;
  modelLabel: string;
  allLabel: string;
  searchLabel: string;
};

const selectClass =
  "min-h-tap w-full cursor-pointer appearance-none rounded-md border border-on-primary/30 bg-on-background bg-[length:1rem_1rem] bg-[right_0.75rem_center] bg-no-repeat px-3 pr-10 text-body-sm text-on-primary";

const selectChevron = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23FFFFFF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
} as const;

export function HomeSearchBand({
  locale,
  stock,
  slogan,
  makeLabel,
  modelLabel,
  allLabel,
  searchLabel,
}: Props) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  const makes = useMemo(
    () => [...new Set(stock.map((item) => item.make))].sort(),
    [stock],
  );

  const models = useMemo(() => modelsForMake(stock, make), [stock, make]);

  return (
    <form
      method="get"
      action={`/${locale}/vehicles`}
      className="mt-4 flex flex-col gap-3 md:flex-row md:items-end"
    >
      {slogan ? (
        <p className="text-title text-on-primary md:min-w-0 md:flex-1">
          {slogan}
        </p>
      ) : null}
      <label className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-label text-on-primary">{makeLabel}</span>
        <select
          name="make"
          className={selectClass}
          style={selectChevron}
          value={make}
          onChange={(event) => {
            setMake(event.target.value);
            setModel("");
          }}
        >
          <option value="">{allLabel}</option>
          {makes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-label text-on-primary">{modelLabel}</span>
        <select
          name="model"
          className={selectClass}
          style={selectChevron}
          value={model}
          onChange={(event) => setModel(event.target.value)}
        >
          <option value="">{allLabel}</option>
          {models.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-tap shrink-0 items-center justify-center rounded-md bg-accent px-3 text-body-sm font-semibold text-on-accent hover:bg-accent-hover"
      >
        {searchLabel}
      </button>
    </form>
  );
}
