/**
 * Tool content exports for all languages
 * Requirements: 3.1 - Multi-language support
 */

export { toolContentEn } from './en';

import { toolContentEn } from './en';
import { ToolContent } from '@/types/tool';
import type { Locale } from '@/lib/i18n/config';

export type { Locale } from '@/lib/i18n/config';


/**
 * Get tool content. Only English is published (see enabledLocales), so the
 * other catalogues are not imported here to keep them out of the bundle.
 */
export function getToolContent(_locale: Locale, toolId: string): ToolContent | undefined {
  return toolContentEn[toolId];
}

