const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function dashboard() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/index.html");
    await driver.findElement({ id: "navDashboard" }).click();

    let currentUrl = await driver.getCurrentUrl();
    let expectedUrl = "http://127.0.0.1:5500/dashboard.html";

    assert.strictEqual(
      currentUrl,
      expectedUrl,
      "Navigation to Dashboard page failed."
    );


    console.log("Test passed: Navigation to Dashboard page successful.");
  }
  
  finally {
    await driver.quit();
  }
}
dashboard();