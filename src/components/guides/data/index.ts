import type { GuidePageData } from '../types';
import { GUIDES_BATCH1 } from './guides-batch1';
import { GUIDES_BATCH2 } from './guides-batch2';

export { GUIDES_BATCH1 } from './guides-batch1';
export { GUIDES_BATCH2 } from './guides-batch2';

export const GUIDES_BY_SLUG: Record<string, GuidePageData> = {
  ...GUIDES_BATCH1,
  ...GUIDES_BATCH2,
};
