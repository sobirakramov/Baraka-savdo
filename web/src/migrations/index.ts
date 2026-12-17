import * as migration_20261217_092022_stage2_catalog from './20261217_092022_stage2_catalog';
import * as migration_20261217_163005_stage4_promos from './20261217_163005_stage4_promos';

export const migrations = [
  {
    up: migration_20261217_092022_stage2_catalog.up,
    down: migration_20261217_092022_stage2_catalog.down,
    name: '20261217_092022_stage2_catalog',
  },
  {
    up: migration_20261217_163005_stage4_promos.up,
    down: migration_20261217_163005_stage4_promos.down,
    name: '20261217_163005_stage4_promos'
  },
];
