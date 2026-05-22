// =============================================
// TCE Mess Menu Image Parser
// Usage: node data/menuParser.js <image-path>
// Example: node data/menuParser.js assets/menu-images/week3.jpg
// Requires: ANTHROPIC_API_KEY environment variable
// Output: Copy-paste the printed JS entries into data/messMenu.js
// =============================================

const fs = require("fs");
const https = require("https");
const path = require("path");

const imagePath = process.argv[2];

if (!imagePath) {
  console.error("Error: Missing image path. Usage: node data/menuParser.js <image-path>");
  process.exit(1);
}

const resolvedPath = path.resolve(imagePath);

if (!fs.existsSync(resolvedPath)) {
  console.error("Error: File not found:", resolvedPath);
  process.exit(1);
}

const apiKey = process.env.ANTHROPIC_API_KEY;

if (!apiKey) {
  console.error("Error: Missing ANTHROPIC_API_KEY environment variable.");
  process.exit(1);
}

const imageBuffer = fs.readFileSync(resolvedPath);
const imageBase64 = imageBuffer.toString("base64");
const imageExt = path.extname(resolvedPath).replace(".", "").toLowerCase();
const mediaType = imageExt === "png" ? "image/png" : "image/jpeg";

const systemPrompt =
  "You are a mess menu data extractor for Thiagarajar College of Engineering, Madurai.\n" +
  "Given an image of a college mess menu, extract all meal items for each day shown.\n" +
  "Return ONLY a valid JSON array — no markdown, no explanation, no code fences.\n" +
  "Format: [{\"date\":\"YYYY-MM-DD\",\"breakfast\":[...],\"lunch\":[...],\"snacks\":[...],\"dinner\":[...]}]\n" +
  "If a meal is missing from the image, return an empty array [] for that key.\n" +
  "Clean up item names: capitalize properly, remove abbreviations.";

const payload = JSON.stringify({
  model: "claude-sonnet-4-20250514",
  max_tokens: 2000,
  system: systemPrompt,
  messages: [
    {
      role: "user",
      content: [
        {
          type: "image",
          source: {
            type: "base64",
            media_type: mediaType,
            data: imageBase64
          }
        },
        {
          type: "text",
          text: "Extract the mess menu data from this image."
        }
      ]
    }
  ]
});

const options = {
  hostname: "api.anthropic.com",
  path: "/v1/messages",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload),
    "x-api-key": apiKey,
    "anthropic-version": "2023-06-01"
  }
};

const request = https.request(options, (response) => {
  let data = "";

  response.on("data", (chunk) => {
    data += chunk;
  });

  response.on("end", () => {
    if (response.statusCode < 200 || response.statusCode >= 300) {
      console.error("Error: Anthropic API returned status", response.statusCode);
      console.error(data);
      return;
    }

    try {
      const parsed = JSON.parse(data);
      const content = parsed.content && parsed.content[0] && parsed.content[0].text;
      if (!content) {
        throw new Error("Empty response content.");
      }

      const menuArray = JSON.parse(content);
      if (!Array.isArray(menuArray)) {
        throw new Error("Response is not a JSON array.");
      }

      const entries = menuArray
        .map((entry) => JSON.stringify(entry, null, 2))
        .join(",\n");

      console.log(entries);
    } catch (error) {
      console.error("Error: Failed to parse response.");
      console.error(error.message);
    }
  });
});

request.on("error", (error) => {
  console.error("Error: Request failed.");
  console.error(error.message);
});

request.write(payload);
request.end();
