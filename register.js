const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function register() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/index.html");
    await driver.findElement({ id: "navRegister" }).click();

    let currentUrl = await driver.getCurrentUrl();
    let expectedUrl = "http://127.0.0.1:5500/register.html";

    assert.strictEqual(
      currentUrl,
      expectedUrl,
      "Navigation to Register page failed."
    );


    console.log("Test passed: Navigation to Register page successful.");
  }
  
  finally {
    await driver.quit();
  }
}
register();