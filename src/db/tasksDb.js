import * as SQLite from "expo-sqlite";

let db;

export async function initDatabase() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("tasks.db");

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);
  }

  return db;
}

export async function getTasks() {
  const database = await initDatabase();

  return await database.getAllAsync(
    "SELECT * FROM tasks ORDER BY id DESC"
  );
}

export async function addTask(title) {
  const database = await initDatabase();

  return await database.runAsync(
    "INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)",
    title.trim(),
    new Date().toISOString()
  );
}

export async function updateTask(id, title) {
  const database = await initDatabase();

  return await database.runAsync(
    "UPDATE tasks SET title = ? WHERE id = ?",
    title.trim(),
    id
  );
}

export async function toggleTask(id, completed) {
  const database = await initDatabase();

  return await database.runAsync(
    "UPDATE tasks SET completed = ? WHERE id = ?",
    completed ? 1 : 0,
    id
  );
}

export async function deleteTask(id) {
  const database = await initDatabase();

  return await database.runAsync(
    "DELETE FROM tasks WHERE id = ?",
    id
  );
}