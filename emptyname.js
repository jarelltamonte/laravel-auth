const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function emptyname() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/register.html");
    await driver.findElement({ id: "name" }).sendKeys("");
    await driver.findElement({ id: "email" }).sendKeys("jarelltamonte@gmail.com");
    await driver.findElement({ id: "regPassword" }).sendKeys("12345");
    await driver.findElement({ id: "registerBtn" }).click();

    let element = await driver.findElement({ id: "regMessage" });
    let actualText = await element.getText();
    let expectedText = "Name is required";

    assert.strictEqual(
      actualText,
      expectedText,
      "Registration message should be 'Name is required'",
    );
    console.log("Test passed: Empty register name message is correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
emptyname();
