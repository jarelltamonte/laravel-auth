const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function invalidlogin() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/login.html");
    await driver.findElement({ id: "username" }).sendKeys("admin");
    await driver.findElement({ id: "password" }).sendKeys("12345");
    await driver.findElement({ id: "loginBtn" }).click();

    let element = await driver.findElement({ id: "message" });
    let actualText = await element.getText();
    let expectedText = "Invalid Username or Password";

    assert.strictEqual(
      actualText,
      expectedText,
      "Login message should be 'Invalid Username or Password'",
    );
    console.log("Test passed: Invalid login credentials message are correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
invalidlogin();
