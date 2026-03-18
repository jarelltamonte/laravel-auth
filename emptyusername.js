const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function emptyusername() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/login.html");
    await driver.findElement({ id: "username" }).sendKeys("");
    await driver.findElement({ id: "password" }).sendKeys("12345");
    await driver.findElement({ id: "loginBtn" }).click();

    let element = await driver.findElement({ id: "message" });
    let actualText = await element.getText();
    let expectedText = "Username cannot be empty";

    assert.strictEqual(
      actualText,
      expectedText,
      "Login message should be 'Username cannot be empty'",
    );
    console.log("Test passed: Empty username message is correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
emptyusername();
