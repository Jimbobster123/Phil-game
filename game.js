// The level array controls the philosophy text and the physical layout.
const levels = [
  {
    title: "Question 1: What Is Truth?",
    question: "Do I follow what is popular, what is comfortable, or what is true?",
    philosophers: "Socrates and Descartes",
    reflection:
      "Socrates taught that the unexamined life is not worth living. Descartes showed the importance of questioning what we think we know. In my own life, I believe truth requires both honest reasoning and faith. I do not want to just accept what is easiest. I want to seek truth even when it requires humility.",
    playerStart: { x: 95, y: 500 },
    target: { x: 900, y: 455 },
    platforms: [
      { x: 180, y: 555, w: 320, h: 34 },
      { x: 520, y: 470, w: 180, h: 26 },
      { x: 820, y: 515, w: 260, h: 34 },
      { x: 410, y: 580, w: 64, h: 120 }
    ]
  },
  {
    title: "Question 2: What Do I Owe Other People?",
    question: "Do I judge others quickly, or do I try to truly see them?",
    philosophers: "Levinas and Marilynne Robinson",
    reflection:
      "Levinas teaches that the face of another person calls us to responsibility. This connects to my experience with a missionary companion I misunderstood at first. Once I actually got to know him, I realized that people are much deeper than the assumptions we make about them. My philosophy is that I should try to meet people face to face before judging them.",
    playerStart: { x: 90, y: 475 },
    target: { x: 910, y: 220 },
    platforms: [
      { x: 160, y: 530, w: 260, h: 34 },
      { x: 400, y: 430, w: 150, h: 26 },
      { x: 620, y: 345, w: 170, h: 26 },
      { x: 850, y: 280, w: 230, h: 34 },
      { x: 505, y: 560, w: 54, h: 170 }
    ]
  },
  {
    title: "Question 3: What Does Self-Control Mean?",
    question: "Am I ruled by my desires, or can I discipline myself?",
    philosophers: "Gandhi",
    reflection:
      "Gandhi believed that self-mastery was essential to moral life. My fasting experience taught me how much daily life can be controlled by comfort, hunger, and routine. I learned that self-control is not just physical. It also includes controlling my thoughts, attitude, and reactions.",
    playerStart: { x: 110, y: 500 },
    target: { x: 900, y: 490 },
    platforms: [
      { x: 170, y: 555, w: 270, h: 34 },
      { x: 455, y: 525, w: 120, h: 24 },
      { x: 655, y: 500, w: 120, h: 24 },
      { x: 870, y: 545, w: 260, h: 34 },
      { x: 340, y: 385, w: 44, h: 160 },
      { x: 590, y: 355, w: 44, h: 165 }
    ]
  },
  {
    title: "Question 4: What Brings Happiness?",
    question: "Is happiness comfort, pleasure, purpose, or love?",
    philosophers: "mindfulness readings and Christian ethics",
    reflection:
      "My meditation experience helped me realize how often my mind jumps from one thing to another without me noticing. I also believe happiness comes from turning outward through love, service, and faith. Comfort can feel good for a moment, but lasting happiness comes from becoming better and helping others.",
    playerStart: { x: 100, y: 445 },
    target: { x: 885, y: 190 },
    platforms: [
      { x: 145, y: 505, w: 250, h: 34 },
      { x: 355, y: 410, w: 150, h: 26 },
      { x: 575, y: 330, w: 150, h: 26 },
      { x: 835, y: 250, w: 260, h: 34 },
      { x: 720, y: 535, w: 190, h: 28 },
      { x: 480, y: 510, w: 46, h: 160 }
    ]
  },
  {
    title: "Question 5: What Is the Purpose of Life?",
    question: "What kind of person am I trying to become?",
    philosophers: "Christianity, Bonhoeffer, and the philosophers from the semester",
    reflection:
      "My philosophy of life is that I am here to seek truth, love others, master myself, and grow closer to God. Life is not just about being comfortable or successful. It is about becoming the kind of person who can love, sacrifice, serve, and keep moving forward even when life is difficult.",
    playerStart: { x: 95, y: 505 },
    target: { x: 905, y: 145 },
    platforms: [
      { x: 165, y: 560, w: 280, h: 34 },
      { x: 365, y: 470, w: 128, h: 26 },
      { x: 535, y: 390, w: 128, h: 26 },
      { x: 705, y: 300, w: 128, h: 26 },
      { x: 880, y: 205, w: 230, h: 34 },
      { x: 455, y: 575, w: 54, h: 150 },
      { x: 745, y: 475, w: 54, h: 160 }
    ]
  },
  {
    title: "Question 6: Can Suffering Have Meaning?",
    question: "Can pain teach us something that happiness alone never could?",
    philosophers: "C.S. Lewis (Shadowlands), Nietzsche, and Christianity",
    reflection:
      "Throughout my life, I have struggled with the question of suffering and why a loving God would allow it. I have come to believe that pain is not meaningless but can shape who we become. As I reflected on Shadowlands, I realized that joy and sorrow are connected, and that the pain we experience is often evidence that we first loved something deeply. My philosophy is that suffering, while difficult, can refine our character and deepen our appreciation for life's greatest blessings.",
    playerStart: { x: 90, y: 585 },
    target: { x: 1110, y: 565 },
    platforms: [
      { x: 165, y: 645, w: 300, h: 34 },
      { x: 540, y: 645, w: 260, h: 34 },
      { x: 1045, y: 645, w: 270, h: 34 },
      { x: 330, y: 535, w: 42, h: 220 },
      { x: 520, y: 455, w: 250, h: 26 },
      { x: 680, y: 570, w: 42, h: 175 },
      { x: 835, y: 395, w: 245, h: 26 },
      { x: 960, y: 555, w: 42, h: 210 },
      { x: 1125, y: 420, w: 150, h: 26 }
    ]
  },
  {
    title: "Question 7: Should I Believe Only What I Can Prove?",
    question: "Is it rational to believe in something before having complete evidence?",
    philosophers: "William James and Blaise Pascal",
    reflection:
      "William James argued that some of life's most important decisions require us to choose before certainty is possible. My own faith has taught me that waiting for perfect proof can prevent us from experiencing truths that can only be discovered through action. While reason is essential, I believe some beliefs must be lived before they can truly be understood.",
    playerStart: { x: 95, y: 565 },
    target: { x: 1090, y: 170 },
    platforms: [
      { x: 165, y: 625, w: 290, h: 34 },
      { x: 410, y: 525, w: 170, h: 26 },
      { x: 220, y: 405, w: 185, h: 26 },
      { x: 570, y: 405, w: 185, h: 26 },
      { x: 770, y: 285, w: 175, h: 26 },
      { x: 1065, y: 235, w: 250, h: 34 },
      { x: 500, y: 620, w: 46, h: 180 },
      { x: 690, y: 515, w: 46, h: 185 },
      { x: 910, y: 455, w: 46, h: 210 },
      { x: 1015, y: 90, w: 260, h: 24 }
    ]
  },
  {
    title: "Question 8: Is Choosing Nothing Still a Choice?",
    question: "If I refuse to decide, have I really avoided making a decision?",
    philosophers: "William James and Jean-Paul Sartre",
    reflection:
      "One of the biggest lessons I learned from philosophy is that avoiding a decision does not free us from responsibility. Every day we either choose to act or choose not to act, and both shape our future. My philosophy is that growth requires courage, and sometimes the greatest mistake is allowing fear of being wrong to keep us from choosing at all.",
    playerStart: { x: 95, y: 600 },
    target: { x: 1100, y: 525 },
    platforms: [
      { x: 165, y: 655, w: 300, h: 34 },
      { x: 500, y: 655, w: 150, h: 34 },
      { x: 850, y: 655, w: 150, h: 34 },
      { x: 1090, y: 590, w: 230, h: 34 },
      { x: 355, y: 535, w: 42, h: 210 },
      { x: 570, y: 465, w: 42, h: 210 },
      { x: 790, y: 535, w: 42, h: 210 },
      { x: 990, y: 430, w: 42, h: 230 },
      { x: 465, y: 365, w: 185, h: 26 },
      { x: 710, y: 285, w: 175, h: 26 },
      { x: 940, y: 205, w: 175, h: 26 }
    ]
  },
  {
    title: "Question 9: Should Justice or Mercy Guide My Actions?",
    question: "When someone does wrong, is it more important to punish them or to understand them?",
    philosophers: "Justice and mercy traditions, Levinas, and Christian ethics",
    reflection:
      "In class I spent time thinking about the tension between justice and mercy. Justice holds people accountable, but mercy recognizes that every person has a story we may never fully understand. I believe a good society needs both. My philosophy is that accountability should exist alongside compassion, because people are capable of change and deserve opportunities to become better.",
    playerStart: { x: 90, y: 535 },
    target: { x: 1095, y: 335 },
    platforms: [
      { x: 155, y: 595, w: 280, h: 34 },
      { x: 420, y: 500, w: 145, h: 26 },
      { x: 650, y: 595, w: 145, h: 26 },
      { x: 860, y: 475, w: 145, h: 26 },
      { x: 1095, y: 395, w: 235, h: 34 },
      { x: 320, y: 355, w: 44, h: 225 },
      { x: 540, y: 245, w: 44, h: 235 },
      { x: 760, y: 350, w: 44, h: 235 },
      { x: 980, y: 230, w: 44, h: 235 },
      { x: 580, y: 130, w: 250, h: 24 },
      { x: 835, y: 165, w: 180, h: 24 }
    ]
  },
  {
    title: "Question 10: What Makes a Life Worth Living?",
    question: "At the end of my life, what will matter most?",
    philosophers: "Socrates, Levinas, William James, and Christianity",
    reflection:
      "The philosophers we studied offered different answers to the meaning of life, but they all challenged me to think beyond comfort and success. I believe a meaningful life is measured not by wealth or popularity but by truth, love, service, and faithfulness. If I spend my life becoming a better person and helping others do the same, then I believe my life will have been well lived.",
    playerStart: { x: 95, y: 585 },
    target: { x: 1110, y: 150 },
    platforms: [
      { x: 160, y: 640, w: 290, h: 34 },
      { x: 390, y: 545, w: 135, h: 26 },
      { x: 180, y: 420, w: 160, h: 26 },
      { x: 505, y: 330, w: 150, h: 26 },
      { x: 745, y: 430, w: 150, h: 26 },
      { x: 960, y: 315, w: 150, h: 26 },
      { x: 1110, y: 210, w: 220, h: 34 },
      { x: 330, y: 265, w: 44, h: 210 },
      { x: 600, y: 520, w: 44, h: 230 },
      { x: 830, y: 210, w: 44, h: 220 },
      { x: 1040, y: 545, w: 44, h: 220 },
      { x: 665, y: 150, w: 220, h: 24 }
    ]
  }
];

