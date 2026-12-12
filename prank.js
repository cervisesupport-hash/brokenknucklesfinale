
/* =========================================
   SIMULATED SECURITY ALERT EXPERIENCE
   No real device access or system changes.
========================================= */

(() => {
  "use strict";

  const enterButton = document.getElementById("enterPrank");
  const exitButton = document.getElementById("exitPrank");
  const prankScreen = document.getElementById("prankScreen");
  const alertContainer = document.getElementById("alertContainer");
  const threatCounter = document.getElementById("threatCounter");
  const stageLabel = document.getElementById("stageLabel");
  const taskbarClock = document.getElementById("taskbarClock");

  if (
    !enterButton ||
    !exitButton ||
    !prankScreen ||
    !alertContainer
  ) return;

  const stages = [
    {
      title: "CRITICAL SECURITY WARNING",
      description: "An unusual security event has been detected.",
      detail: "Please review this simulated security notification."
    },
    {
      title: "Unauthorized activity detected.",
      description: "Multiple suspicious activity indicators detected.",
      detail: "The simulated security center is investigating."
    },
    {
      title: "Your system may be compromised.",
      description: "Several simulated security warnings are active.",
      detail: "Additional security notifications have been generated."
    },
    {
      title: "Multiple security threats detected.",
      description: "The number of simulated alerts is increasing.",
      detail: "Security notification level: CRITICAL."
    },
    {
      title: "CRITICAL SYSTEM ALERT",
      description: "Maximum simulated alert level reached.",
      detail: "This is a visual prank. No actual threat exists."
    }
  ];

  let closeCount = 0;
  let totalAlerts = 0;
  let active = false;
  let highestZ = 10;
  let clockInterval = null;

  const MAX_WINDOWS = 28;

  function getStage() {
    if (closeCount >= 8) return 4;
    if (closeCount >= 5) return 3;
    if (closeCount >= 3) return 2;
    if (closeCount >= 1) return 1;
    return 0;
  }

  function updateInterface() {
    const stage = getStage();

    threatCounter.textContent =
      `THREATS DETECTED: ${totalAlerts}`;

    stageLabel.textContent =
      `ALERT LEVEL ${stage + 1} / 5`;

    document.title =
      "SECURITY ALERT - SIMULATION";
  }

  function updateClock() {
    if (!taskbarClock) return;

    taskbarClock.textContent =
      new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
      });
  }

  function glitch() {
    prankScreen.classList.remove("glitching");

    // Restart the CSS animation.
    void prankScreen.offsetWidth;

    prankScreen.classList.add("glitching");

    setTimeout(() => {
      prankScreen.classList.remove("glitching");
    }, 350);
  }

  function randomPosition(width, height) {
    const container = alertContainer.getBoundingClientRect();

    const maxX = Math.max(5, container.width - width - 5);
    const maxY = Math.max(5, container.height - height - 5);

    return {
      x: Math.random() * maxX,
      y: Math.random() * maxY
    };
  }

  function createAlert() {
    if (!active) return;
    if (totalAlerts >= MAX_WINDOWS) return;

    const stage = getStage();
    const message = stages[stage];

    const windowElement = document.createElement("article");
    windowElement.className = "alert-window";

    windowElement.setAttribute(
      "aria-label",
      "Simulated security warning"
    );

    const width = Math.min(
      340,
      Math.max(220, window.innerWidth - 24)
    );

    const estimatedHeight = 190;
    const position = randomPosition(width, estimatedHeight);

    windowElement.style.left = `${position.x}px`;
    windowElement.style.top = `${position.y}px`;
    windowElement.style.zIndex = ++highestZ;

    windowElement.innerHTML = `
      <div class="alert-titlebar">
        <span>
          <span class="alert-icon">⚠</span>
          SECURITY CENTER
        </span>

        <button
          class="close-alert"
          type="button"
          aria-label="Close simulated warning"
        >
          ×
        </button>
      </div>

      <div class="alert-body">
        <div class="alert-symbol">⚠</div>

        <div class="alert-message">
          <strong>${message.title}</strong>
          <p>${message.description}</p>
          <p>${message.detail}</p>
        </div>
      </div>

      <div class="alert-footer">
        <span>SIMULATED SECURITY ALERT</span>
        <span>STATUS: ACTIVE</span>
      </div>
    `;

    // Bring a clicked alert to the front.
    windowElement.addEventListener("pointerdown", () => {
      windowElement.style.zIndex = ++highestZ;
    });

    alertContainer.appendChild(windowElement);

    totalAlerts++;
    updateInterface();
  }

  function spawnAlerts(amount) {
    for (let i = 0; i < amount; i++) {
      createAlert();
    }
  }

  function startPrank() {
    if (active) return;

    active = true;
    closeCount = 0;
    totalAlerts = 0;
    highestZ = 10;

    alertContainer.innerHTML = "";

    prankScreen.hidden = false;
    prankScreen.classList.add("active");

    document.body.style.overflow = "hidden";

    updateClock();
    updateInterface();

    clockInterval = setInterval(updateClock, 1000);

    // First warning.
    spawnAlerts(1);

    glitch();
  }

  function increaseThreats() {
    if (!active) return;

    closeCount++;

    const stage = getStage();

    // Spawn two or three new warnings.
    const amount = stage >= 4 ? 3 : 2;

    spawnAlerts(amount);

    glitch();

    // Increase visual intensity at escalation milestones.
    if ([1, 3, 5, 8].includes(closeCount)) {
      setTimeout(glitch, 180);
    }
  }

  function exitPrank() {
    if (!active) return;

    active = false;

    prankScreen.classList.remove("active", "glitching");
    prankScreen.hidden = true;

    alertContainer.innerHTML = "";

    document.body.style.overflow = "";

    clearInterval(clockInterval);
    clockInterval = null;

    closeCount = 0;
    totalAlerts = 0;
    highestZ = 10;

    document.title = "YOU HAVE BEEN HACKED LOLZ";

    enterButton.focus();
  }

  // ENTER SYSTEM starts the simulation.
  enterButton.addEventListener("click", startPrank);

  // Close buttons intentionally generate more alerts.
  alertContainer.addEventListener("click", (event) => {
    const closeButton = event.target.closest(".close-alert");

    if (!closeButton || !active) return;

    increaseThreats();
  });

  // Exit button always ends the experience.
  exitButton.addEventListener("click", exitPrank);

  // Escape key provides an immediate exit.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && active) {
      exitPrank();
    }
  });

  // Keep alerts within the screen after resizing.
  window.addEventListener("resize", () => {
    if (!active) return;

    const container = alertContainer.getBoundingClientRect();

    document.querySelectorAll(".alert-window").forEach((alert) => {
      const maxX = Math.max(
        0,
        container.width - alert.offsetWidth
      );

      const maxY = Math.max(
        0,
        container.height - alert.offsetHeight
      );

      const x = Math.min(
        parseFloat(alert.style.left) || 0,
        maxX
      );

      const y = Math.min(
        parseFloat(alert.style.top) || 0,
        maxY
      );

      alert.style.left = `${x}px`;
      alert.style.top = `${y}px`;
    });
  });

})();
