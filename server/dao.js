'use strict';

/* Data Access Object (DAO) module for accessing airplanes data */

const db = require('./db');

/**
 * Wrapper around db.all
 */
const dbAllAsync = (db, sql, params = []) => new Promise((resolve, reject) => {
  db.all(sql, params, (err, rows) => {
    if (err) reject(err);
    else resolve(rows);
  });
});

/**
 * Wrapper around db.run
 */
const dbRunAsync = (db, sql, params = []) => new Promise((resolve, reject) => {
  db.run(sql, params, err => {
    if (err) reject(err);
    else resolve();
  });
});

/**
 * Wrapper around db.get
 */
const dbGetAsync = (db, sql, params = []) => new Promise((resolve, reject) => {
  db.get(sql, params, (err, row) => {
    if (err) reject(err);
    else resolve(row);
  });
});

// This function retrieves the whole list of musclegroups
exports.listMuscleGroups = async () => {
  const sql = 'SELECT * FROM musclegroups';
  console.log("entra?");
  const musclegroups = await dbAllAsync(db, sql, []);
  return musclegroups;
};


