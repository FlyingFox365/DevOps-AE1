-- TEST DATA (for testing)
INSERT INTO users (username, email, password_hash, theme) VALUES
  ('User1', 'user1@example.com', 'pass123', 'light'),
  ('User2', 'user2@example.com', 'pass456', 'dark'),
  ('randomuser123', 'randomuser123@gmail.com', 'pass789', 'light');

INSERT INTO recipes (user_id, title, description, is_public) VALUES
  (2, 'Pasta',  'A tomato pasta.', TRUE),
  (1, 'Pizza',  'Homemade Pizza.',   TRUE),
  (1, 'Secret Sauce', 'Family recipe, keeping it private.', FALSE);

INSERT INTO recipe_steps (recipe_id, step_number, instruction) VALUES
  (1, 1, 'Cook the pasta'),
  (1, 2, 'Add the sauce'),
  (1, 3, 'Add seasoning'),
  (1, 4, 'Stir thoroughly'),
  (1, 5, 'Done!');

INSERT INTO recipe_ingredients (recipe_id, name, quantity, position) VALUES
  (1, 'Onions',   '4',     1),
  (1, 'Pasta',    '500g',  2),
  (1, 'Tomatoes', '3',     3),
  (1, 'Water',    '200ml', 4),
  (1, 'Salt',     NULL,    5);

INSERT INTO recipe_photos (recipe_id, photo_url, is_thumbnail) VALUES
  (1, '/uploads/pasta.jpg', TRUE),
  (2, '/uploads/pizza.jpg', TRUE);

INSERT INTO likes (user_id, recipe_id)      VALUES (1, 1), (3, 1), (2, 2);
INSERT INTO favourites (user_id, recipe_id) VALUES (1, 1), (3, 2);

INSERT INTO comments (recipe_id, user_id, parent_comment_id, body) VALUES
  (1, 1, NULL, 'Made this last night, great!'),
  (1, 2, 1,    'Glad you liked it!');
  
  
  -- Adding more! test
  
  USE dishIT_db;

-- ADD EXTRA TEST DATA (keeps everything already in the database) --


INSERT INTO users (id, username, email, password_hash, theme, units) VALUES
  (4, 'ChefMaria', 'maria@example.com', 'pass111', 'dark', 'metric'),
  (5, 'BakerBen', 'ben@example.com', 'pass222', 'light', 'imperial'),
  (6, 'VeganVicky', 'vicky@example.com', 'pass333', 'light', 'metric'),
  (7, 'SpicyShah', 'shah@example.com', 'pass444', 'dark', 'imperial');

INSERT INTO recipes (id, user_id, title, description, is_public) VALUES
  (4, 3, 'Roast Potatoes', 'Crispy on the outside, fluffy on the inside.', TRUE),
  (5, 5, 'Banana Bread', 'A moist loaf that uses up overripe bananas.', TRUE),
  (6, 5, 'Apple Pie', 'Classic apple pie with a flaky crust.', TRUE),
  (7, 7, 'Chicken Curry', 'A warming curry with plenty of spice.', TRUE),
  (8, 6, 'Vegetable Stir Fry', 'Quick weeknight dinner, fully vegan.', TRUE),
  (9, 4, 'Chocolate Brownies', 'Rich and fudgy brownies.', TRUE),
  (10, 4, 'Grandma''s Soup', 'Old family soup, keeping it private.', FALSE),
  (11, 6, 'Guacamole', 'Fresh guacamole in five minutes.', TRUE);

INSERT INTO recipe_steps (recipe_id, step_number, instruction) VALUES
  (2, 1, 'Make the dough and let it rest for one hour'),
  (2, 2, 'Roll out the dough'),
  (2, 3, 'Spread the tomato sauce and add cheese'),
  (2, 4, 'Bake at 220C for 12 minutes'),
  (4, 1, 'Peel and chop the potatoes'),
  (4, 2, 'Boil for 10 minutes, then drain and shake'),
  (4, 3, 'Toss in hot oil and season'),
  (4, 4, 'Roast at 200C for 45 minutes'),
  (5, 1, 'Mash the bananas'),
  (5, 2, 'Mix in the sugar, egg and melted butter'),
  (5, 3, 'Fold in the flour'),
  (5, 4, 'Bake at 175C for 55 minutes'),
  (6, 1, 'Make the pastry and chill it'),
  (6, 2, 'Slice and season the apples'),
  (6, 3, 'Fill the pie and cover with pastry'),
  (6, 4, 'Bake at 190C for 50 minutes'),
  (7, 1, 'Fry the onions until golden'),
  (7, 2, 'Add the spices and the chicken'),
  (7, 3, 'Pour in the tomatoes and simmer for 30 minutes'),
  (7, 4, 'Serve with rice'),
  (8, 1, 'Chop all the vegetables'),
  (8, 2, 'Heat oil in a wok'),
  (8, 3, 'Stir fry for 5 minutes and add soy sauce'),
  (9, 1, 'Melt the chocolate and butter'),
  (9, 2, 'Whisk in the eggs and sugar'),
  (9, 3, 'Fold in the flour'),
  (9, 4, 'Bake at 180C for 25 minutes'),
  (11, 1, 'Mash the avocados'),
  (11, 2, 'Stir in the lime juice, onion and tomato'),
  (11, 3, 'Season with salt and serve');

