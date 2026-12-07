// Aggregates all 30 newly authored JLPT N5 lessons (n5-u3 through n5-u32).
import { N5_C1_UNITS, N5_C1_LESSONS } from './n5_c1.js';
import { N5_C2_UNITS, N5_C2_LESSONS } from './n5_c2.js';
import { N5_C3_UNITS, N5_C3_LESSONS } from './n5_c3.js';
import { N5_C4_UNITS, N5_C4_LESSONS } from './n5_c4.js';
import { N5_C5_UNITS, N5_C5_LESSONS } from './n5_c5.js';
import { N5_C6_UNITS, N5_C6_LESSONS } from './n5_c6.js';

export const N5_UNITS = [
  ...N5_C1_UNITS,
  ...N5_C2_UNITS,
  ...N5_C3_UNITS,
  ...N5_C4_UNITS,
  ...N5_C5_UNITS,
  ...N5_C6_UNITS,
];

export const N5_LESSONS = {
  ...N5_C1_LESSONS,
  ...N5_C2_LESSONS,
  ...N5_C3_LESSONS,
  ...N5_C4_LESSONS,
  ...N5_C5_LESSONS,
  ...N5_C6_LESSONS,
};
