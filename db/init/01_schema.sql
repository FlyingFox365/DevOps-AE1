-- dishIT_db

CREATE DATABASE IF NOT EXISTS dishIT_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dishIT_db;

-- Drop in reverse dependency order so the script can be re-run
DROP TABLE IF EXISTS comments, favourites, likes, recipe_photos,
                     recipe_ingredients, recipe_steps, recipes, users;


-- USERS

CREATE TABLE users (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username         VARCHAR(50)  NOT NULL UNIQUE,
  email            VARCHAR(255) NOT NULL UNIQUE,
  password_hash    VARCHAR(255) NOT NULL,            -- store a bcrypt/argon2 hash, NEVER plain text
  profile_picture_data MEDIUMBLOB NULL,              -- the image itself (up to 16 MB)
  profile_picture_type VARCHAR(50) NULL,             -- e.g. image/jpeg
  theme            ENUM('light','dark') NOT NULL DEFAULT 'light',
  units            ENUM('metric','imperial') NOT NULL DEFAULT 'metric',
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


-- RECIPES  (owned by one user)

CREATE TABLE recipes (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id      INT UNSIGNED NOT NULL,
  title        VARCHAR(150) NOT NULL,
  description  TEXT NULL,
  is_public    BOOLEAN NOT NULL DEFAULT TRUE,        -- privacy setting: TRUE = public, FALSE = private
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipes_user (user_id),
  INDEX idx_recipes_public (is_public, created_at)
);


-- RECIPE STEPS  (free text written by the user)

CREATE TABLE recipe_steps (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipe_id    INT UNSIGNED NOT NULL,
  step_number  SMALLINT UNSIGNED NOT NULL,
  instruction  TEXT NOT NULL,
  CONSTRAINT fk_steps_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  UNIQUE KEY uq_recipe_step (recipe_id, step_number)
);


-- RECIPE INGREDIENTS  (free text)

CREATE TABLE recipe_ingredients (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipe_id  INT UNSIGNED NOT NULL,
  name       VARCHAR(100) NOT NULL,                  -- e.g. 'Tomatoes'
  quantity   VARCHAR(50)  NULL,                      -- e.g. '500g', '3', '200ml'
  position   SMALLINT UNSIGNED NOT NULL DEFAULT 0,   -- display order
  CONSTRAINT fk_ingredients_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_ingredients_recipe (recipe_id)
);


-- RECIPE PHOTOS  (first photo / is_thumbnail used for browsing)

CREATE TABLE recipe_photos (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipe_id     INT UNSIGNED NOT NULL,
  photo_data    MEDIUMBLOB NOT NULL,                 -- the image itself (up to 16 MB)
  photo_type    VARCHAR(50) NOT NULL DEFAULT 'image/jpeg',
  is_thumbnail  BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_photos_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_photos_recipe (recipe_id)
);


-- FAVORITE  (many-to-many: users <-> recipes)
-- Composite PK stopping a user liking the same recipe twice

CREATE TABLE likes (
  user_id     INT UNSIGNED NOT NULL,
  recipe_id   INT UNSIGNED NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, recipe_id),
  CONSTRAINT fk_likes_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  CONSTRAINT fk_likes_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_likes_recipe (recipe_id)
);


-- FAVOURITES  (the user's saved list)

CREATE TABLE favourites (
  user_id     INT UNSIGNED NOT NULL,
  recipe_id   INT UNSIGNED NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, recipe_id),
  CONSTRAINT fk_favs_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  CONSTRAINT fk_favs_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_favs_recipe (recipe_id)
);


-- COMMENTS  (users comment on recipes AND reply to each other)
-- parent_comment_id NULL = top-level comment, otherwise a reply

CREATE TABLE comments (
  id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipe_id          INT UNSIGNED NOT NULL,
  user_id            INT UNSIGNED NOT NULL,
  parent_comment_id  INT UNSIGNED NULL,
  body               TEXT NOT NULL,
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_comments_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id)  ON DELETE CASCADE,
  CONSTRAINT fk_comments_user   FOREIGN KEY (user_id)   REFERENCES users(id)    ON DELETE CASCADE,
  CONSTRAINT fk_comments_parent FOREIGN KEY (parent_comment_id) REFERENCES comments(id) ON DELETE CASCADE,
  INDEX idx_comments_recipe (recipe_id, created_at)
);




