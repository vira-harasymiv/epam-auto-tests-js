const { Given, When } = require('@wdio/cucumber-framework');
const { pages } = require('../po/pages');
const { faker } = require('@faker-js/faker');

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

// Click a button on the page
When(
  'the user clicks on the {string} button on the {string} page',
  function (buttonName, page) {
    return pages[page.toLowerCase()].clickButton(buttonName);
  },
);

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

// Add all products to the cart and remember their names and total price
When('all products are added to the cart', async function () {
  this.addedProducts = await pages.products.getProductNames();
  this.priceOfAllItems = await pages.products.getSumOfAllItems();
  return pages.products.addAllItemsToCart();
});

// Open the cart
When('the user opens the cart', function () {
  return pages.products.header.openCart();
});

// Fill in the checkout form using valid data
When('the user fills in the checkout form with valid data', function () {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const zipCode = faker.location.zipCode();
  return pages.checkout.fillCheckoutForm(firstName, lastName, zipCode);
});

// Fill in the checkout form using any data
When(
  'the user fills in the checkout form with {string}, {string} and {string}',
  function (firstName, lastName, zipCode) {
    return pages.checkout.fillCheckoutForm(firstName, lastName, zipCode);
  },
);

// Wait for page being loaded
Given('the user is on the {string} page', function (page) {
  return pages[page.toLowerCase()].waitForLoaded();
});
