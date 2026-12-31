import type { BodyRegion, Exercise, MovementPrimitive, MovementPhase } from './types';
import { parseMovements, stations } from './movementCues';

const phaseOrder: MovementPhase[] = ['START', 'MOVE', 'HOLD', 'RETURN'];
const movements: MovementPrimitive[] = ['ControlledTransition', 'Flow'];
const safety = 'Choose only movements and positions that feel comfortable. Stop for pain, dizziness or shortness of breath. Ask a qualified professional about personal limitations.';
const focus: Partial<Record<BodyRegion, string>> = {
  Ankles: 'Use a slow return from each ankle movement.',
  Feet: 'Keep pressure gentle under the toes.',
  Calves: 'Ease in gradually without bouncing.',
  Hips: 'Keep the hip movement small and comfortable.',
  Thighs: 'Avoid locking the knee as you move.',
  Glutes: 'Let the buttocks soften between efforts.',
  Core: 'Use a light effort that leaves your breath free.',
  'Upper Back': 'Let the shoulder blades move as you breathe.',
  Shoulders: 'Make the arm path smaller if the shoulders tense.',
  Chest: 'Keep the lower ribs quiet as your chest moves.',
  Arms: 'Avoid snapping the elbows straight.',
  Wrists: 'Stay well within the easy range of your wrists.',
  Hands: 'Keep the grip light and let fingers soften.',
  Neck: 'Keep head movements small, without pulling.',
  Head: 'Let your face soften between efforts.',
};
const joints: Partial<Record<BodyRegion, string>> = {
  Ankles: 'Ankles', Feet: 'Toes and ankles', Calves: 'Ankles', Hips: 'Hips',
  Thighs: 'Knees and hips', Glutes: 'Hips', Core: 'Spine', 'Upper Back': 'Thoracic spine',
  Shoulders: 'Shoulders', Chest: 'Shoulders and ribs', Arms: 'Elbows and shoulders',
  Wrists: 'Wrists', Hands: 'Fingers', Neck: 'Cervical spine', Head: 'Head and neck',
};

export function guidedExercises(): Exercise[] {
  const groups = stations.map(station => {
    const rows: Exercise[] = [];
    const moves = parseMovements(station);
    // Once per distinct pair. Both legs share a neutral position, so there is
    // no unsupported change of level. No mirrored or different-speed copies.
    for (let gap = 1; gap < moves.length; gap++) {
      for (let i = 0; i + gap < moves.length; i++) {
        const first = moves[i], next = moves[i + gap];
        const name = station.name + ' · ' + first.title + ' + ' + next.title;
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const targetAreas = [...new Set([first.area, next.area])];
        const goal = targetAreas.map(area => area.toLowerCase()).join(' and ');
        const movementCue = first.title + ' — ' + first.cue;
        const followCue = next.title + ' — ' + next.cue;
        const combined = station.transition + ' ' + followCue;
        const cues = [station.cue, ...targetAreas.map(area => focus[area]!)];
        const steps = [station.setup, movementCue, station.transition, followCue, station.finish];
        rows.push({
          id, name, sequence: [first.title, next.title],
          category: station.category, subcategory: station.name + ' sequence',
          difficulty: station.name === 'Tabletop' ? 'Intermediate' : 'Beginner',
          duration: 120, targetAreas, goals: station.goals, equipment: station.equipment,
          instructions: 'Start with ' + first.title.toLowerCase() + ', then try ' + next.title.toLowerCase() +
            '. Focus on the ' + goal + '. Try each once or twice at your own pace. The two minutes include setup and rest.',
          steps,
          breathing: 'Breathe freely as you move. Pause the timer whenever you need a break.',
          benefits: ['Practice moving with control', 'Awareness of the ' + goal],
          commonMistakes: ['Rushing the transition', 'Forcing a bigger movement'],
          beginnerModification: 'Try only ' + first.title.toLowerCase() + ' in a comfortable range. Rest before trying the second part.',
          advancedProgression: 'Notice how smoothly you can move from ' + first.title.toLowerCase() + ' back to the starting position before ' + next.title.toLowerCase() + '.',
          relatedExercises: [],
          tags: [station.name, 'sequence', station.category, ...station.equipment, ...targetAreas, ...station.goals],
          safetyNotes: safety, movementPhases: phaseOrder, movementType: movements,
          jointsInvolved: [...new Set(targetAreas.map(a => joints[a]!))],
          animationSequence: [
            {phase:'START', description:station.setup, duration:15},
            {phase:'MOVE', description:movementCue, duration:40},
            {phase:'HOLD', description:combined, duration:50},
            {phase:'RETURN', description:station.finish, duration:15},
          ],
          formCues: cues.map(cue => ({cue})), primitives: movements,
        });
      }
    }
    return rows;
  });
  // Interleave stations so that browsing doesn't front-load one position.
  const results: Exercise[] = [];
  const longest = Math.max(...groups.map(group => group.length));
  for (let i = 0; i < longest; i++) for (const group of groups) if (group[i]) results.push(group[i]);
  return results;
}
