import { payOf, SALE_TYPES } from '../data/seedSales';
import type { SaleType, SortMode } from '../types/sale';
import { catIcon, Chip, Icon } from './Icons';

export function FilterChips({
  floating,
  bar,
  savedCount,
  onlySaved,
  onToggleOnlySaved,
  payF,
  onRemovePay,
  items,
  onRemoveItem,
  when,
  onToggleWhen,
  canSortNearest,
  sortBy,
  onToggleNearest,
  onOpenPaySheet,
  saleType,
  onToggleSaleType,
  filterCats,
  activeCats,
  onToggleCat,
  hasFilters,
  onClearAll,
  areaName,
}: {
  floating: boolean;
  bar?: boolean;
  savedCount: number;
  onlySaved: boolean;
  onToggleOnlySaved: () => void;
  payF: string[];
  onRemovePay: (id: string) => void;
  items: string[];
  onRemoveItem: (item: string) => void;
  when: 'today' | 'weekend' | null;
  onToggleWhen: (target: 'today' | 'weekend') => void;
  canSortNearest?: boolean;
  sortBy?: SortMode;
  onToggleNearest?: () => void;
  onOpenPaySheet: () => void;
  saleType: SaleType | null;
  onToggleSaleType: (t: SaleType) => void;
  filterCats: string[];
  activeCats: string[];
  onToggleCat: (c: string) => void;
  hasFilters: boolean;
  onClearAll: () => void;
  areaName?: string | null;
}) {
  return (
    <div className="discovery-controls">
      <div className="filters category-scroller is-bar" role="group" aria-label="Item categories">
        <button type="button" className="category-button" aria-pressed={!activeCats.length} onClick={() => activeCats.forEach(onToggleCat)}>
          <Icon name="cat-tag" size={23} /><span>All</span>
        </button>
        {filterCats.map((c) => (
          <button key={c} type="button" className="category-button" aria-pressed={activeCats.includes(c)} onClick={() => onToggleCat(c)}>
            <Icon name={catIcon(c)} size={23} /><span>{c}</span>
          </button>
        ))}
      </div>
      <div className="discovery-context">
        <div className="context-summary">
          <span className="context-location"><Icon name="locate" size={15} />{areaName || 'Current map area'}</span>
          <label className="context-date">
            <Icon name="cal" size={15} />
            <select aria-label="Sale date" value={when || ''} onChange={(e) => {
              const next = e.target.value as 'today' | 'weekend' | '';
              if (next) { if (next !== when) onToggleWhen(next); }
              else if (when) onToggleWhen(when);
            }}>
              <option value="">Upcoming</option><option value="today">Today</option><option value="weekend">This weekend</option>
            </select>
          </label>
          <details className="advanced-filters">
            <summary><Icon name="list" size={16} /><span>Filters{hasFilters ? ' ·' : ''}</span></summary>
            <div className="advanced-filter-content">
              {onlySaved && <Chip active label="Saved sales" onClick={onToggleOnlySaved}>Saved ({savedCount})</Chip>}
              {payF.map((id) => <Chip key={id} active label={payOf(id)?.label || id} onClick={() => onRemovePay(id)}>{payOf(id)?.label || id}</Chip>)}
              {items.map((i) => <Chip key={i} active label={i} onClick={() => onRemoveItem(i)}>{i}</Chip>)}
              {canSortNearest && onToggleNearest && <Chip active={sortBy === 'nearest'} label="Nearest" onClick={onToggleNearest}>Nearest</Chip>}
              <button type="button" className="chip" aria-haspopup="dialog" onClick={onOpenPaySheet}>Payment methods</button>
              {SALE_TYPES.map((t) => <Chip key={t} label={t} active={saleType === t} onClick={() => onToggleSaleType(t)}>{t}</Chip>)}
              {hasFilters && <button type="button" className="btn btn-ghost btn-sm" onClick={onClearAll}>Clear all</button>}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
