import * as migration_20261217_092022_stage2_catalog from './20261217_092022_stage2_catalog';
import * as migration_20261217_163005_stage4_promos from './20261217_163005_stage4_promos';
import * as migration_20261217_211356_vercel_blob from './20261217_211356_vercel_blob';

export const migrations = [
  {
    up: migration_20261217_092022_stage2_catalog.up,
    down: migration_20261217_092022_stage2_catalog.down,
    name: '20261217_092022_stage2_catalog',
  },
  {
    up: migration_20261217_163005_stage4_promos.up,
    down: migration_20261217_163005_stage4_promos.down,
    name: '20261217_163005_stage4_promos',
  },
  {
    up: migration_20261217_211356_vercel_blob.up,
    down: migration_20261217_211356_vercel_blob.down,
    name: '20261217_211356_vercel_blob'
  },
];
