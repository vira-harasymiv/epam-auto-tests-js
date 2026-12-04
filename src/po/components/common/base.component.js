class BaseComponent {
  /**
   * @param {string} rootSelector - selector of the component root element
   */
  constructor(rootSelector) {
    this.rootSelector = rootSelector;
  }

  // Root element of the component
  get rootEl() {
    return $(this.rootSelector);
  }
}

module.exports = BaseComponent;
