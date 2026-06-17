I want you to build a complete simple browser game for my philosophy class using HTML, CSS, and vanilla JavaScript with Matter.js loaded from a CDN. Do not use React, TypeScript, npm, Vite, or any build tools. Keep it simple so I can open index.html in a browser.

Important: This game should be inspired by “bow golf” physics games, but DO NOT copy the name, art, characters, levels, sounds, or exact assets from Cat With Bow Golf. Make everything original and school-appropriate.

Project goal:
Create a simple 2D physics game called “The Examined Life: Five Questions.” The player launches a small character/object through each level toward a glowing target. Each level represents one major philosophical question from my class. When the player reaches the target, show a popup with a philosopher connection, a personal reflection, and a “Next Level” button.

Create these files:
- index.html
- style.css
- game.js

Use Matter.js CDN in index.html:
https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.20.0/matter.min.js

Game mechanics:
1. The player is a circular character named “Seeker.”
2. The player starts on the left side of the level.
3. The target is a glowing circle on the right side of the level.
4. The user clicks and drags from the player to aim.
5. While dragging, show an aiming line from the player in the opposite direction of the launch.
6. The farther the drag, the stronger the launch, but cap the maximum force.
7. When the mouse is released, apply force to the player.
8. Each launch counts as one shot.
9. Display the current level title and shot count at the top.
10. If the player falls off the map, reset the player to the start position but keep the shot count.
11. Add a Reset Level button.
12. Add a Start Game button on the home screen.
13. Add a final ending screen after level 5 with my thesis statement.

Visual style:
- Clean, simple, modern classroom-project style.
- Dark navy background.
- White text.
- Platforms should be light gray or muted colors.
- Player should be a simple circle with a small face or icon.
- Target should glow.
- Use simple rectangles for platforms and walls.
- Add a title screen with the game title and short instructions.
- Make it look polished enough for a college class project.

Controls:
- Mouse controls only.
- Click and drag from the player to aim.
- Release to launch.
- Add on-screen instructions:
  “Click and drag from the Seeker, then release to launch. Reach the glowing target in as few shots as possible.”

Physics:
- Use Matter.js engine, world, bodies, runner, render.
- Add gravity.
- Add collision detection between player and target.
- Player should bounce slightly but not too much.
- Platforms should be static.
- Target should be static and sensor-like.
- Keep physics stable and beginner friendly.

Levels:
Create 5 levels. Each level should have:
- A title
- A philosophical question
- A philosopher connection
- My personal answer/reflection
- Platforms and obstacles
- Player start position
- Target position

Level 1:
Title: “Question 1: What Is Truth?”
Question: “Do I follow what is popular, what is comfortable, or what is true?”
Philosophers: Socrates and Descartes
Reflection:
“Socrates taught that the unexamined life is not worth living. Descartes showed the importance of questioning what we think we know. In my own life, I believe truth requires both honest reasoning and faith. I do not want to just accept what is easiest. I want to seek truth even when it requires humility.”

Level 2:
Title: “Question 2: What Do I Owe Other People?”
Question: “Do I judge others quickly, or do I try to truly see them?”
Philosophers: Levinas and Marilynne Robinson
Reflection:
“Levinas teaches that the face of another person calls us to responsibility. This connects to my experience with a missionary companion I misunderstood at first. Once I actually got to know him, I realized that people are much deeper than the assumptions we make about them. My philosophy is that I should try to meet people face to face before judging them.”

Level 3:
Title: “Question 3: What Does Self-Control Mean?”
Question: “Am I ruled by my desires, or can I discipline myself?”
Philosophers: Gandhi
Reflection:
“Gandhi believed that self-mastery was essential to moral life. My fasting experience taught me how much daily life can be controlled by comfort, hunger, and routine. I learned that self-control is not just physical. It also includes controlling my thoughts, attitude, and reactions.”

