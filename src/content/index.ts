// Central content exports
import simContent from './sim';
import dpmContent from './dpm';
import simpleCheckoutContent from './simplecheckout';
import invoicingContent from './invoicing';

export interface MethodContent {
  apiExamples: string[];
  aiPrompt: string;
  aiSpecs: string;
  aiPrompts?: string[];
  guides?: string[];
  diagrams?: string[];
}

export const methodContent: Record<string, MethodContent> = {
  sim: simContent,
  dpm: dpmContent,
  simpleCheckout: simpleCheckoutContent,
  invoicing: invoicingContent,
  // unifiedCheckout removed
};

// Re-export individual method content
export { default as simContent } from './sim';
export { default as dpmContent } from './dpm';
export { default as simpleCheckoutContent } from './simplecheckout';
export { default as invoicingContent } from './invoicing';
// export { default as unifiedCheckoutContent } from './unifiedcheckout'; // removed
