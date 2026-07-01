import * as migration_20260613_211821_initial from './20260613_211821_initial';
import * as migration_20260613_220706_drop_enums from './20260613_220706_drop_enums';
import * as migration_20260613_222927_remove_category from './20260613_222927_remove_category';
import * as migration_20260613_223258_status_enum from './20260613_223258_status_enum';
import * as migration_20260613_224814_project_highlights from './20260613_224814_project_highlights';
import * as migration_20260614_143453_posts from './20260614_143453_posts';

export const migrations = [
  {
    up: migration_20260613_211821_initial.up,
    down: migration_20260613_211821_initial.down,
    name: '20260613_211821_initial',
  },
  {
    up: migration_20260613_220706_drop_enums.up,
    down: migration_20260613_220706_drop_enums.down,
    name: '20260613_220706_drop_enums',
  },
  {
    up: migration_20260613_222927_remove_category.up,
    down: migration_20260613_222927_remove_category.down,
    name: '20260613_222927_remove_category',
  },
  {
    up: migration_20260613_223258_status_enum.up,
    down: migration_20260613_223258_status_enum.down,
    name: '20260613_223258_status_enum',
  },
  {
    up: migration_20260613_224814_project_highlights.up,
    down: migration_20260613_224814_project_highlights.down,
    name: '20260613_224814_project_highlights',
  },
  {
    up: migration_20260614_143453_posts.up,
    down: migration_20260614_143453_posts.down,
    name: '20260614_143453_posts'
  },
];
