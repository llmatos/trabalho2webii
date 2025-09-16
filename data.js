import { Temporal } from '@js-temporal/polyfill';
const date = Temporal.Now.plainDateISO().toString();

console.log('data de hoje: ',date);