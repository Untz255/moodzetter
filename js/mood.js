import { moodPresets } from "../data/aesthetics.js";

export function getMoodData(selectedMood, excludeIndex = -1) {
  if (!selectedMood || typeof selectedMood !== "string") {
    return null;
  }

  const moodKey = selectedMood.toLowerCase().trim();
  const presets = moodPresets[moodKey];

  if (!presets) {
    console.warn(`Mood "${selectedMood}" not found.`);
    return null;
  }

  let index = Math.floor(Math.random() * presets.length);
  if (presets.length > 1 && index === excludeIndex) {
    index = (index + 1) % presets.length;
  }

  return {
    mood: moodKey,
    presetIndex: index,
    ...presets[index]
  };
}

export function getAllMoods() {
  return Object.keys(moodPresets);
}
