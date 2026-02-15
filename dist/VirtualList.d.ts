export interface VirtualListOptions<T> {
    root: HTMLElement;
    itemHeight: number;
    data: T[];
    renderItem: (item: T) => string;
}
export declare class VirtualList<T> {
    private root;
    private phantom;
    private view;
    private itemHeight;
    private renderItem;
    state: T[];
    constructor(options: VirtualListOptions<T>);
    private createProxy;
    private setupStyles;
    private createDom;
    private updatePhantomHeight;
    private refresh;
    private onScroll;
}
//# sourceMappingURL=VirtualList.d.ts.map