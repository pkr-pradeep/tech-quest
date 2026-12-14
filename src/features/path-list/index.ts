/**
 * Public API for the PathList feature module.
 *
 * Inputs:
 * - heading: string
 * - items: PathRowItem[] (done | current | upcoming | locked)
 * - loading?, error?, emptyMessage?
 *
 * Events:
 * - onSelectItem(item) — disabled for locked rows (displays lockReason).
 */
export { PathList, type PathListProps } from './components/PathList';
export {
  validatePathItems,
  type PathRowItem,
  type PathRowStatus,
} from './model/types';
