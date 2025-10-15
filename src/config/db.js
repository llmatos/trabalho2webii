import { Temporal } from "@js-temporal/polyfill";
import Database from 'better-sqlite3';

const db = new Database('banco.db', {
    verbose: console.log,
    timeout: 10000
});

export default db;


