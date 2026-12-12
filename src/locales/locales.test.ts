import de from "./de.json";
import en from "./en.json";

type Tree = { [key: string]: string | Tree };

const flatten = (tree: Tree, prefix = ""): Record<string, string> =>
  Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = `${prefix}${key}`;
    return typeof value === "string"
      ? { ...acc, [path]: value }
      : { ...acc, ...flatten(value, `${path}.`) };
  }, {});

const placeholders = (text: string): string[] => (text.match(/{{\s*\w+\s*}}/g) ?? []).sort();

describe("de.json", () => {
  const enFlat = flatten(en as Tree);
  const deFlat = flatten(de as Tree);

  it("has every key that en.json has", () => {
    const missing = Object.keys(enFlat).filter((key) => !(key in deFlat));
    expect(missing).toEqual([]);
  });

  it("has no key that en.json lacks", () => {
    const extra = Object.keys(deFlat).filter((key) => !(key in enFlat));
    expect(extra).toEqual([]);
  });

  it("has no empty value", () => {
    const empty = Object.keys(deFlat).filter((key) => deFlat[key].trim() === "");
    expect(empty).toEqual([]);
  });

  it("keeps the same interpolation placeholders as en.json", () => {
    const mismatched = Object.keys(enFlat).filter(
      (key) =>
        key in deFlat && placeholders(enFlat[key]).join() !== placeholders(deFlat[key]).join()
    );
    expect(mismatched).toEqual([]);
  });
});
