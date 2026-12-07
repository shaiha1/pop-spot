import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Search, SlidersHorizontal, X, Map as MapIcon, List as ListIcon } from 'lucide-react';
import { CATEGORIES, CITIES } from '@/lib/constants';
import { getDemoSpace } from '@/lib/demoSpaces';
import { getSearchLandingCopy } from '@/lib/seoContent';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import SpaceCard from '@/components/spaces/SpaceCard';
import SearchMap from '@/components/spaces/SearchMap';

const SORT_OPTIONS = [
  { value: 'newest', label: 'החדשים ביותר' },
  { value: 'price_asc', label: 'מחיר: מהנמוך לגבוה' },
  { value: 'price_desc', label: 'מחיר: מהגבוה לנמוך' },
  { value: 'guests_desc', label: 'תפוסה: מהגדולה לקטנה' },
];

export default function SearchPage() {
  const [user, setUser] = useState(null);
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [mobileView, setMobileView] = useState('list'); // 'list' | 'map' — desktop always shows both
  const [hoveredId, setHoveredId] = useState(null);

  const params = new URLSearchParams(window.location.search);
  const [city, setCity] = useState(params.get('city') || '');
  const [category, setCategory] = useState(params.get('category') || '');
  const [query, setQuery] = useState(params.get('q') || '');
  const [maxPrice, setMaxPrice] = useState(params.get('maxPrice') || '');
  const [minGuests, setMinGuests] = useState(params.get('minGuests') || '');
  const [sort, setSort] = useState(params.get('sort') || 'newest');
  const [fallbackSpaces, setFallbackSpaces] = useState([]);
  const [fallbackLabel, setFallbackLabel] = useState('');

  const landingCopy = getSearchLandingCopy({ category, city });
  useDocumentMeta({ title: landingCopy.title, description: landingCopy.intro });

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  useEffect(() => {
    doSearch();
  }, [city, category]);

  // Keep the URL in sync with the active filters, so a search can be
  // shared, bookmarked and restored from a link.
  useEffect(() => {
    const p = new URLSearchParams();
    if (city) p.set('city', city);
    if (category) p.set('category', category);
    if (query) p.set('q', query);
    if (maxPrice) p.set('maxPrice', maxPrice);
    if (minGuests) p.set('minGuests', minGuests);
    if (sort && sort !== 'newest') p.set('sort', sort);
    const qs = p.toString();
    window.history.replaceState(null, '', qs ? `/search?${qs}` : '/search');
  }, [city, category, query, maxPrice, minGuests, sort]);

  const doSearch = async () => {
    setLoading(true);
    const filter = { status: 'active' };
    if (city) filter.city = city;
    if (category) filter.category = category;
    const results = await base44.entities.Space.filter(filter, '-created_date', 50).catch(() => []);

    let filtered = results;
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(s => {
        const demo = getDemoSpace(s);
        return [demo?.title || s.title, demo?.description || s.description, s.city]
          .some((value) => value?.toLowerCase().includes(q));
      });
    }
    if (maxPrice) {
      filtered = filtered.filter(s => !getDemoSpace(s) && (s.starting_price || 0) <= Number(maxPrice));
    }
    if (minGuests) {
      filtered = filtered.filter(s => (s.max_guests || 0) >= Number(minGuests));
    }

    setSpaces(filtered);
    setLoading(false);

    setFallbackSpaces([]);
    setFallbackLabel('');
    if (filtered.length === 0 && (city || category)) {
      await loadFallback();
    }
  };

  // No exact matches for the active city/category filter: relax one
  // dimension at a time and show a few nearby/similar alternatives instead
  // of a dead end.
  const loadFallback = async () => {
    if (category) {
      const byCategory = await base44.entities.Space.filter({ status: 'active', category }, '-created_date', 6).catch(() => []);
      if (byCategory.length > 0) {
        setFallbackSpaces(byCategory);
        setFallbackLabel(`${CATEGORIES[category]?.label || category} בערים אחרות`);
        return;
      }
    }
    if (city) {
      const byCity = await base44.entities.Space.filter({ status: 'active', city }, '-created_date', 6).catch(() => []);
      if (byCity.length > 0) {
        setFallbackSpaces(byCity);
        setFallbackLabel(`מקומות נוספים ב${city}`);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    doSearch();
  };

  const clearFilters = () => {
    setCity('');
    setCategory('');
    setQuery('');
    setMaxPrice('');
    setMinGuests('');
    setSort('newest');
  };

  const activeFilterCount = [city, category, query, maxPrice, minGuests].filter(Boolean).length;

  const sortedSpaces = [...spaces].sort((a, b) => {
    const demoOrder = Number(Boolean(getDemoSpace(a))) - Number(Boolean(getDemoSpace(b)));
    if (demoOrder) return demoOrder;
    if (sort === 'price_asc') return (a.starting_price || 0) - (b.starting_price || 0);
    if (sort === 'price_desc') return (b.starting_price || 0) - (a.starting_price || 0);
    if (sort === 'guests_desc') return (b.max_guests || 0) - (a.max_guests || 0);
    return 0; // newest — the server already returns -created_date order
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* SEO landing copy — varies with the active city/category filters */}
      {(city || category) && (
        <div className="mb-6">
          <h1 className="font-heading font-bold text-2xl mb-1">{landingCopy.title.replace(' | PopSpot', '')}</h1>
          <p style={{ color: 'var(--brand-muted-foreground)' }}>{landingCopy.intro}</p>
          {landingCopy.details && (
            <p className="text-sm mt-2" style={{ color: 'var(--brand-muted-foreground)' }}>{landingCopy.details}</p>
          )}
        </div>
      )}

      {/* Search Bar */}
      <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--brand-muted-foreground)' }} />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="חיפוש מקומות..."
            className="if-field-input pr-10"
          />
        </div>
        <button type="submit" className="if-btn-primary">
          <span>חיפוש</span>
        </button>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="if-btn-secondary relative flex items-center gap-2"
        >
          <SlidersHorizontal size={18} />
          סינון
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full text-xs flex items-center justify-center"
                  style={{ background: 'var(--brand-primary)', color: 'var(--brand-on-primary)' }}>
              {activeFilterCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setMobileView(mobileView === 'map' ? 'list' : 'map')}
          className="if-btn-secondary lg:hidden flex items-center gap-2"
        >
          {mobileView === 'map' ? <ListIcon size={18} /> : <MapIcon size={18} />}
          {mobileView === 'map' ? 'רשימה' : 'חיפוש במפה'}
        </button>
      </form>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mb-6 p-4 border" style={{ borderColor: 'var(--brand-border)', background: 'var(--brand-surface)', borderRadius: 'var(--brand-radius-md)' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">סינון</h3>
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-sm font-semibold flex items-center gap-1"
                      style={{ color: 'var(--brand-primary)' }}>
                <X size={14} /> ניקוי
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-1">עיר</label>
              <select value={city} onChange={e => setCity(e.target.value)} className="if-field-input">
                <option value="">הכל</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">קטגוריה</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="if-field-input">
                <option value="">הכל</option>
                {Object.entries(CATEGORIES).filter(([, v]) => !v.hidden).map(([k, v]) => (
                  <option key={k} value={k}>{v.emoji} {v.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">מחיר מקסימלי</label>
              <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                     placeholder="₪" className="if-field-input" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">מספר אנשים</label>
              <input type="number" value={minGuests} onChange={e => setMinGuests(e.target.value)}
                     placeholder="לפחות" className="if-field-input" />
            </div>
          </div>
        </div>
      )}

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6" style={{ scrollbarWidth: 'none' }}>
        <button
          onClick={() => setCategory('')}
          className="flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full"
          style={{
            background: !category ? 'var(--brand-primary)' : 'var(--brand-surface)',
            color: !category ? 'var(--brand-on-primary)' : 'var(--brand-text)',
            border: `1px solid ${!category ? 'var(--brand-primary)' : 'var(--brand-border)'}`,
          }}
        >
          הכל
        </button>
        {Object.entries(CATEGORIES).filter(([, v]) => !v.hidden).map(([k, v]) => (
          <button
            key={k}
            onClick={() => setCategory(k)}
            className="flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full"
            style={{
              background: category === k ? 'var(--brand-primary)' : 'var(--brand-surface)',
              color: category === k ? 'var(--brand-on-primary)' : 'var(--brand-text)',
              border: `1px solid ${category === k ? 'var(--brand-primary)' : 'var(--brand-border)'}`,
            }}
          >
            {v.emoji} {v.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm" style={{ color: 'var(--brand-muted-foreground)' }}>
          {loading ? 'מחפש...' : `${spaces.length} תוצאות`}
        </p>
        <label className="flex items-center gap-2 text-sm font-semibold">
          מיון:
          <select value={sort} onChange={e => setSort(e.target.value)} className="if-field-input" style={{ minHeight: 40, width: 'auto' }}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      </div>

      {/* Results: list + map split on desktop, toggled single view on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className={`lg:col-span-3 ${mobileView === 'map' ? 'hidden lg:block' : ''}`}>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 rounded-full animate-spin"
                   style={{ borderColor: 'var(--brand-muted)', borderTopColor: 'var(--brand-primary)' }} />
            </div>
          ) : spaces.length === 0 ? (
            <>
              <section className="text-center py-12 px-4 mb-8"
                       style={{ borderRadius: 'var(--brand-radius-lg)', background: 'var(--brand-muted)' }}>
                <h3 className="font-bold text-2xl mb-2">לא נמצאו תוצאות מדויקות</h3>
                <p style={{ color: 'var(--brand-muted-foreground)' }}>נסו לשנות את הסינון או לחפש מונח אחר</p>
              </section>
              {fallbackSpaces.length > 0 && (
                <section>
                  <h3 className="font-heading font-bold text-xl mb-4">{fallbackLabel}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {fallbackSpaces.map(s => <SpaceCard key={s.id} space={s} user={user} />)}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {sortedSpaces.map(s => (
                <div
                  key={s.id}
                  onMouseEnter={() => setHoveredId(s.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    borderRadius: 'var(--brand-radius-lg)',
                    outline: hoveredId === s.id ? '2px solid var(--brand-primary)' : 'none',
                    outlineOffset: 2,
                    transition: 'outline-color .15s ease',
                  }}
                >
                  <SpaceCard space={s} user={user} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Map column — sticky on desktop, full-screen toggled view on mobile */}
        <div
          className={`lg:col-span-2 ${mobileView === 'map' ? 'block' : 'hidden lg:block'}`}
          style={{ height: 'calc(100vh - 160px)', position: 'sticky', top: 90 }}
        >
          {!loading && (
            <SearchMap spaces={sortedSpaces.length > 0 ? sortedSpaces : fallbackSpaces} activeId={hoveredId} onMarkerHover={setHoveredId} />
          )}
        </div>
      </div>
    </div>
  );
}
