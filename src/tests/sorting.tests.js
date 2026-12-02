const { productsPage } = require('../po/pages');

const allure = require('@wdio/allure-reporter');

const loginViaCookie = require('../config/utils/auth.helpers');

describe('Tests on sorting feature', () => {
  beforeEach(async () => {
    allure.addStep('1. Login as Standard User');
    await loginViaCookie();
  });

  it('ability to sort by lowest price', async () => {
    allure.addStep('2. Sort products be lowest price');
    await productsPage.sortBy('lohi');
    allure.addStep('3. Observe the sorted products');
    const prices = await productsPage.getPricesList();
    allure.addStep('4. Check if products are sorted from lowest price');
    await expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('ability to sort by highest price', async () => {
    allure.addStep('2. Sort products be highest price');
    await productsPage.sortBy('hilo');
    allure.addStep('3. Observe the sorted products');
    const prices = await productsPage.getPricesList();
    allure.addStep('4. Check if products are sorted from highest price');
    await expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  it('ability to sort from A to Z', async () => {
    allure.addStep('2. Sort products from A to Z');
    await productsPage.sortBy('az');
    allure.addStep('3. Observe the sorted products');
    const productNames = await productsPage.getProductNames();
    allure.addStep('4. Check if products are sorted from A to Z');
    await expect(productNames).toEqual(
      [...productNames].sort((a, b) => a.localeCompare(b)),
    );
  });

  it('ability to sort from Z to A', async () => {
    allure.addStep('2. Sort products from Z to A');
    await productsPage.sortBy('za');
    allure.addStep('3. Observe the sorted products');
    const productNames = await productsPage.getProductNames();
    allure.addStep('4. Check if products are sorted from Z to A');
    await expect(productNames).toEqual(
      [...productNames].sort((a, b) => b.localeCompare(a)),
    );
  });
});
