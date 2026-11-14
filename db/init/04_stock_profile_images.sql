USE dishIT_db;

-- Profile pictures
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/men/32.jpg'   WHERE username = 'User1';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/women/44.jpg' WHERE username = 'User2';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/men/75.jpg'   WHERE username = 'randomuser123';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/women/68.jpg' WHERE username = 'ChefMaria';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/men/12.jpg'   WHERE username = 'BakerBen';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/women/26.jpg' WHERE username = 'VeganVicky';
UPDATE users SET profile_picture = 'https://randomuser.me/api/portraits/men/54.jpg'   WHERE username = 'SpicyShah';

-- Recipe photos
CREATE TEMPORARY TABLE stock_photos (title VARCHAR(150), url VARCHAR(500));

INSERT INTO stock_photos (title, url) VALUES
  ('Pasta',              'https://loremflickr.com/600/400/pasta?lock=1'),
  ('Pizza',              'https://loremflickr.com/600/400/pizza?lock=2'),
  ('Secret Sauce',       'https://loremflickr.com/600/400/sauce?lock=3'),
  ('Roast Potatoes',     'https://loremflickr.com/600/400/potatoes?lock=4'),
  ('Banana Bread',       'https://loremflickr.com/600/400/banana?lock=5'),
  ('Apple Pie',          'https://loremflickr.com/600/400/pie?lock=6'),
  ('Chicken Curry',      'https://loremflickr.com/600/400/curry?lock=7'),
  ('Vegetable Stir Fry', 'https://loremflickr.com/600/400/vegetables?lock=8'),
  ('Chocolate Brownies', 'https://loremflickr.com/600/400/brownie?lock=9'),
  ('Grandma''s Soup',    'https://loremflickr.com/600/400/soup?lock=10'),
  ('Guacamole',          'https://loremflickr.com/600/400/guacamole?lock=11');

UPDATE recipe_photos p
JOIN recipes r      ON r.id = p.recipe_id
JOIN stock_photos s ON s.title = r.title
SET p.photo_url = s.url
WHERE p.id > 0 AND p.is_thumbnail = TRUE;

INSERT INTO recipe_photos (recipe_id, photo_url, is_thumbnail)
SELECT r.id, s.url, TRUE
FROM recipes r
JOIN stock_photos s ON s.title = r.title
WHERE NOT EXISTS (
  SELECT 1 FROM recipe_photos p WHERE p.recipe_id = r.id AND p.is_thumbnail = TRUE
);

DROP TEMPORARY TABLE stock_photos;
