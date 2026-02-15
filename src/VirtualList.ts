export interface VirtualListOptions<T> {
  root: HTMLElement;
  itemHeight: number;
  data: T[];
  renderItem: (item: T) => string;
}

export class VirtualList<T> {
  private root: HTMLElement;
  private phantom!: HTMLDivElement;
  private view!: HTMLDivElement;
  private itemHeight: number;
  private renderItem: (item: T) => string;
  
  public state: T[];

  constructor(options: VirtualListOptions<T>) {
    this.root = options.root;
    this.itemHeight = options.itemHeight;
    this.renderItem = options.renderItem;

    this.state = this.createProxy(options.data);

    this.setupStyles();
    this.createDom();
    
    this.root.addEventListener('scroll', () => this.onScroll());
    this.onScroll();
  }

  private createProxy(rawData: T[]): T[] {
    const self = this;
    return new Proxy(rawData, {
      set(target, prop, value, receiver) {
        const result = Reflect.set(target, prop, value, receiver);
        
        if (prop === 'length' || !isNaN(Number(prop))) {
          self.refresh(); 
        }
        return result;
      }
    });
  }

  private setupStyles() {
    this.root.style.position = 'relative';
    this.root.style.overflowY = 'auto';
  }

  private createDom() {
    this.phantom = document.createElement('div');
    this.phantom.style.position = 'absolute';
    this.phantom.style.width = '100%';
    this.phantom.style.zIndex = '-1';

    this.view = document.createElement('div');
    this.view.style.position = 'absolute';
    this.view.style.width = '100%';
    this.view.style.top = '0';

    this.root.appendChild(this.phantom);
    this.root.appendChild(this.view);
    
    this.updatePhantomHeight();
  }

  private updatePhantomHeight() {
    this.phantom.style.height = `${this.state.length * this.itemHeight}px`;
  }

  private refresh() {
    this.updatePhantomHeight();
    this.onScroll();
  }

  private onScroll(): void {
    const scrollTop = this.root.scrollTop;
    const viewportHeight = this.root.clientHeight;

    const buffer = 2;
    
    const start = Math.max(0, Math.floor(scrollTop / this.itemHeight) - buffer);
    const end = Math.min(
      this.state.length,
      Math.ceil((scrollTop + viewportHeight) / this.itemHeight) + buffer
    );

    this.view.style.transform = `translateY(${start * this.itemHeight}px)`;

    let html = '';
    for (let i = start; i < end; i++) {
      const item = this.state[i];
      if (item) {
        html += this.renderItem(item);
      }
    }
    this.view.innerHTML = html;
  }
}