import React, { useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {
  connectors,
  categoryLabels,
  directionLabels,
  methodLabels,
  type Category,
  type Connector,
} from '@site/src/data/connectors';

type FilterKey = 'categories' | 'direction' | 'methods' | 'ownership';

// Files is a section of the listing but not a filter: "How it runs: From a
// file" finds every file-based connector, including tool exports.
const { files: _files, ...categoryFilterLabels } = categoryLabels;

// Shown on the category pills and the listing headings.
const categoryEmoji: Record<Category, string> = {
  surveys: '📋',
  'field-mapping': '🗺️',
  alerts: '🛰️',
  biodiversity: '🌿',
  files: '📁',
  metadata: '🏷️',
  outbound: '📤',
};

// Shorter pill text than the full labels used on connector pages.
const ownershipFilterLabels = { own: "Community's own", public: 'Public data' };

const filterGroups: {
  key: FilterKey;
  label: string;
  emoji: string;
  options: Record<string, string>;
  wide?: boolean;
}[] = [
  { key: 'categories', label: 'Category', emoji: '🗂️', options: categoryFilterLabels, wide: true },
  { key: 'direction', label: 'What it does', emoji: '🔄', options: directionLabels },
  { key: 'methods', label: 'How it runs', emoji: '⏱️', options: methodLabels },
  { key: 'ownership', label: 'Whose data', emoji: '🤝', options: ownershipFilterLabels },
];

type Selection = Record<FilterKey, Set<string>>;

const emptySelection = (): Selection => ({
  categories: new Set(),
  direction: new Set(),
  methods: new Set(),
  ownership: new Set(),
});

function valuesOf(connector: Connector, key: FilterKey): string[] {
  const value = connector[key];
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

// Within a group, any selected value matches. Across groups, all must match.
function matches(connector: Connector, selection: Selection, query: string): boolean {
  for (const { key } of filterGroups) {
    const selected = selection[key];
    if (selected.size === 0) continue;
    if (!valuesOf(connector, key).some((v) => selected.has(v))) return false;
  }
  if (!query) return true;
  const haystack = `${connector.name} ${connector.summary}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

function ConnectorCard({ connector }: { connector: Connector }) {
  const href = connector.page ?? connector.source;
  const external = !connector.page;
  const how = connector.methods.map((m) => methodLabels[m]).join(', ');
  return (
    <li className={styles.card}>
      <h4 className={styles.cardTitle}>
        {href ? <Link to={href}>{connector.name}</Link> : connector.name}
      </h4>
      <p className={styles.cardSummary}>{connector.summary}</p>
      <p className={styles.cardMeta}>
        {how}
        {external && connector.source && ' · README on GitHub'}
      </p>
    </li>
  );
}

export default function ConnectorCatalog() {
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState<Selection>(emptySelection);

  const toggle = (key: FilterKey, value: string) => {
    setSelection((prev) => {
      const next = { ...prev, [key]: new Set(prev[key]) };
      if (next[key].has(value)) next[key].delete(value);
      else next[key].add(value);
      return next;
    });
  };

  const filtering = query.trim() !== '' || filterGroups.some(({ key }) => selection[key].size > 0);
  const visible = useMemo(
    () => connectors.filter((c) => matches(c, selection, query.trim())),
    [selection, query],
  );

  // Show results under their categories. A connector in two categories
  // appears in both, so the Files section lists every way to import a file.
  const sections = (Object.keys(categoryLabels) as Category[])
    .filter((cat) => selection.categories.size === 0 || selection.categories.has(cat))
    .map((cat) => ({
      cat,
      items: visible
        .filter((c) => c.categories.includes(cat))
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((s) => s.items.length > 0);

  return (
    <div className={styles.catalog}>
      <div className={styles.controls}>
        <input
          type="search"
          className={styles.search}
          placeholder="Search connectors"
          aria-label="Search connectors"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className={styles.groups}>
          {filterGroups.map(({ key, label, emoji, options, wide }) => (
            <fieldset key={key} className={`${styles.group} ${wide ? styles.wide : ''}`}>
              <legend className={styles.groupLabel}>
                <span aria-hidden="true">{emoji}</span> {label}
              </legend>
              <div className={styles.chips}>
                {Object.entries(options).map(([value, text]) => (
                  <button
                    key={value}
                    type="button"
                    className={styles.chip}
                    aria-pressed={selection[key].has(value)}
                    onClick={() => toggle(key, value)}
                  >
                    {key === 'categories' && (
                      <span aria-hidden="true">{categoryEmoji[value as Category]} </span>
                    )}
                    {text}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <p className={styles.status} aria-live="polite">
          {filtering
            ? `${visible.length} of ${connectors.length} connectors match.`
            : `${connectors.length} connectors.`}
          {filtering && (
            <>
              {' '}
              <button
                type="button"
                className={styles.reset}
                onClick={() => {
                  setQuery('');
                  setSelection(emptySelection());
                }}
              >
                Clear filters
              </button>
            </>
          )}
        </p>
      </div>

      {sections.length === 0 && (
        <p>
          No connector matches. If you need one for a tool that isn't listed,{' '}
          <Link to="https://github.com/ConservationMetrics/gc-scripts-hub/issues">
            open an issue on GitHub
          </Link>
          .
        </p>
      )}

      {sections.map(({ cat, items }) => (
        <section key={cat} className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <span aria-hidden="true">{categoryEmoji[cat]}</span> {categoryLabels[cat]}
          </h3>
          <ul className={styles.grid}>
            {items.map((c) => (
              <ConnectorCard key={c.id} connector={c} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
