/**
 * Tool content exports for all languages
 * Requirements: 3.1 - Multi-language support
 */

export { toolContentEn } from './en';
export { toolContentJa } from './ja';
export { toolContentKo } from './ko';
export { toolContentEs } from './es';
export { toolContentFr } from './fr';
export { toolContentDe } from './de';
export { toolContentZh } from './zh';
export { toolContentZhTW } from './zh-TW';
export { toolContentPt } from './pt';
export { toolContentAr } from './ar';
export { toolContentHe } from './he';
export { toolContentIt } from './it';
export { toolContentId } from './id';
export { toolContentVn } from './vi';
export { toolContentPl } from './pl';
export { toolContentCs } from './cs';
export { toolContentHi } from './hi';
export { toolContentSv } from './sv';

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

