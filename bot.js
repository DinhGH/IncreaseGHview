const puppeteer = require("puppeteer");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runBot() {
  const browser = await puppeteer.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  });

  const page = await browser.newPage();

  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36"
  );

  while (true) {
    try {
      await page.goto(
        "https://github.com/DinhGH",
        {
          waitUntil: "networkidle2",
          timeout: 60000,
        }
      );

      console.log(
        "Visited:",
        new Date().toLocaleTimeString()
      );
    } catch (err) {
      console.log(err.message);
    }

    const delay =
      Math.floor(Math.random() * 60000) + 30000;

    await sleep(delay);
  }
}

runBot();