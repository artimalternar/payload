import type { RequestContext as OriginalRequestContext } from "@altenar/payload";

declare module "@altenar/payload" {
  // Create a new interface that merges your additional fields with the original one
  export interface RequestContext extends OriginalRequestContext {
    myObject?: string;
    // ...
  }
}
