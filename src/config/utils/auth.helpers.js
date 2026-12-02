async function loginViaCookie() {
  await browser.url('/');

  await browser.setCookies({
    name: 'session-username',
    value: 'standard_user',
    domain: 'www.saucedemo.com',
  });
  await browser.url('/inventory.html');
}

module.exports = loginViaCookie;
