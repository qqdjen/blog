import { defineScreenshotTests } from './support';
import { AUTUMN_SEASON, SUMMER_SEASON } from '../seasons';

defineScreenshotTests('book', '/investing/', [AUTUMN_SEASON, SUMMER_SEASON]);
