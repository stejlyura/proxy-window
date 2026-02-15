class a {
  root;
  phantom;
  view;
  itemHeight;
  renderItem;
  state;
  constructor(t) {
    this.root = t.root, this.itemHeight = t.itemHeight, this.renderItem = t.renderItem, this.state = this.createProxy(t.data), this.setupStyles(), this.createDom(), this.root.addEventListener("scroll", () => this.onScroll()), this.onScroll();
  }
  createProxy(t) {
    const o = this;
    return new Proxy(t, {
      set(s, e, r, h) {
        const i = Reflect.set(s, e, r, h);
        return (e === "length" || !isNaN(Number(e))) && o.refresh(), i;
      }
    });
  }
  setupStyles() {
    this.root.style.position = "relative", this.root.style.overflowY = "auto";
  }
  createDom() {
    this.phantom = document.createElement("div"), this.phantom.style.position = "absolute", this.phantom.style.width = "100%", this.phantom.style.zIndex = "-1", this.view = document.createElement("div"), this.view.style.position = "absolute", this.view.style.width = "100%", this.view.style.top = "0", this.root.appendChild(this.phantom), this.root.appendChild(this.view), this.updatePhantomHeight();
  }
  updatePhantomHeight() {
    this.phantom.style.height = `${this.state.length * this.itemHeight}px`;
  }
  refresh() {
    this.updatePhantomHeight(), this.onScroll();
  }
  onScroll() {
    const t = this.root.scrollTop, o = this.root.clientHeight, s = 2, e = Math.max(0, Math.floor(t / this.itemHeight) - s), r = Math.min(
      this.state.length,
      Math.ceil((t + o) / this.itemHeight) + s
    );
    this.view.style.transform = `translateY(${e * this.itemHeight}px)`;
    let h = "";
    for (let i = e; i < r; i++) {
      const l = this.state[i];
      l && (h += this.renderItem(l));
    }
    this.view.innerHTML = h;
  }
}
export {
  a as VirtualList
};
