import { describe, it, expect } from "vitest";
import { stripHtml } from "@/lib/utils";

describe("stripHtml", () => {
  it("should remove HTML tags from a string", () => {
    const input = "<p>Hello <strong>world</strong></p>";
    const expected = "Hello world";
    expect(stripHtml(input)).toBe(expected);
  });

  it("should handle nested HTML tags", () => {
    const input = "<div><p>Test <span>nested <em>tags</em></span></p></div>";
    const expected = "Test nested tags";
    expect(stripHtml(input)).toBe(expected);
  });

  it("should handle HTML entities (note: stripHtml doesn't decode entities)", () => {
    const input = "<p>Test &amp; test</p>";
    const expected = "Test &amp; test"; // Entities are not decoded
    expect(stripHtml(input)).toBe(expected);
  });

  it("should not decode HTML entities", () => {
    const input = "&lt;div&gt;Test&lt;/div&gt; &amp; more";
    const expected = "&lt;div&gt;Test&lt;/div&gt; &amp; more"; // Entities remain
    expect(stripHtml(input)).toBe(expected);
  });

  it("should handle empty string", () => {
    const input = "";
    const expected = "";
    expect(stripHtml(input)).toBe(expected);
  });

  it("should handle string with no HTML", () => {
    const input = "Plain text";
    const expected = "Plain text";
    expect(stripHtml(input)).toBe(expected);
  });

  it("should handle self-closing tags", () => {
    const input = "<p>Line one<br/>Line two</p>";
    const expected = "Line oneLine two";
    expect(stripHtml(input)).toBe(expected);
  });
});