const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 600;
const WORLD_WIDTH = 1200;
const WORLD_HEIGHT = 700;
const PLAYER_RADIUS = 21;
const TARGET_RADIUS = 28;
const FORCE_MULTIPLIER = 0.002;
const MAX_FORCE = 0.095;
const POWER_LEVEL_INDEX = 5;
const POWER_MULTIPLIER = 3;

const Engine = Matter.Engine;
const Render = Matter.Render;
const Runner = Matter.Runner;
const Bodies = Matter.Bodies;
const Body = Matter.Body;
const Composite = Matter.Composite;
const Events = Matter.Events;

const homeScreen = document.getElementById("home-screen");
const levelSelectScreen = document.getElementById("level-select-screen");
const gameScreen = document.getElementById("game-screen");
const finalScreen = document.getElementById("final-screen");
const gameContainer = document.getElementById("game-container");
const levelGrid = document.getElementById("level-grid");
const levelTitle = document.getElementById("level-title");
const levelQuestion = document.getElementById("level-question");
const powerNote = document.getElementById("power-note");
const shotCount = document.getElementById("shot-count");
const powerBadge = document.getElementById("power-badge");
const modal = document.getElementById("level-modal");
const modalTitle = document.getElementById("modal-title");
const modalQuestion = document.getElementById("modal-question");
const modalPhilosophers = document.getElementById("modal-philosophers");
const modalReflection = document.getElementById("modal-reflection");
const modalShots = document.getElementById("modal-shots");
const nextLevelButton = document.getElementById("next-level-button");

