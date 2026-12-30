import type { ComparisonGroup } from '../../types/personality';

/** Apare lângă slidere când comparația nu e cu toată lumea. */
export const COMPARISON_NOTES: Record<ComparisonGroup, string | null> = {
  toti: null,
  femei:
    'Punctele arată locul printre femei. Numele și textele vin tot din comparația cu toată lumea.',
  barbati:
    'Punctele arată locul printre bărbați. Numele și textele vin tot din comparația cu toată lumea.',
};
