const mongoose = require("mongoose");
require("dotenv").config()

const globalForMongoose = global;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  const cache = globalForMongoose._mongooseCache;

  if (cache.conn) {
    return cache.conn;
  }

  if (!process.env.DB) {
    throw new Error("Missing DB environment variable");
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(process.env.DB, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      })
      .then((mongooseInstance) => mongooseInstance)
      .catch((err) => {
        cache.promise = null;
        throw err;
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

module.exports = connectDB;