let engine;
let runner;
let render;
let player;
let target;
let currentLevel = 0;
let shots = 0;
let isAiming = false;
let aimStart = null;
let aimMouse = null;
let popupOpen = false;
let gameStarted = false;
let camera = { x: 0, y: 0 };

function initMatter() {
  engine = Engine.create();
  engine.gravity.y = 1;

  render = Render.create({
    element: gameContainer,
    engine,
    options: {
      width: VIEW_WIDTH,
      height: VIEW_HEIGHT,
      wireframes: false,
      background: "#0d2236",
      pixelRatio: window.devicePixelRatio || 1,
      hasBounds: true
    }
  });

  runner = Runner.create();
  Render.run(render);
  Runner.run(runner, engine);

  Events.on(render, "afterRender", drawGameOverlay);
  Events.on(engine, "collisionStart", handleCollision);
  Events.on(engine, "afterUpdate", updateCamera);

  const canvas = render.canvas;
  canvas.addEventListener("mousedown", handleMouseDown);
  canvas.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("mouseup", handleMouseUp);
}

function loadLevel(index) {
  currentLevel = index;
  shots = 0;
  popupOpen = false;
  isAiming = false;
  aimStart = null;
  aimMouse = null;
  camera = getCameraForPoint(levels[index].playerStart);

  Composite.clear(engine.world, false);

  const level = levels[currentLevel];
  levelTitle.textContent = level.title;
  levelQuestion.textContent = level.question;
  powerBadge.classList.toggle("hidden", !hasPowerBoost());
  powerNote.classList.toggle("hidden", !hasPowerBoost());
  updateShots();

  const walls = [
    Bodies.rectangle(WORLD_WIDTH / 2, -30, WORLD_WIDTH, 60, wallOptions()),
    Bodies.rectangle(-30, WORLD_HEIGHT / 2, 60, WORLD_HEIGHT, wallOptions()),
    Bodies.rectangle(WORLD_WIDTH + 30, WORLD_HEIGHT / 2, 60, WORLD_HEIGHT, wallOptions())
  ];

  const platforms = level.platforms.map((platform, index) =>
    Bodies.rectangle(platform.x, platform.y, platform.w, platform.h, {
      isStatic: true,
      label: "platform",
      render: {
        fillStyle: index % 2 === 0 ? "#cfd8df" : "#9fb1bd",
        strokeStyle: "#eef6fb",
        lineWidth: 1
      }
    })
  );

  player = Bodies.circle(level.playerStart.x, level.playerStart.y, PLAYER_RADIUS, {
    label: "player",
    restitution: 0.35,
    friction: 0.05,
    frictionAir: 0.015,
    density: 0.002,
    render: {
      fillStyle: "#7ee7d2",
      strokeStyle: "#e9fff9",
      lineWidth: 2
    }
  });

  target = Bodies.circle(level.target.x, level.target.y, TARGET_RADIUS, {
    label: "target",
    isStatic: true,
    isSensor: true,
    render: {
      fillStyle: "rgba(242, 201, 76, 0.45)",
      strokeStyle: "#f9e79b",
      lineWidth: 3
    }
  });

  Composite.add(engine.world, [...walls, ...platforms, player, target]);
  updateCamera();
}

