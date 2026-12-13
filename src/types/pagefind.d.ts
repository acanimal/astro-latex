declare module "@pagefind/default-ui" {
  export interface PagefindUIOptions {
    element: string | HTMLElement;
    bundlePath?: string;
    showImages?: boolean;
    showSubResults?: boolean;
    resetStyles?: boolean;
    autofocus?: boolean;
    translations?: Record<string, string | undefined>;
  }
  export class PagefindUI {
    constructor(options: PagefindUIOptions);
    triggerSearch(term: string): void;
  }
}
