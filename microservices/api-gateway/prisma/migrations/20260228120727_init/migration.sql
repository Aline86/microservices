CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE "User" (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE "Category" (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE "MovieVector" (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  tags TEXT NOT NULL,
  embedding vector(384)
);

CREATE TABLE "History" (
  id SERIAL PRIMARY KEY,
  request_text TEXT NOT NULL,
  id_vecteur INT REFERENCES "MovieVector"(id),
  id_category INT REFERENCES "Category"(id),
  id_user INT NOT NULL REFERENCES "User"(id)
);