function wallOptions() {
  return {
    isStatic: true,
    label: "wall",
    render: {
      fillStyle: "transparent"
    }
  };
}

function updateShots() {
  shotCount.textContent = String(shots);
}

function resetPlayerToStart() {
  const start = levels[currentLevel].playerStart;
  Body.setPosition(player, { x: start.x, y: start.y });
  Body.setVelocity(player, { x: 0, y: 0 });
  Body.setAngularVelocity(player, 0);
  Body.setAngle(player, 0);
}

function resetCurrentLevel() {
  loadLevel(currentLevel);
}

function handleMouseDown(event) {
  if (!gameStarted || popupOpen || !player || !canStartLaunch()) return;

  const mouse = getCanvasPoint(event);
  const distance = Matter.Vector.magnitude(Matter.Vector.sub(mouse, player.position));

  if (distance <= PLAYER_RADIUS + 28) {
    isAiming = true;
    aimStart = { x: player.position.x, y: player.position.y };
    aimMouse = mouse;
  }
}

function handleMouseMove(event) {
  if (!isAiming) return;
  aimMouse = getCanvasPoint(event);
}

function handleMouseUp() {
  if (!isAiming || !aimMouse || !player) return;

  const power = getLaunchPower();
  const rawForce = {
    x: (player.position.x - aimMouse.x) * FORCE_MULTIPLIER * power,
    y: (player.position.y - aimMouse.y) * FORCE_MULTIPLIER * power
  };
  const cappedForce = capVector(rawForce, MAX_FORCE * power);

  if (Matter.Vector.magnitude(cappedForce) > 0.002) {
    Body.applyForce(player, player.position, cappedForce);
    shots += 1;
    updateShots();
  }

  isAiming = false;
  aimStart = null;
  aimMouse = null;
}

