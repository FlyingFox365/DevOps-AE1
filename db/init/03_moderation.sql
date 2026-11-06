-- dishIT Admin

USE dishIT_db;


DROP TABLE IF EXISTS moderation_log, reports;


-- 1. Roles and account status on users
--    user      = normal account
--    moderator = can review reports, hide content, suspend users
--    admin     = everything a moderator can do + manage roles

ALTER TABLE users
  ADD COLUMN role   ENUM('user','moderator','admin')   NOT NULL DEFAULT 'user'   AFTER units,
  ADD COLUMN status ENUM('active','suspended','banned') NOT NULL DEFAULT 'active' AFTER role;


-- 2. Soft-hide flags: moderators hide content instead of deleting it,
--    so the action can be reversed and the owner can still see why.

ALTER TABLE recipes  ADD COLUMN is_hidden BOOLEAN NOT NULL DEFAULT FALSE AFTER is_public;
ALTER TABLE comments ADD COLUMN is_hidden BOOLEAN NOT NULL DEFAULT FALSE AFTER body;


-- 3. REPORTS: users flag a recipe or a comment
--    Exactly one of recipe_id / comment_id must be filled in.

CREATE TABLE reports (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reporter_id  INT UNSIGNED NOT NULL,
  recipe_id    INT UNSIGNED NULL,
  comment_id   INT UNSIGNED NULL,
  reason       ENUM('spam','offensive','inappropriate','copyright','other') NOT NULL,
  details      TEXT NULL,
  status       ENUM('open','resolved','dismissed') NOT NULL DEFAULT 'open',
  resolved_by  INT UNSIGNED NULL,
  resolved_at  TIMESTAMP NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reports_reporter FOREIGN KEY (reporter_id) REFERENCES users(id)    ON DELETE CASCADE,
  CONSTRAINT fk_reports_recipe   FOREIGN KEY (recipe_id)   REFERENCES recipes(id)  ON DELETE CASCADE,
  CONSTRAINT fk_reports_comment  FOREIGN KEY (comment_id)  REFERENCES comments(id) ON DELETE CASCADE,
  CONSTRAINT fk_reports_resolver FOREIGN KEY (resolved_by) REFERENCES users(id)    ON DELETE SET NULL,
  CONSTRAINT chk_report_target CHECK (
    (recipe_id IS NOT NULL AND comment_id IS NULL) OR
    (recipe_id IS NULL AND comment_id IS NOT NULL)
  ),
  INDEX idx_reports_status (status, created_at)
);

-- -----------------------------------------------------
-- 4. MODERATION LOG: audit trail of every moderator/admin action
--    Targets use SET NULL so the log survives deletion of the target.
-- -----------------------------------------------------
CREATE TABLE moderation_log (
  id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  moderator_id       INT UNSIGNED NULL,
  action             ENUM('hide_recipe','unhide_recipe','hide_comment','unhide_comment',
                          'suspend_user','ban_user','reinstate_user','change_role',
                          'delete_recipe','delete_comment') NOT NULL,
  target_user_id     INT UNSIGNED NULL,
  target_recipe_id   INT UNSIGNED NULL,
  target_comment_id  INT UNSIGNED NULL,
  note               VARCHAR(500) NULL,
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_log_moderator FOREIGN KEY (moderator_id)      REFERENCES users(id)    ON DELETE SET NULL,
  CONSTRAINT fk_log_user      FOREIGN KEY (target_user_id)    REFERENCES users(id)    ON DELETE SET NULL,
  CONSTRAINT fk_log_recipe    FOREIGN KEY (target_recipe_id)  REFERENCES recipes(id)  ON DELETE SET NULL,
  CONSTRAINT fk_log_comment   FOREIGN KEY (target_comment_id) REFERENCES comments(id) ON DELETE SET NULL,
  INDEX idx_log_moderator (moderator_id, created_at)
);

-- =====================================================
-- DUMMY DATA
-- =====================================================
UPDATE users SET role = 'admin'     WHERE username = 'randomuser123';
UPDATE users SET role = 'moderator' WHERE username = 'User2';

-- User1 reports a comment (still open) and a recipe (already resolved)
INSERT INTO reports (reporter_id, recipe_id, comment_id, reason, details) VALUES
  (1, NULL, 2, 'spam', 'Looks like a spam reply');

INSERT INTO reports (reporter_id, recipe_id, comment_id, reason, details, status, resolved_by, resolved_at) VALUES
  (1, 2, NULL, 'inappropriate', 'Description is off-topic', 'dismissed', 3, NOW());

INSERT INTO moderation_log (moderator_id, action, target_recipe_id, note) VALUES
  (3, 'hide_recipe',   2, 'Hidden while reviewing report'),
  (3, 'unhide_recipe', 2, 'Report dismissed, recipe restored');



-- Who has which role? (expected scenario: randomuser123 admin, User2 moderator, User1 user)
SELECT username, role, status FROM users;

-- Moderator queue: open reports, oldest first, with what was reported
SELECT rp.id, rp.reason, rp.created_at,
       reporter.username AS reported_by,
       r.title           AS recipe_title,
       LEFT(c.body, 40)  AS comment_text
FROM reports rp
JOIN users reporter ON reporter.id = rp.reporter_id
LEFT JOIN recipes  r ON r.id = rp.recipe_id
LEFT JOIN comments c ON c.id = rp.comment_id
WHERE rp.status = 'open'
ORDER BY rp.created_at;

-- Audit trail
SELECT l.created_at, m.username AS moderator, l.action, l.note
FROM moderation_log l
LEFT JOIN users m ON m.id = l.moderator_id
ORDER BY l.created_at DESC;
