const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function emptypassword() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/login.html");
    await driver.findElement({ id: "username" }).sendKeys("admin");
    await driver.findElement({ id: "password" }).sendKeys("");
    await driver.findElement({ id: "loginBtn" }).click();

    let element = await driver.findElement({ id: "message" });
    let actualText = await element.getText();
    let expectedText = "Password cannot be empty";

    assert.strictEqual(
      actualText,
      expectedText,
      "Login message should be 'Password cannot be empty'",
    );
    console.log("Test passed: Empty password message is correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
emptypassword();