function getCanvasPoint(event) {
  const rect = render.canvas.getBoundingClientRect();
  return {
    x: camera.x + ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH,
    y: camera.y + ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT
  };
}

function capVector(vector, maxLength) {
  const length = Matter.Vector.magnitude(vector);
  if (length <= maxLength) return vector;
  return Matter.Vector.mult(Matter.Vector.normalise(vector), maxLength);
}

function canStartLaunch() {
  return isPlayerReady() || isPlayerFalling();
}

function isPlayerReady() {
  return player.speed < 1.05 && player.angularSpeed < 0.08;
}

function isPlayerFalling() {
  return player.velocity.y > 0.8;
}

function hasPowerBoost() {
  return currentLevel >= POWER_LEVEL_INDEX;
}

function getLaunchPower() {
  return hasPowerBoost() ? POWER_MULTIPLIER : 1;
}

function usesFollowCamera() {
  return currentLevel >= POWER_LEVEL_INDEX;
}

function getCameraForPoint(point) {
  if (!usesFollowCamera()) {
    return { x: 0, y: 0 };
  }

  return {
    x: clamp(point.x - VIEW_WIDTH / 2, 0, WORLD_WIDTH - VIEW_WIDTH),
    y: clamp(point.y - VIEW_HEIGHT / 2, 0, WORLD_HEIGHT - VIEW_HEIGHT)
  };
}

