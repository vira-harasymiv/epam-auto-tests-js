//Checks if the opened URL matches the expected text
async function openedUrlContainsText(text) {
  await expect(browser).toHaveUrl(expect.stringContaining(text));
}

module.exports = openedUrlContainsText;
