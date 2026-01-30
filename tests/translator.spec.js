const { test, expect } = require("@playwright/test");

/**
 * Helper: Translate Singlish → Sinhala
 * Stable across Chromium / Firefox / WebKit
 */
async function translate(page, inputText) {
  const singlishInput = page.locator("textarea");
  const sinhalaOutput = page.locator(
    'div.panel-title:has-text("Sinhala") + div'
  );

  await singlishInput.fill("");
  await singlishInput.type(inputText, { delay: 30 });

  // Wait until output is non-empty and stable
  await expect.poll(
    async () => {
      const text = (await sinhalaOutput.textContent())?.trim();
      return text && text.length > 3 ? text : null;
    },
    { timeout: 20000 }
  ).not.toBeNull();

  return (await sinhalaOutput.textContent()).trim();
}

test.describe("Singlish to Sinhala Translator Tests", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");
  });

  // ===============================
  // POSITIVE FUNCTIONAL TESTS
  // ===============================

  test("Pos_Fun_0001 - Greeting question", async ({ page }) => {
    const output = await translate(page, "oyaata kohomadha?");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0002 - Simple statement", async ({ page }) => {
    const output = await translate(page, "mama gedhara yanavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0003 - Compound sentence", async ({ page }) => {
    const output = await translate(
      page,
      "api kaeema kanna yanavaa saha passe film ekak balanavaa"
    );
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0004 - Complex sentence", async ({ page }) => {
    const output = await translate(page, "oya enavaanam mama balan innavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0005 - Imperative command", async ({ page }) => {
    const output = await translate(page, "vahaama enna");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0006 - Past tense", async ({ page }) => {
    const output = await translate(page, "mama iye gedhara giyaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0007 - Present tense", async ({ page }) => {
    const output = await translate(page, "mama daen vaeda karanavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0008 - Future tense", async ({ page }) => {
    const output = await translate(page, "mama heta enavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0009 - Negative sentence", async ({ page }) => {
    const output = await translate(page, "mama ehema karanne naehae");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0010 - Polite request", async ({ page }) => {
    const output = await translate(
      page,
      "karunaakaralaa mata podi udhavvak karanna puluvandha"
    );
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0011 - Informal phrasing", async ({ page }) => {
    const output = await translate(page, "ehema karapan");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0012 - Daily expression", async ({ page }) => {
    const output = await translate(page, "mata nidimathayi");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0013 - Repeated words", async ({ page }) => {
    const output = await translate(page, "hari hari lassanai");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0014 - Joined words", async ({ page }) => {
    const output = await translate(page, "mamagedharayanavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0015 - Mixed English", async ({ page }) => {
    const output = await translate(
      page,
      "mama office yanna kalin email ekak evannam"
    );
    expect(output).toContain("email");
  });

  test("Pos_Fun_0016 - Brand name", async ({ page }) => {
    const output = await translate(page, "Zoom meeting ekak thiyenavaa");
    expect(output).toContain("Zoom");
  });

  test("Pos_Fun_0017 - Place name", async ({ page }) => {
    const output = await translate(page, "api Kandy yamu");
    expect(output).toContain("Kandy");
  });

  test("Pos_Fun_0018 - Abbreviation", async ({ page }) => {
    const output = await translate(page, "mage ID eka denna");
    expect(output).toContain("ID");
  });

  test("Pos_Fun_0019 - Punctuation", async ({ page }) => {
    const output = await translate(page, "oyaa hariyata karanavaadha?");
    expect(output).toContain("?");
  });

  test("Pos_Fun_0020 - Currency", async ({ page }) => {
    const output = await translate(page, "Rs. 500k thiyenavaa");
    expect(output).toContain("Rs");
  });

  test("Pos_Fun_0021 - Time format", async ({ page }) => {
    const output = await translate(page, "heta 7.30 AM enna");
    expect(output).toContain("7.30");
  });

  test("Pos_Fun_0022 - Units", async ({ page }) => {
    const output = await translate(page, "rice kg 2 ganna");
    expect(output).toContain("kg");
  });

  test("Pos_Fun_0023 - Line breaks", async ({ page }) => {
    const output = await translate(
      page,
      "mama gedhara yanavaa\no yaa enavadha"
    );
    expect(output).toContain("\n");
  });

  test("Pos_Fun_0024 - Long paragraph", async ({ page }) => {
    const output = await translate(
      page,
      "dhitvaa suli kunaatuva samaga aethi vuu ganuvathura saha naayayaem heethuven maarga vinasaya pathvuna"
    );
    expect(output.length).toBeGreaterThan(40);
  });

  // ===============================
  // NEGATIVE FUNCTIONAL TESTS
  // ===============================

  test("Neg_Fun_0001 - Heavy slang", async ({ page }) => {
    const output = await translate(page, "adoo machan siraavata karapanko");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0002 - Random symbols", async ({ page }) => {
    const output = await translate(page, "@@@###");
    expect(output).not.toMatch(/[අ-ෆ]/);
  });

  test("Neg_Fun_0003 - Broken sentence", async ({ page }) => {
    const output = await translate(page, "mama yanna");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0004 - Extra spaces", async ({ page }) => {
    const output = await translate(page, "mama   gedhara   yanavaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0005 - English overload", async ({ page }) => {
    const output = await translate(
      page,
      "project deployment cloud server CI CD pipeline"
    );
    expect(output).toContain("project");
  });

  test("Neg_Fun_0006 - Misspellings", async ({ page }) => {
    const output = await translate(page, "mama gdhara ynvaa");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0007 - Ambiguous grammar", async ({ page }) => {
    const output = await translate(page, "oya mama enna");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0008 - Excess repetition", async ({ page }) => {
    const output = await translate(page, "hari hari hari hari");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0009 - Mixed casing", async ({ page }) => {
    const output = await translate(page, "MaMa GeDhArA YaNaVaA");
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0010 - Nonsense input", async ({ page }) => {
    const output = await translate(page, "asdf qwer zxcv");
    expect(output.length).toBeGreaterThan(0);
  });

  // ===============================
  // UI TEST
  // ===============================

  test("Pos_UI_0001 - Real-time output update", async ({ page }) => {
    const singlishInput = page.locator("textarea");
    const sinhalaOutput = page.locator(
      'div.panel-title:has-text("Sinhala") + div'
    );

    await singlishInput.type("mama ", { delay: 50 });
    await expect.poll(
      async () => (await sinhalaOutput.textContent())?.trim()
    ).not.toBe("");

    await singlishInput.type("gedhara ", { delay: 50 });
    await expect(sinhalaOutput.textContent()).resolves.toMatch(/.+/);

    await singlishInput.type("yanavaa", { delay: 50 });
    await expect(sinhalaOutput.textContent()).resolves.toMatch(/.+/);
  });

});