INSERT INTO recipe_ingredients (recipe_id, name, quantity, position) VALUES
  (2, 'Flour',    '500g',  1),
  (2, 'Yeast',    '7g',    2),
  (2, 'Tomato sauce', '200ml', 3),
  (2, 'Mozzarella', '250g', 4),
  (4, 'Potatoes', '1kg',   1),
  (4, 'Vegetable oil', '4 tbsp', 2),
  (4, 'Salt',     NULL,    3),
  (5, 'Bananas',  '3',     1),
  (5, 'Flour',    '250g',  2),
  (5, 'Sugar',    '150g',  3),
  (5, 'Butter',   '80g',   4),
  (5, 'Egg',      '1',     5),
  (6, 'Apples',   '6',     1),
  (6, 'Flour',    '300g',  2),
  (6, 'Butter',   '150g',  3),
  (6, 'Cinnamon', '2 tsp', 4),
  (7, 'Chicken breast', '600g', 1),
  (7, 'Onions',   '2',     2),
  (7, 'Curry powder', '3 tbsp', 3),
  (7, 'Chopped tomatoes', '400g', 4),
  (8, 'Broccoli', '1 head', 1),
  (8, 'Carrots',  '2',     2),
  (8, 'Peppers',  '2',     3),
  (8, 'Soy sauce', '3 tbsp', 4),
  (9, 'Dark chocolate', '200g', 1),
  (9, 'Butter',   '175g',  2),
  (9, 'Eggs',     '3',     3),
  (9, 'Sugar',    '250g',  4),
  (9, 'Flour',    '100g',  5),
  (11, 'Avocados', '3',    1),
  (11, 'Lime',    '1',     2),
  (11, 'Red onion', '1/2', 3),
  (11, 'Tomato',  '1',     4);

INSERT INTO recipe_photos (recipe_id, photo_url, is_thumbnail) VALUES
  (4, '/uploads/potatoes.jpg', TRUE),
  (5, '/uploads/banana_bread.jpg', TRUE),
  (6, '/uploads/apple_pie.jpg', TRUE),
  (7, '/uploads/chicken_curry.jpg', TRUE),
  (7, '/uploads/chicken_curry_2.jpg', FALSE),
  (8, '/uploads/stir_fry.jpg', TRUE),
  (9, '/uploads/brownies.jpg', TRUE),
  (11, '/uploads/guacamole.jpg', TRUE);

INSERT INTO likes (user_id, recipe_id) VALUES
  (4, 1), (5, 1),
  (3, 2), (6, 2),
  (1, 4), (2, 4),
  (7, 5), (4, 5), (1, 5), (6, 5),
  (3, 6), (2, 6),
  (1, 7), (5, 7),
  (4, 8), (3, 8),
  (2, 9), (6, 9), (5, 9), (7, 9),
  (1, 11), (4, 11);

INSERT INTO favourites (user_id, recipe_id) VALUES
  (4, 2), (5, 1),
  (1, 5), (1, 9),
  (2, 9), (2, 6),
  (6, 8), (6, 11),
  (7, 7), (3, 4);

INSERT INTO comments (id, recipe_id, user_id, parent_comment_id, body) VALUES
  (3, 2, 3, NULL, 'The crust came out perfect.'),
  (4, 2, 1, 3,    'Thanks! I let the dough rest overnight.'),
  (5, 4, 1, NULL, 'Crispy on the outside, fluffy inside.'),
  (6, 5, 7, NULL, 'I used overripe bananas and it was so good.'),
  (7, 5, 5, 6,    'Overripe is the secret!'),
  (8, 7, 4, NULL, 'A bit too spicy for me, I halved the curry powder.'),
  (9, 7, 7, 8,    'Good call, adjust it to taste.'),
  (10, 9, 2, NULL, 'Best brownies I have made.'),
  (11, 9, 6, NULL, 'Is there a vegan substitute for the eggs?'),
  (12, 9, 4, 11,   'Flax eggs work well.'),
  (13, 6, 3, NULL, 'Lovely pastry, will make again.'),
  (14, 11, 1, NULL, 'Added a bit of chilli, really nice.');