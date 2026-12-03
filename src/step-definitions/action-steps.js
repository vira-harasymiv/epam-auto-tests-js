const { Given, When } = require('@wdio/cucumber-framework');

const { pages } = require('../po/pages');

// Open any page
Given('the {string} page is opened', function (page) {
  return pages[page.toLowerCase()].open();
});

// Fill a field of the login form
When(
  'the user enters the {string} in the {string} field',
  function (value, fieldName) {
    return pages.login.loginForm.fillInputField(fieldName, value);
  },
);

// Click Login button
When('the user clicks on the {string} button', function (buttonName) {
  return pages.login.loginForm.clickButton(buttonName);
});

// Login via cookie
Given('the user is logged in as {string}', async function (user) {
  await browser.url('/');
  await browser.setCookies({
    name: 'session-username',
    value: user,
    domain: 'www.saucedemo.com',
  });
  await browser.url('/inventory.html');
});

// Sort by the relevant option
When('the user selects {string} option', function (value) {
  return pages.products.sort(value);
});

// Put all products to the cart
When('All products are added to the cart', async function () {
  this.addedProducts = await pages.products.getProductNames();
  return pages.products.addAllItemsToCart();
});

// Open the cart
When('the user opens the cart', function () {
  return pages.products.header.openCart();
});
