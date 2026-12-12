export type CatalogStock = {
  make: string;
  model: string;
};

export function modelsForMake(stock: CatalogStock[], make: string): string[] {
  const source = make ? stock.filter((item) => item.make === make) : stock;
  return [...new Set(source.map((item) => item.model))].sort();
}

export function resolveCatalogQuery(
  search: string,
  vehicles: CatalogStock[],
): { make: string; model: string } {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(query);
  const makes = [...new Set(vehicles.map((vehicle) => vehicle.make))];
  const makeValue = params.get("make") ?? "";
  const make = makeValue && makes.includes(makeValue) ? makeValue : "";
  const modelValue = params.get("model") ?? "";
  const models = modelsForMake(vehicles, make);
  const model = modelValue && models.includes(modelValue) ? modelValue : "";
  return { make, model };
}
