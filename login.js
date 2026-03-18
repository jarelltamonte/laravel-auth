const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function login() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/index.html");
    await driver.findElement({ id: "navLogin" }).click();

    let currentUrl = await driver.getCurrentUrl();
    let expectedUrl = "http://127.0.0.1:5500/login.html";

    assert.strictEqual(
      currentUrl,
      expectedUrl,
      "Navigation to Login page failed."
    );


    console.log("Test passed: Navigation to Login page successful.");
  }
  
  finally {
    await driver.quit();
  }
}
login();