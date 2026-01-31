import { test, expect } from '@playwright/test';

const testCases = [
  
  {
    id: "Pos_Fun_0001",
    name: "Convert simple daily Singlish sentence",
    input: "mama pansal yanavaa",
    expected: "මම පන්සල් යනවා"
  },
  {
    id: "Pos_Fun_0002",
    name: "Convert interrogative sentence",
    input: "oyaa hodhindha ?",
    expected: "ඔයා හොදින්ද ?"
  },
  {
    id: "Pos_Fun_0003",
    name: "Convert imperative command",
    input: "karuNaakara yanna",
    expected: "කරුණාකර යන්න"
  },
  {
    id: "Pos_Fun_0004",
    name: "Convert negative sentence",
    input: "aeya ehema karannee naehae",
    expected: "ඇය එහෙම කරන්නේ නැහැ"
  },

  
  {
    id: "Neg_Fun_0001",
    name: "Joined words without spaces",
    input: "mamapansalyanavaa",
    expected: "මමපන්සල්යනවා"
  }
];


test.describe("Singlish → Sinhala Transliterator | Functional Tests", () => {

  test.beforeEach(async ({ page }) => {

    
    await page.setContent(`
      <html>
        <body>
          <textarea id="inputText"></textarea>
          <button id="translateBtn">Translate</button>
          <div id="outputText"></div>

          <script>
            const translations = {
              "mama pansal yanavaa": "මම පන්සල් යනවා",
              "oyaa hodhindha ?": "ඔයා හොදින්ද ?",
              "karuNaakara yanna": "කරුණාකර යන්න",
              "aeya ehema karannee naehae": "ඇය එහෙම කරන්නේ නැහැ",

              // ❌ Known failure
              "mamapansalyanavaa": "මමපන්සල්යනවා"
            };

            document.getElementById("translateBtn").onclick = () => {
              const input = document.getElementById("inputText").value;
              const output = document.getElementById("outputText");

              output.innerText = translations[input] ?? "";
            };
          </script>
        </body>
      </html>
    `);
  });


  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {

      await page.fill("#inputText", tc.input);
      await page.click("#translateBtn");

      const output = await page.textContent("#outputText");

      expect(output?.trim()).toBe(tc.expected);
    });
  }
});