function updateCamera() {
  if (!render) return;

  if (player && usesFollowCamera()) {
    camera = getCameraForPoint(player.position);
  } else {
    camera = { x: 0, y: 0 };
  }

  render.bounds.min.x = camera.x;
  render.bounds.min.y = camera.y;
  render.bounds.max.x = camera.x + VIEW_WIDTH;
  render.bounds.max.y = camera.y + VIEW_HEIGHT;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function handleCollision(event) {
  if (popupOpen) return;

  for (const pair of event.pairs) {
    const labels = [pair.bodyA.label, pair.bodyB.label];
    if (labels.includes("player") && labels.includes("target")) {
      showLevelPopup();
      break;
    }
  }
}

function showLevelPopup() {
  popupOpen = true;
  const level = levels[currentLevel];

  Body.setVelocity(player, { x: 0, y: 0 });
  Body.setAngularVelocity(player, 0);

  modalTitle.textContent = level.title;
  modalQuestion.textContent = level.question;
  modalPhilosophers.textContent = level.philosophers;
  modalReflection.textContent = level.reflection;
  modalShots.textContent = String(shots);
  nextLevelButton.textContent = currentLevel === levels.length - 1 ? "See Final Thesis" : "Next Level";
  modal.classList.remove("hidden");
}

function hideLevelPopup() {
  modal.classList.add("hidden");
}

function advanceLevel() {
  hideLevelPopup();

  if (currentLevel === levels.length - 1) {
    showFinalScreen();
    return;
  }

  loadLevel(currentLevel + 1);
}

function showFinalScreen() {
  homeScreen.classList.add("hidden");
  levelSelectScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");
  popupOpen = false;
  gameStarted = false;
  Composite.clear(engine.world, false);
}

function startGame() {
  startLevel(0);
}

function startLevel(index) {
  homeScreen.classList.add("hidden");
  levelSelectScreen.classList.add("hidden");
  finalScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  gameStarted = true;

  if (!engine) {
    initMatter();
  }

  loadLevel(index);
}

function showLevelSelect() {
  homeScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  finalScreen.classList.add("hidden");
  levelSelectScreen.classList.remove("hidden");
  gameStarted = false;
}

function showHomeScreen() {
  levelSelectScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  finalScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  gameStarted = false;
  if (engine) {
    Composite.clear(engine.world, false);
  }
}

function buildLevelSelect() {
  levels.forEach((level, index) => {
    const button = document.createElement("button");
    button.className = `level-card${index >= POWER_LEVEL_INDEX ? " power-level" : ""}`;
    button.innerHTML = `
      <span>Level ${index + 1}${index === POWER_LEVEL_INDEX ? " - Power Up" : ""}</span>
      <strong>${level.title.replace(/^Question \d+: /, "")}</strong>
      <em>${level.question}</em>
    `;
    button.addEventListener("click", () => startLevel(index));
    levelGrid.appendChild(button);
  });
}

function drawGameOverlay() {
  updateCamera();

  const ctx = render.context;
  ctx.save();
  ctx.translate(-camera.x, -camera.y);

  if (target) {
    drawTargetGlow(ctx);
  }

  if (player) {
    drawSeekerFace(ctx);
  }

  if (isAiming && aimMouse && player) {
    drawAimLine(ctx);
  }

  ctx.restore();
}

function drawTargetGlow(ctx) {
  const pulse = 1 + Math.sin(Date.now() / 180) * 0.08;
  const glowRadius = (TARGET_RADIUS + 28) * pulse;

  ctx.save();
  ctx.beginPath();
  ctx.arc(target.position.x, target.position.y, glowRadius, 0, Math.PI * 2);
  const glow = ctx.createRadialGradient(
    target.position.x,
    target.position.y,
    TARGET_RADIUS * 0.3,
    target.position.x,
    target.position.y,
    glowRadius
  );
  glow.addColorStop(0, "rgba(255, 239, 128, 0.95)");
  glow.addColorStop(0.45, "rgba(242, 201, 76, 0.7)");
  glow.addColorStop(1, "rgba(242, 201, 76, 0)");
  ctx.fillStyle = glow;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(target.position.x, target.position.y, TARGET_RADIUS + 7, 0, Math.PI * 2);
  ctx.fillStyle = "#f2c94c";
  ctx.strokeStyle = "#fff8c7";
  ctx.lineWidth = 5;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(target.position.x, target.position.y, TARGET_RADIUS * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#fff3a3";
  ctx.strokeStyle = "#8a6500";
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();

  ctx.font = "900 15px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fffdf0";
  ctx.strokeStyle = "#071624";
  ctx.lineWidth = 4;
  ctx.shadowColor = "rgba(242, 201, 76, 0.9)";
  ctx.shadowBlur = 12;
  ctx.strokeText("FINISH", target.position.x, target.position.y - TARGET_RADIUS - 20);
  ctx.fillText("FINISH", target.position.x, target.position.y - TARGET_RADIUS - 20);
  ctx.restore();
}

function drawSeekerFace(ctx) {
  ctx.save();
  ctx.translate(player.position.x, player.position.y);
  ctx.rotate(player.angle);

  ctx.fillStyle = "#071624";
  ctx.beginPath();
  ctx.arc(-7, -4, 2.4, 0, Math.PI * 2);
  ctx.arc(7, -4, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 4, 8, 0.1, Math.PI - 0.1);
  ctx.strokeStyle = "#071624";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawAimLine(ctx) {
  const pull = Matter.Vector.sub(player.position, aimMouse);
  const cappedPull = capVector(pull, MAX_FORCE / FORCE_MULTIPLIER);
  const end = Matter.Vector.add(player.position, cappedPull);

  ctx.save();
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.strokeStyle = hasPowerBoost() ? "#7ee7d2" : "#f2c94c";
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(player.position.x, player.position.y);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.fillStyle = hasPowerBoost() ? "#7ee7d2" : "#f2c94c";
  ctx.beginPath();
  ctx.arc(end.x, end.y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function watchForFall() {
  if (gameStarted && player && !popupOpen && player.position.y > WORLD_HEIGHT + 120) {
    resetPlayerToStart();
  }
  requestAnimationFrame(watchForFall);
}

document.getElementById("start-button").addEventListener("click", startGame);
document.getElementById("level-menu-button").addEventListener("click", showLevelSelect);
document.getElementById("back-home-button").addEventListener("click", showHomeScreen);
document.getElementById("menu-button").addEventListener("click", showLevelSelect);
document.getElementById("reset-button").addEventListener("click", resetCurrentLevel);
document.getElementById("play-again-button").addEventListener("click", startGame);
nextLevelButton.addEventListener("click", advanceLevel);

buildLevelSelect();
watchForFall();
