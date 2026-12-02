const { productsPage, cartPage } = require('../po/pages');

const loginViaCookie = require('../config/utils/auth.helpers');

const allure = require('@wdio/allure-reporter');

describe('Cart tests', () => {
  beforeEach(async () => {
    allure.addStep('1. Login as Standard User');
    await loginViaCookie();
  });

  it('added items should appear in the cart', async () => {
    allure.addStep('2. Remember product names and their count');
    const products = await productsPage.getProductNames();
    const expectedItemsNumber = await productsPage.getItemsNumber();

    allure.addStep('3. Add all products to the cart');
    await productsPage.addAllItemsToCart();
    allure.addStep(
      '4. Check if the number of added products appears near the cart icon',
    );
    await expect(productsPage.header.cartBadge).toHaveText(expectedItemsNumber);

    allure.addStep('5. Click on the cart icon');
    await productsPage.header.openCart();
    const productsInCart = await cartPage.getCartItemNames();
    allure.addStep('6. Check if all added products appear in the cart');
    expect(products).toEqual(productsInCart);
  });
});
