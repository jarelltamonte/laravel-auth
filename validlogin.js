const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function example() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/login.html");
    await driver.findElement({ id: "username" }).sendKeys("student");
    await driver.findElement({ id: "password" }).sendKeys("12345");
    await driver.findElement({ id: "loginBtn" }).click();

    let element = await driver.findElement({ id: "message" });
    let actualText = await element.getText();
    let expectedText = "Login Successful";

    assert.strictEqual(
      actualText,
      expectedText,
      "Login message should be 'Login Successful'",
    );
    console.log("Test passed: Login credentials are correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
example();
