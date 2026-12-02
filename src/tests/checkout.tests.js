const {
  productsPage,
  cartPage,
  checkoutPage,
  overviewCheckoutPage,
  completeCheckoutPage,
} = require('../po/pages');

const loginViaCookie = require('../config/utils/auth.helpers');

const allure = require('@wdio/allure-reporter');

const { faker } = require('@faker-js/faker');

describe('Checkout tests', () => {
  let products;
  let priceOfAllItems;
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const zipCode = faker.location.zipCode();
  const expectedSuccessMessage = 'Thank you for your order!';

  beforeEach(async () => {
    allure.addStep('1. Login as Standard User');
    await loginViaCookie();

    allure.addStep('2. Remember all products and find their total price');
    products = await productsPage.getProductNames();
    priceOfAllItems = await productsPage.getSumOfAllItems();

    allure.addStep('3. Add all items to the cart');
    await productsPage.addAllItemsToCart();
    allure.addStep('4. Click on the cart icon');
    await productsPage.header.openCart();
    allure.addStep('5. Click on the checkout button');
    await cartPage.clickCheckout();
    allure.addStep('6. Fill in the form with valid data');
    await checkoutPage.fillCheckoutForm(firstName, lastName, zipCode);
    allure.addStep('7. Click on the Continue button');
    await checkoutPage.clickContinue();
  });

  it('checkout shows the added products and correct price', async () => {
    allure.addStep('8. Observe the added products and their total price');
    const checkoutProducts = await overviewCheckoutPage.getCheckoutProducts();
    const checkoutSum = await overviewCheckoutPage.getTotalPrice();

    allure.addStep('9. Check if all added products to the cart are shown');
    await expect.soft(products).toEqual(checkoutProducts);
    allure.addStep('10. Check if the total sum is correct');
    await expect.soft(checkoutSum).toBe(priceOfAllItems);
  });

  it('order completes with a success message', async () => {
    allure.addStep('8. Click on the Finish button');
    await overviewCheckoutPage.clickFinish();

    allure.addStep('9. Check the success message');
    await expect(completeCheckoutPage.checkoutContainer.successText).toHaveText(
      expectedSuccessMessage,
    );
  });
});
