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
  const musclegroups = await dbAllAsync(db, sql, []);
  return musclegroups;
};



// This function retrieves the whole list of exercises
exports.listExercises = async () => {
  const sql = 'SELECT * FROM exercises';
  const exercises = await dbAllAsync(db, sql, []);
  return exercises;
};

exports.exerciseInfo = async (idex) => {
  const sql = 'SELECT * FROM exercises WHERE idex=?';
  const exerciseInfo = await dbGetAsync(db, sql, [idex]);

  if (!exerciseInfo)
    return { error: "Exercise not found" };

  return exerciseInfo;
};

exports.listExercisesMuscleGroup = async (idmusclegroup) => {
  const sql = 'SELECT * FROM exercises WHERE idmusclegroup=?';
  const listExercises = await dbAllAsync(db, sql, [idmusclegroup]);

  if (!listExercises || listExercises.length === 0)
    return { error: "No exercises found" };

  return listExercises;
};


