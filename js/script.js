const storageKey = "browserMemory.creature";

const nameInput = document.getElementById("creature-name");
const powerInput = document.getElementById("power-level");
const message = document.getElementById("message");

function validPowerLevel(level) {
  return Number.isInteger(level) && level >= 1 && level <= 100;
}

function saveCreature() {
  const name = nameInput.value.trim();
  const powerLevel = powerInput.valueAsNumber;

  if (name === "") {
    message.textContent = "Enter a creature name before saving.";
    nameInput.focus();
    return;
  }

  if (!validPowerLevel(powerLevel)) {
    message.textContent = "Enter a whole number from 1 to 100.";
    powerInput.focus();
    return;
  }

  const creature = { name, powerLevel };

  // Lab experiment: saving the object directly would store "[object Object]".
  // JSON.stringify preserves both properties in a string.
  try {
    localStorage.setItem(storageKey, JSON.stringify(creature));
    message.textContent = `Saved ${creature.name} with power level ${creature.powerLevel}.`;
  } catch {
    message.textContent = "Your browser could not save the creature.";
  }
}

function loadCreature() {
  try {
    const savedText = localStorage.getItem(storageKey);

    // getItem returns null when the key does not exist.
    if (savedText === null) {
      message.textContent = "No creature has been saved yet.";
      return;
    }

    const creature = JSON.parse(savedText);

    if (
      creature === null ||
      typeof creature.name !== "string" ||
      creature.name.trim() === "" ||
      !validPowerLevel(creature.powerLevel)
    ) {
      message.textContent = "The saved creature has an invalid name or power level.";
      return;
    }

    nameInput.value = creature.name;
    powerInput.value = creature.powerLevel;
    message.textContent = `Loaded ${creature.name} with power level ${creature.powerLevel}.`;
  } catch {
    message.textContent = "Your browser could not read the saved creature.";
  }
}

function clearCreature() {
  try {
    localStorage.removeItem(storageKey);
    nameInput.value = "";
    powerInput.value = "";
    message.textContent = "Creature memory cleared.";
  } catch {
    message.textContent = "Your browser could not clear the saved creature.";
  }
}

document.getElementById("save-button").addEventListener("click", saveCreature);
document.getElementById("load-button").addEventListener("click", loadCreature);
document.getElementById("clear-button").addEventListener("click", clearCreature);

// The deferred script runs after the browser has parsed the input fields.
loadCreature();