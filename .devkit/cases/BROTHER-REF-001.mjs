import { attackInterval, WEAPONS } from '../../src/game.js';

export function run({ input }) {
  return {
    tier1PistolBaseCooldownSeconds: attackInterval(WEAPONS.pistol.cooldown, input.attackSpeed),
    movement: {
      status: 'UNKNOWN',
      reason: 'No local original-game installation or observed movement recording is available.',
      requiredObservation: 'Record fixed-duration directional movement with a documented character, speed stat, version, frame cadence, and starting position.',
    },
    attackSpeedFormula: {
      status: 'UNKNOWN',
      reason: 'The community wiki documents negative-attack-speed differences and diminishing returns; no universal formula is asserted.',
    },
  };
}
