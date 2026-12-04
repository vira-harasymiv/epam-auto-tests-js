class BasePage {
  /**
   * @param {string} url - page path relative to baseUrl
   */
  constructor(url) {
    this.url = url;
  }

  // Opens the page.
  open() {
    return browser.url(this.url);
  }

  // Checks that the browser is on this page.
  waitForLoaded() {
    return expect(browser).toHaveUrl(expect.stringContaining(this.url));
  }

  /**
   * Clicks a button of the page.
   * @param {string} name - button name (case-insensitive)
   * @returns {Promise<void>}
   */
  clickButton(name) {
    return this.buttons[name.toLowerCase()].click();
  }
}

module.exports = BasePage;
