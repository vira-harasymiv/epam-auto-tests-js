class BaseComponent {
  constructor(rootSelector) {
    this.rootSelector = rootSelector;
  }

  get rootEl() {
    return $(this.rootSelector);
  }

  clickButton(name) {
    return this[`${name.toLowerCase()}Btn`].click();
  }
}

module.exports = BaseComponent;
