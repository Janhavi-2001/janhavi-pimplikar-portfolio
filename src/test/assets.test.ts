import { describe, expect, it } from "vitest";
import { portfolioAssetUrl } from "../lib/assets";

describe("Portable portfolio assets", () => {
  it("keeps relative asset paths on the published Lovable host", () => {
    expect(portfolioAssetUrl("/__l5e/assets-v1/example/project.webp")).toBe(
      "https://janhavi-pimplikar-portfolio.lovable.app/__l5e/assets-v1/example/project.webp",
    );
  });
  it("preserves an already absolute asset address", () => {
    expect(portfolioAssetUrl("https://example.com/resume.pdf")).toBe("https://example.com/resume.pdf");
  });
});