Level 4:
Title: “Question 4: What Brings Happiness?”
Question: “Is happiness comfort, pleasure, purpose, or love?”
Philosophers: mindfulness readings and Christian ethics
Reflection:
“My meditation experience helped me realize how often my mind jumps from one thing to another without me noticing. I also believe happiness comes from turning outward through love, service, and faith. Comfort can feel good for a moment, but lasting happiness comes from becoming better and helping others.”

Level 5:
Title: “Question 5: What Is the Purpose of Life?”
Question: “What kind of person am I trying to become?”
Philosophers: Christianity, Bonhoeffer, and the philosophers from the semester
Reflection:
“My philosophy of life is that I am here to seek truth, love others, master myself, and grow closer to God. Life is not just about being comfortable or successful. It is about becoming the kind of person who can love, sacrifice, serve, and keep moving forward even when life is difficult.”

Final thesis screen:
Title: “My Philosophy”
Text:
“My philosophy of life is that we are here to seek truth, love others, discipline ourselves, and grow closer to God. The good life is not simply a life of comfort, popularity, or success. It is a life of becoming. Through reason, faith, service, and self-mastery, I believe we become better people and find lasting purpose.”

Gameplay details:
- Store levels in an array of objects in game.js.
- Each level object should include:
  title
  question
  philosophers
  reflection
  playerStart
  target
  platforms
- Create a function loadLevel(index).
- Clear the old world before loading a new level.
- Recreate boundaries, platforms, player, and target.
- Keep currentLevel and shots variables.
- Reset shots to 0 at the start of each level.
- Show popup when target is reached.
- Popup should include:
  level title
  question
  philosophers
  reflection
  shots used
  Next Level button
- On level 5 completion, show final thesis screen instead of next level.

Collision:
- Use Matter.Events.on(engine, "collisionStart", ...)
- Detect collision between player and target.
- Prevent multiple popups from showing at once.
- Target can be a circle body with isSensor: true.
- Give bodies labels like "player" and "target".

Rendering:
- Use Matter.Render with a canvas inside a div called game-container.
- Canvas size about 1000x600.
- Make it responsive enough to fit the screen, but do not overcomplicate it.
- If responsive is hard, keep fixed size and center it.

Aiming:
- Track mouse down, mouse move, mouse up.
- Only allow launching when the player is mostly stopped, so the player cannot launch repeatedly midair.
- On mousedown near the player, start aiming.
- On mousemove, update aim line.
- On mouseup, calculate force:
  forceX = (player.position.x - mouse.x) * forceMultiplier
  forceY = (player.position.y - mouse.y) * forceMultiplier
- Cap max force.
- Apply force with Matter.Body.applyForce.
- Increment shots.
- Draw aim line on top of the Matter canvas using a custom canvas overlay or Matter.Render afterRender event.
- Make the aiming line visible and easy to understand.

Buttons/UI:
- Start Game button
- Reset Level button
- Next Level button in popup
- Optional: Previous Level button or Level Select, but only if simple
- Make sure buttons actually work

Files:

index.html:
- Include title
- Link style.css
- Include Matter.js CDN
- Include game.js at the end
- Include:
  home screen
  HUD
  game-container
  popup modal
  final screen

style.css:
- Make it clean and polished
- Center the game
- Style modal
- Style buttons
- Use readable fonts
- Dark background
- Make HUD clear

game.js:
- Full working game logic
- Well-commented code
- No placeholder functions
- No broken references
- No console errors

Important quality requirements:
- The game must run by simply opening index.html.
- Do not require installation.
- Do not use external images.
- Do not use copyrighted assets.
- Use simple shapes/SVG/CSS only.
- Make the game playable from start to finish.
- Make sure level progression works.
- Make sure reset works.
- Make sure the popup does not appear multiple times.
- Make sure the final screen appears after the last level.
- Add comments so I can understand what each section does.

After writing the code, explain briefly:
1. How to run the game.
2. Which file controls the philosophy text.
3. How I can change level layouts.
4. How I can change the title or final thesis.