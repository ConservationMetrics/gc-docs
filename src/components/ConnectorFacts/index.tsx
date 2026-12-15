import React from 'react';
import Link from '@docusaurus/Link';
import {
  connectors,
  directionLabels,
  methodLabels,
  outputLabels,
  credentialLabels,
  ownershipLabels,
  explorerViewLabels,
} from '@site/src/data/connectors';

// The "at a glance" table at the top of a connector page. Reads the same
// entry as the catalog card, from src/data/connectors.ts.
export default function ConnectorFacts({ id }: { id: string }) {
  const c = connectors.find((x) => x.id === id);
  if (!c) {
    throw new Error(`ConnectorFacts: no connector with id "${id}" in src/data/connectors.ts`);
  }

  const rows: [string, React.ReactNode][] = [];
  if (c.upstream) rows.push(['Source', <Link to={c.upstream}>{c.upstream.replace(/^https?:\/\//, '').replace(/\/$/, '')}</Link>]);
  rows.push(['What it does', directionLabels[c.direction]]);
  rows.push(['How it runs', c.methods.map((m) => methodLabels[m]).join(', ')]);
  rows.push(['What you need', credentialLabels[c.credentials]]);
  if (c.outputs.length) rows.push(['What you get', c.outputs.map((o) => outputLabels[o]).join(', ')]);
  if (c.ownership) rows.push(['Whose data', ownershipLabels[c.ownership]]);
  if (c.explorerViews?.length) {
    rows.push(['GC Explorer views', c.explorerViews.map((v) => explorerViewLabels[v]).join(', ')]);
  }
  rows.push([
    c.scripts.length > 1 ? 'Windmill scripts' : 'Windmill script',
    c.scripts.map((s, i) => (
      <React.Fragment key={s}>
        {i > 0 && <br />}
        <code>{s}</code>
      </React.Fragment>
    )),
  ]);
  if (c.source) rows.push(['Source code', <Link to={c.source}>GC Scripts Hub on GitHub</Link>]);

  return (
    <table>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row" style={{ textAlign: 'left', whiteSpace: 'nowrap' }}>{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
