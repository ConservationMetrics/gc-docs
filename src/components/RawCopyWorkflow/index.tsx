import React from 'react';
import styles from './styles.module.css';

type Kind = 'comapeo' | 'importer' | 'dataset';

function Card({ kind, kicker, title, children }: {
  kind: Kind;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${styles.card} ${styles[kind]}`}>
      <p className={styles.kicker}>{kicker}</p>
      <p className={styles.title}>{title}</p>
      <p className={styles.body}>{children}</p>
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className={styles.arrow} aria-hidden="true">
      <span>{label}</span>
      <i />
    </div>
  );
}

export default function RawCopyWorkflow() {
  return (
    <figure className={styles.board} aria-label="One cleaning round in three steps">
      <section className={styles.lane}>
        <h4 className={styles.laneTitle}>1. Before cleaning: capture the raw data</h4>
        <Card kind="comapeo" kicker="CoMapeo Desktop" title="Export observations">
          Export the observations as GeoJSON, before anyone edits them.
        </Card>
        <Arrow label="Upload" />
        <Card kind="importer" kicker="Guardian Connector" title="Dataset Importer">
          <strong>Create</strong> the first time, then <strong>Merge</strong> on
          the observation ID with <strong>Existing records win</strong>.
        </Card>
        <Arrow label="Adds observations it has not seen before" />
        <Card kind="dataset" kicker="Guardian Connector" title="Raw dataset">
          Keeps the first imported version of each observation. Nothing is
          updated or removed.
        </Card>
      </section>

      <div className={styles.column}>
        <section className={styles.lane}>
          <h4 className={styles.laneTitle}>2. Clean</h4>
          <Card kind="comapeo" kicker="CoMapeo Desktop" title="Validate and edit observations">
            Review and correct observations after the raw export, before the
            edits are synced.
          </Card>
        </section>

        <section className={styles.lane}>
          <h4 className={styles.laneTitle}>3. After cleaning: sync the edits</h4>
          <Card kind="comapeo" kicker="CoMapeo Desktop" title="Sync with the archive server">
            The edited observations reach the CoMapeo archive server.
          </Card>
          <Arrow label="CoMapeo connector, on its schedule" />
          <Card kind="dataset" kicker="Guardian Connector" title="Main dataset">
            The current version of each observation, used for analysis.
            Observations deleted in CoMapeo are removed.
          </Card>
        </section>
      </div>
    </figure>
  );
}
