#!/usr/bin/env node

/**
 * Script to initialize MongoDB collections and indexes
 * Run this once after deploying to create the database structure
 */

const mongoose = require("mongoose");

// Import models
const Author = require("../models/author");
const Book = require("../models/book");
const Genre = require("../models/genre");
const BookInstance = require("../models/bookinstance");

const mongoDB = process.env.MONGO_URL || "mongodb://localhost:27017/locallibrary";

async function initializeCollections() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoDB);
    console.log("✓ Connected to MongoDB");

    // Create collections if they don't exist
    console.log("\nInitializing collections...");

    // Author collection
    try {
      await Author.collection.createIndex({ first_name: 1, family_name: 1 });
      console.log("✓ Author collection ready");
    } catch (err) {
      if (err.code !== 48) throw err; // 48 = index already exists
      console.log("✓ Author collection already exists");
    }

    // Genre collection
    try {
      await Genre.collection.createIndex({ name: 1 });
      console.log("✓ Genre collection ready");
    } catch (err) {
      if (err.code !== 48) throw err;
      console.log("✓ Genre collection already exists");
    }

    // Book collection
    try {
      await Book.collection.createIndex({ title: 1 });
      await Book.collection.createIndex({ author: 1 });
      console.log("✓ Book collection ready");
    } catch (err) {
      if (err.code !== 48) throw err;
      console.log("✓ Book collection already exists");
    }

    // BookInstance collection
    try {
      await BookInstance.collection.createIndex({ book: 1 });
      await BookInstance.collection.createIndex({ imprint: 1 });
      console.log("✓ BookInstance collection ready");
    } catch (err) {
      if (err.code !== 48) throw err;
      console.log("✓ BookInstance collection already exists");
    }

    console.log("\n✓ All collections initialized successfully!");
    process.exit(0);
  } catch (err) {
    console.error("✗ Error initializing collections:", err);
    process.exit(1);
  }
}

initializeCollections();

