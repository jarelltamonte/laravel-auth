const { Builder } = require("selenium-webdriver");
const assert = require("assert");

async function shortpassword() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("http://127.0.0.1:5500/register.html");
    await driver.findElement({ id: "name" }).sendKeys("Jarell Tamonte");
    await driver.findElement({ id: "email" }).sendKeys("jarelltamonte@gmail.com");
    await driver.findElement({ id: "regPassword" }).sendKeys("145");
    await driver.findElement({ id: "registerBtn" }).click();

    let element = await driver.findElement({ id: "regMessage" });
    let actualText = await element.getText();
    let expectedText = "Password must be at least 5 characters";

    assert.strictEqual(
          actualText,
          expectedText,
          "Registration message should be 'Password must be at least 5 characters'",
        );

    console.log("Test passed: Short password on register message is correct.");
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await driver.quit();
  }
}
shortpassword();
