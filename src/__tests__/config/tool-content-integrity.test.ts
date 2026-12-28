import { describe, expect, it } from 'vitest';
import { getAllTools } from '@/config/tools';
import { getToolContent } from '@/config/tool-content';
// Only English is published, so the other catalogues are imported directly.
import { toolContentEn } from '@/config/tool-content/en';
import { toolContentPl } from '@/config/tool-content/pl';
import { toolContentCs } from '@/config/tool-content/cs';
import { toolContentHi } from '@/config/tool-content/hi';
import { toolContentSv } from '@/config/tool-content/sv';
import { toolContentZh } from '@/config/tool-content/zh';

describe('tool content integrity', () => {
  it('provides fallback content for every configured tool to avoid 404 pages', () => {
    const missingTools = getAllTools()
      .map((tool) => tool.id)
      .filter((toolId) => !getToolContent('en', toolId));

    expect(missingTools).toEqual([]);
  });

  it('provides complete Polish tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentPl[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentPl[toolId]);

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentPl).sort()).toEqual(englishToolIds.sort());
    expect(toolContentPl['merge-pdf']?.title).toBe('Połącz PDF');
    expect(toolContentPl['split-pdf']?.title).toBe('Podziel PDF');
    expect(toolContentPl['compress-pdf']?.title).toBe('Kompresuj PDF');
  });

  it('provides complete Czech tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentCs[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentCs[toolId]);

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentCs).sort()).toEqual(englishToolIds.sort());
    expect(toolContentCs['merge-pdf']?.title).toBe('Spojit soubory do PDF');
    expect(toolContentCs['split-pdf']?.title).toBe('Rozdělit PDF');
    expect(toolContentCs['compress-pdf']?.title).toBe('Komprimovat PDF');
  });

  it('provides complete Hindi tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentHi[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentHi[toolId]);

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentHi).sort()).toEqual(englishToolIds.sort());
    expect(toolContentHi['merge-pdf']?.title).toBe('PDF मर्ज करें');
    expect(toolContentHi['split-pdf']?.title).toBe('PDF विभाजित करें');
    expect(toolContentHi['compress-pdf']?.title).toBe('PDF कंप्रेस करें');
  });

  it('provides complete Swedish tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentSv[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentSv[toolId]);

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentSv).sort()).toEqual(englishToolIds.sort());
    expect(toolContentSv['merge-pdf']?.title).toBe('Slå ihop PDF');
    expect(toolContentSv['split-pdf']?.title).toBe('Dela PDF');
    expect(toolContentSv['compress-pdf']?.title).toBe('Komprimera PDF');
  });

  it('keeps Chinese tool titles localized instead of falling back to English slugs', () => {
    expect(toolContentZh['merge-pdf']?.title).toContain('合并');
    expect(toolContentZh['split-pdf']?.title).toBe('拆分PDF');
    expect(toolContentZh['compress-pdf']?.title).toBe('压缩PDF');
    expect(toolContentZh['edit-pdf']?.title).toBe('编辑PDF');
    expect(toolContentZh['organize-pdf']?.title).toBe('整理PDF');
    expect(toolContentZh['pdf-to-docx']?.title).toBe('PDF转Word');
  });
});
