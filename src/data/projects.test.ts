import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { siteConfig } from "./site";

const forbiddenProjectPlaceholder = /TODO|needed|Image file to add/i;

function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

describe("rendered project data", () => {
  it("contains no visitor-facing placeholder copy", () => {
    const renderedProjectData = collectStrings([
      projects,
      siteConfig.projectsPage,
    ]).join("\n");

    expect(renderedProjectData).not.toMatch(forbiddenProjectPlaceholder);
  });
});
