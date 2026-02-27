// Wait until the HTML is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // Game variables
  let coins = 0;
  let energy = 500;
  let maxEnergy = 500;
  let tapValue = 1;
  let refillTime = 700000; // 700 seconds in milliseconds
  let purchasedMines = [];

  // Mines data
  const mines = [
    { cost: 500, value: 2, img: "mine1.png" },
    { cost: 1500, value: 4, img: "mine2.png" },
    { cost: 2500, value: 6, img: "mine3.png" },
    { cost: 4000, value: 8, img: "mine4.png" },
    { cost: 6000, value: 10, img: "mine5.png" },
    { cost: 8000, value: 15, img: "mine6.png" },
    { cost: 10000, value: 20, img: "mine7.png" },
    { cost: 15000, value: 25, img: "mine8.png" }
  ];

  // DOM elements
  const coinsEl = document.getElementById("coins");
  const energyEl = document.getElementById("energy");
  const energyFill = document.getElementById("energyFill");
  const tapValueEl = document.getElementById("tapValue");
  const tapCharacter = document.getElementById("tapCharacter");
  const tapSound = document.getElementById("tapSound");

  // Update UI function
  function updateUI() {
    coinsEl.textContent = coins;
    energyEl.textContent = energy;
    tapValueEl.textContent = tapValue;
    energyFill.style.width = (energy / maxEnergy) * 100 + "%";
  }

  // Tap character click
  tapCharacter.addEventListener("click", (e) => {
    if (energy <= 0) return;

    coins += tapValue;
    energy--;
    updateUI();

    createFloatingCoin(e);

    // Play sound
    if (tapSound) {
      tapSound.currentTime = 0;
      tapSound.play().catch(() => {});
    }

    // Vibration
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }

    // Energy refill after depletion
    if (energy === 0) {
      setTimeout(() => {
        energy = maxEnergy;
        updateUI();
      }, refillTime);
    }
  });

  // Floating coin animation
  function createFloatingCoin(e) {
    const coin = document.createElement("div");
    coin.className = "floating-coin";
    coin.innerText = "+" + tapValue;
    coin.style.left = e.pageX + "px";
    coin.style.top = e.pageY + "px";
    document.body.appendChild(coin);
    setTimeout(() => coin.remove(), 800);
  }

  // Show page function
  window.showPage = function(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
  }

  // Load mine shop
  function loadMines() {
    const container = document.getElementById("mineContainer");
    container.innerHTML = "";

    mines.forEach((mine, index) => {
      const owned = purchasedMines.includes(index);

      const card = document.createElement("div");
      card.className = "mine-card";

      card.innerHTML = `
        <img src="${mine.img}">
        <div>Cost: ${mine.cost}</div>
        <div>+${mine.value} per tap</div>
        <button ${owned ? "disabled" : ""}>
          ${owned ? "CLAIMED ✓" : "BUY"}
        </button>
      `;

      const button = card.querySelector("button");

      if (!owned) {
        button.onclick = () => {
          if (coins >= mine.cost) {
            coins -= mine.cost;
            tapValue = mine.value; // Replaces previous tap value
            purchasedMines.push(index);
            updateUI();
            loadMines();
          } else {
            alert("Not enough coins!");
          }
        };
      }

      container.appendChild(card);
    });
  }

  // Initialize UI
  updateUI();
  loadMines();

});