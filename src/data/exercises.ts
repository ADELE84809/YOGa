import { guidedExercises } from './guidedExercises';
import { practiceNote } from './practiceNotes';
import type { Exercise, MovementPrimitive, BodyRegion, Goal, Difficulty, MovementPhase, AnimationStep, FormCue } from './types';
import { additionalExerciseGroups } from './additionalExercises';

const asanaPoses = [
  { name: 'Mountain Pose', sanskrit: 'Tadasana', areas: ['Core', 'Feet', 'Shoulders'] as BodyRegion[], primitives: ['Hold', 'Balance'] as MovementPrimitive[], goals: ['Posture', 'Focus'] as Goal[], joints: ['Ankles', 'Knees', 'Spine', 'Shoulders'] },
  { name: 'Downward Dog', sanskrit: 'Adho Mukha Svanasana', areas: ['Shoulders', 'Hamstrings' as BodyRegion, 'Calves', 'Wrists'] as BodyRegion[], primitives: ['Hold', 'Extension'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Shoulders', 'Wrists', 'Spine', 'Hips'] },
  { name: 'Warrior I', sanskrit: 'Virabhadrasana I', areas: ['Thighs', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['Lunge', 'ArmRaise'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Hips', 'Knees', 'Shoulders'] },
  { name: 'Warrior II', sanskrit: 'Virabhadrasana II', areas: ['Thighs', 'Shoulders', 'Hips'] as BodyRegion[], primitives: ['Lunge', 'ArmRaise'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Hips', 'Knees', 'Shoulders'] },
  { name: 'Warrior III', sanskrit: 'Virabhadrasana III', areas: ['Core', 'Thighs', 'Lower Back'] as BodyRegion[], primitives: ['Balance', 'Hinge'] as MovementPrimitive[], goals: ['Balance', 'Core Stability'] as Goal[], joints: ['Hips', 'Knees', 'Ankles'] },
  { name: 'Tree Pose', sanskrit: 'Vrksasana', areas: ['Feet', 'Ankles', 'Core', 'Hips'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Balance', 'Focus'] as Goal[], joints: ['Ankles', 'Knees', 'Hips'] },
  { name: 'Triangle Pose', sanskrit: 'Trikonasana', areas: ['Hips', 'Shoulders', 'Lower Back'] as BodyRegion[], primitives: ['Lateral', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Spine', 'Shoulders'] },
  { name: 'Extended Side Angle', sanskrit: 'Utthita Parsvakonasana', areas: ['Hips', 'Thighs', 'Shoulders'] as BodyRegion[], primitives: ['Lunge', 'Lateral'] as MovementPrimitive[], goals: ['Strength', 'Flexibility'] as Goal[], joints: ['Hips', 'Knees', 'Shoulders'] },
  { name: 'Half Moon Pose', sanskrit: 'Ardha Chandrasana', areas: ['Core', 'Hips', 'Ankles'] as BodyRegion[], primitives: ['Balance', 'Extension'] as MovementPrimitive[], goals: ['Balance', 'Core Stability'] as Goal[], joints: ['Hips', 'Ankles', 'Spine'] },
  { name: 'Chair Pose', sanskrit: 'Utkatasana', areas: ['Thighs', 'Glutes', 'Core'] as BodyRegion[], primitives: ['Squat', 'ArmRaise'] as MovementPrimitive[], goals: ['Strength', 'Core Stability'] as Goal[], joints: ['Knees', 'Hips', 'Shoulders'] },
  { name: 'Cobra Pose', sanskrit: 'Bhujangasana', areas: ['Lower Back', 'Chest', 'Shoulders'] as BodyRegion[], primitives: ['Backbend', 'Extension'] as MovementPrimitive[], goals: ['Flexibility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Child Pose', sanskrit: 'Balasana', areas: ['Hips', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['ForwardFold', 'Hold'] as MovementPrimitive[], goals: ['Relaxation', 'Recovery'] as Goal[], joints: ['Hips', 'Knees', 'Spine'] },
  { name: 'Cat-Cow', sanskrit: 'Marjaryasana-Bitilasana', areas: ['Upper Back', 'Lower Back', 'Core'] as BodyRegion[], primitives: ['Flexion', 'Extension'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Pigeon Pose', sanskrit: 'Eka Pada Rajakapotasana', areas: ['Hips', 'Glutes', 'Lower Back'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Seated Forward Bend', sanskrit: 'Paschimottanasana', areas: ['Lower Back', 'Calves', 'Shoulders'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Relaxation'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Bridge Pose', sanskrit: 'Setu Bandha Sarvangasana', areas: ['Glutes', 'Lower Back', 'Thighs'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Strength', 'Mobility'] as Goal[], joints: ['Hips', 'Spine', 'Knees'] },
  { name: 'Plank Pose', sanskrit: 'Phalakasana', areas: ['Core', 'Shoulders', 'Arms'] as BodyRegion[], primitives: ['Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Shoulders', 'Wrists', 'Core'] },
  { name: 'Upward Dog', sanskrit: 'Urdhva Mukha Svanasana', areas: ['Chest', 'Shoulders', 'Lower Back'] as BodyRegion[], primitives: ['Backbend', 'Extension'] as MovementPrimitive[], goals: ['Flexibility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders', 'Wrists'] },
  { name: 'Standing Forward Bend', sanskrit: 'Uttanasana', areas: ['Lower Back', 'Calves', 'Neck'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Low Lunge', sanskrit: 'Anjaneyasana', areas: ['Hips', 'Thighs', 'Lower Back'] as BodyRegion[], primitives: ['Lunge', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Boat Pose', sanskrit: 'Navasana', areas: ['Core', 'Hips', 'Lower Back'] as BodyRegion[], primitives: ['Hold', 'Balance'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Camel Pose', sanskrit: 'Ustrasana', areas: ['Chest', 'Lower Back', 'Neck'] as BodyRegion[], primitives: ['Backbend', 'Extension'] as MovementPrimitive[], goals: ['Flexibility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Crow Pose', sanskrit: 'Bakasana', areas: ['Wrists', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Balance', 'Strength'] as Goal[], joints: ['Wrists', 'Shoulders', 'Elbows'] },
  { name: 'Headstand Prep', sanskrit: 'Sirsasana Prep', areas: ['Shoulders', 'Core', 'Neck'] as BodyRegion[], primitives: ['Inversion', 'Hold'] as MovementPrimitive[], goals: ['Strength', 'Focus'] as Goal[], joints: ['Shoulders', 'Neck', 'Spine'] },
  { name: 'Dolphin Pose', sanskrit: 'Ardha Pincha Mayurasana', areas: ['Shoulders', 'Core', 'Upper Back'] as BodyRegion[], primitives: ['Hold', 'Extension'] as MovementPrimitive[], goals: ['Strength', 'Flexibility'] as Goal[], joints: ['Shoulders', 'Spine'] },
  { name: 'Supine Twist', sanskrit: 'Supta Matsyendrasana', areas: ['Lower Back', 'Upper Back', 'Hips'] as BodyRegion[], primitives: ['Twist', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Happy Baby', sanskrit: 'Ananda Balasana', areas: ['Hips', 'Lower Back', 'Glutes'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Relaxation'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Reclined Pigeon', sanskrit: 'Supta Kapotasana', areas: ['Hips', 'Glutes', 'Lower Back'] as BodyRegion[], primitives: ['HipOpener', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Standing Twist', sanskrit: 'Parivrtta Trikonasana', areas: ['Spine' as BodyRegion, 'Hips', 'Shoulders'] as BodyRegion[], primitives: ['Twist', 'Lunge'] as MovementPrimitive[], goals: ['Mobility', 'Balance'] as Goal[], joints: ['Spine', 'Hips', 'Shoulders'] },
  { name: 'Wide-Legged Forward Fold', sanskrit: 'Prasarita Padottanasana', areas: ['Lower Back', 'Calves', 'Hips'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Garland Pose', sanskrit: 'Malasana', areas: ['Hips', 'Ankles', 'Lower Back'] as BodyRegion[], primitives: ['Squat', 'HipOpener'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Ankles', 'Knees'] },
  { name: 'Locust Pose', sanskrit: 'Salabhasana', areas: ['Lower Back', 'Glutes', 'Upper Back'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Strength', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Bow Pose', sanskrit: 'Dhanurasana', areas: ['Chest', 'Lower Back', 'Thighs'] as BodyRegion[], primitives: ['Backbend', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Strength'] as Goal[], joints: ['Spine', 'Shoulders', 'Hips'] },
  { name: 'Gate Pose', sanskrit: 'Parighasana', areas: ['Hips', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['Lateral', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Spine', 'Shoulders'] },
  { name: 'Hero Pose', sanskrit: 'Virasana', areas: ['Knees', 'Ankles', 'Thighs'] as BodyRegion[], primitives: ['Hold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Relaxation'] as Goal[], joints: ['Knees', 'Ankles'] },
  { name: 'Staff Pose', sanskrit: 'Dandasana', areas: ['Core', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['Hold'] as MovementPrimitive[], goals: ['Posture', 'Core Stability'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Crescent Lunge', sanskrit: 'Ashta Chandrasana', areas: ['Thighs', 'Hips', 'Shoulders'] as BodyRegion[], primitives: ['Lunge', 'Balance'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Hips', 'Knees', 'Shoulders'] },
  { name: 'Pyramid Pose', sanskrit: 'Parsvottanasana', areas: ['Calves', 'Lower Back', 'Hips'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Balance'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Revolved Chair', sanskrit: 'Parivrtta Utkatasana', areas: ['Spine' as BodyRegion, 'Thighs', 'Core'] as BodyRegion[], primitives: ['Twist', 'Squat'] as MovementPrimitive[], goals: ['Mobility', 'Core Stability'] as Goal[], joints: ['Spine', 'Knees', 'Hips'] },
  { name: 'Side Plank', sanskrit: 'Vasisthasana', areas: ['Core', 'Shoulders', 'Wrists'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Shoulders', 'Wrists'] },
  { name: 'Dancer Pose', sanskrit: 'Natarajasana', areas: ['Core', 'Ankles', 'Shoulders'] as BodyRegion[], primitives: ['Balance', 'Extension'] as MovementPrimitive[], goals: ['Balance', 'Flexibility'] as Goal[], joints: ['Hips', 'Shoulders', 'Ankles'] },
  { name: 'Eagle Pose', sanskrit: 'Garudasana', areas: ['Shoulders', 'Ankles', 'Core'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Balance', 'Focus'] as Goal[], joints: ['Shoulders', 'Ankles', 'Hips'] },
  { name: 'Lord of the Dance', sanskrit: 'Natarajasana Advanced', areas: ['Core', 'Thighs', 'Shoulders'] as BodyRegion[], primitives: ['Balance', 'Backbend'] as MovementPrimitive[], goals: ['Balance', 'Flexibility'] as Goal[], joints: ['Hips', 'Shoulders', 'Spine'] },
  { name: 'Fish Pose', sanskrit: 'Matsyasana', areas: ['Chest', 'Neck', 'Upper Back'] as BodyRegion[], primitives: ['Backbend', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders', 'Neck'] },
  { name: 'Wind-Relieving Pose', sanskrit: 'Pavanamuktasana', areas: ['Core', 'Lower Back', 'Hips'] as BodyRegion[], primitives: ['Flexion', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Supine Hand-to-Foot', sanskrit: 'Supta Padangusthasana', areas: ['Calves', 'Hips', 'Lower Back'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Cow Face Pose', sanskrit: 'Gomukhasana', areas: ['Shoulders', 'Hips', 'Arms'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Shoulders', 'Hips', 'Knees'] },
  { name: 'Lotus Prep', sanskrit: 'Padmasana Prep', areas: ['Hips', 'Knees', 'Ankles'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Relaxation'] as Goal[], joints: ['Hips', 'Knees', 'Ankles'] },
  { name: 'Standing Split', sanskrit: 'Urdhva Prasarita Eka Padasana', areas: ['Calves', 'Hips', 'Core'] as BodyRegion[], primitives: ['Balance', 'ForwardFold'] as MovementPrimitive[], goals: ['Flexibility', 'Balance'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Firelog Pose', sanskrit: 'Agnistambhasana', areas: ['Hips', 'Lower Back', 'Glutes'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
];

const mobilityDrills = [
  { name: 'Neck Rolls', areas: ['Neck'] as BodyRegion[], primitives: ['Rotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Stress Relief'] as Goal[], joints: ['Neck', 'Upper Spine'] },
  { name: 'Shoulder Circles', areas: ['Shoulders', 'Neck'] as BodyRegion[], primitives: ['ArmRotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Shoulders'] },
  { name: 'Cat-Cow Flow', areas: ['Upper Back', 'Lower Back', 'Core'] as BodyRegion[], primitives: ['Flexion', 'Extension'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Thoracic Rotations', areas: ['Upper Back', 'Shoulders'] as BodyRegion[], primitives: ['Rotation', 'Twist'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Thoracic Spine', 'Shoulders'] },
  { name: 'Hip Circles', areas: ['Hips', 'Lower Back'] as BodyRegion[], primitives: ['Rotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Hips'] },
  { name: 'Ankle Circles', areas: ['Ankles', 'Feet'] as BodyRegion[], primitives: ['Rotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility'] as Goal[], joints: ['Ankles'] },
  { name: 'Wrist Stretches', areas: ['Wrists', 'Arms'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Mobility'] as Goal[], joints: ['Wrists'] },
  { name: 'World\'s Greatest Stretch', areas: ['Hips', 'Upper Back', 'Shoulders'] as BodyRegion[], primitives: ['Lunge', 'Rotation'] as MovementPrimitive[], goals: ['Mobility', 'Flexibility'] as Goal[], joints: ['Hips', 'Spine', 'Shoulders'] },
  { name: '90/90 Hip Switch', areas: ['Hips', 'Glutes'] as BodyRegion[], primitives: ['HipOpener', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Flexibility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Thoracic Bridge', areas: ['Upper Back', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Quadruped T-Spine Rotation', areas: ['Upper Back', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['Rotation', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Thoracic Spine'] },
  { name: 'Standing Hip Rotations', areas: ['Hips', 'Ankles'] as BodyRegion[], primitives: ['Rotation', 'Balance'] as MovementPrimitive[], goals: ['Mobility'] as Goal[], joints: ['Hips', 'Ankles'] },
  { name: 'Knee Circles', areas: ['Knees', 'Ankles', 'Hips'] as BodyRegion[], primitives: ['Rotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility'] as Goal[], joints: ['Knees', 'Ankles'] },
  { name: 'Spinal Wave', areas: ['Upper Back', 'Lower Back', 'Core'] as BodyRegion[], primitives: ['Flexion', 'Extension'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine'] },
  { name: 'Cervical Nods', areas: ['Neck', 'Upper Back'] as BodyRegion[], primitives: ['Flexion', 'Extension'] as MovementPrimitive[], goals: ['Mobility', 'Stress Relief'] as Goal[], joints: ['Neck'] },
  { name: 'Scapular Slides', areas: ['Shoulders', 'Upper Back'] as BodyRegion[], primitives: ['ArmRaise', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Shoulders', 'Scapula'] },
  { name: 'Pendulum Legs', areas: ['Hips', 'Thighs'] as BodyRegion[], primitives: ['ControlledTransition', 'Stretch'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Arm Circles', areas: ['Shoulders', 'Arms'] as BodyRegion[], primitives: ['ArmRotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Energy'] as Goal[], joints: ['Shoulders'] },
  { name: 'Hip Flexor Stretch', areas: ['Hips', 'Thighs'] as BodyRegion[], primitives: ['Lunge', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Pec Stretch Doorway', areas: ['Chest', 'Shoulders'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Flexibility'] as Goal[], joints: ['Shoulders', 'Chest'] },
  { name: 'Figure-4 Stretch', areas: ['Hips', 'Glutes', 'Lower Back'] as BodyRegion[], primitives: ['HipOpener', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Seated Spinal Twist', areas: ['Lower Back', 'Upper Back', 'Hips'] as BodyRegion[], primitives: ['Twist', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Standing Side Bend', areas: ['Core', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['Lateral', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Hamstring Sweep', areas: ['Calves', 'Lower Back', 'Hips'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Calf Wall Stretch', areas: ['Calves', 'Ankles'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Ankles', 'Calves'] },
  { name: 'Frog Stretch', areas: ['Hips', 'Glutes', 'Lower Back'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Butterfly Stretch', areas: ['Hips', 'Lower Back', 'Thighs'] as BodyRegion[], primitives: ['HipOpener', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Thread the Needle', areas: ['Shoulders', 'Upper Back', 'Neck'] as BodyRegion[], primitives: ['Rotation', 'Stretch'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Shoulders', 'Spine'] },
  { name: 'Open Book Stretch', areas: ['Chest', 'Upper Back', 'Shoulders'] as BodyRegion[], primitives: ['Rotation', 'Stretch'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Dead Bug', areas: ['Core', 'Lower Back', 'Hips'] as BodyRegion[], primitives: ['ControlledTransition', 'Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Mobility'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Bird Dog', areas: ['Core', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Balance'] as Goal[], joints: ['Spine', 'Shoulders', 'Hips'] },
  { name: 'Prone Cobra', areas: ['Lower Back', 'Upper Back', 'Neck'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Mobility'] as Goal[], joints: ['Spine', 'Shoulders'] },
];

const strengthMovements = [
  { name: 'Bodyweight Squat', areas: ['Thighs', 'Glutes', 'Core'] as BodyRegion[], primitives: ['Squat', 'ControlledTransition'] as MovementPrimitive[], goals: ['Strength', 'Core Stability'] as Goal[], joints: ['Knees', 'Hips', 'Ankles'] },
  { name: 'Split Squat', areas: ['Thighs', 'Glutes', 'Hips'] as BodyRegion[], primitives: ['Lunge', 'ControlledTransition'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Knees', 'Hips'] },
  { name: 'Glute Bridge', areas: ['Glutes', 'Lower Back', 'Thighs'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Strength', 'Mobility'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Single-Leg Glute Bridge', areas: ['Glutes', 'Thighs', 'Core'] as BodyRegion[], primitives: ['Extension', 'Balance'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Push-up Hold', areas: ['Chest', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['Hold'] as MovementPrimitive[], goals: ['Strength', 'Core Stability'] as Goal[], joints: ['Shoulders', 'Wrists', 'Elbows'] },
  { name: 'Wall Sit', areas: ['Thighs', 'Glutes'] as BodyRegion[], primitives: ['Squat', 'Hold'] as MovementPrimitive[], goals: ['Strength'] as Goal[], joints: ['Knees', 'Hips'] },
  { name: 'Calf Raises', areas: ['Calves', 'Ankles'] as BodyRegion[], primitives: ['ControlledTransition', 'Balance'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Ankles', 'Calves'] },
  { name: 'Reverse Lunge', areas: ['Thighs', 'Glutes', 'Hips'] as BodyRegion[], primitives: ['Lunge', 'ControlledTransition'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Knees', 'Hips'] },
  { name: 'Side Lunge', areas: ['Hips', 'Thighs', 'Glutes'] as BodyRegion[], primitives: ['Lateral', 'Squat'] as MovementPrimitive[], goals: ['Strength', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Hollow Body Hold', areas: ['Core', 'Lower Back'] as BodyRegion[], primitives: ['Hold', 'Flexion'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Superman Hold', areas: ['Lower Back', 'Glutes', 'Upper Back'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Strength', 'Posture'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Plank to Push-up', areas: ['Core', 'Chest', 'Shoulders'] as BodyRegion[], primitives: ['Hold', 'ControlledTransition'] as MovementPrimitive[], goals: ['Strength', 'Core Stability'] as Goal[], joints: ['Shoulders', 'Wrists'] },
  { name: 'Shoulder Taps', areas: ['Shoulders', 'Core', 'Wrists'] as BodyRegion[], primitives: ['Balance', 'Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Balance'] as Goal[], joints: ['Shoulders', 'Wrists'] },
  { name: 'Step-up', areas: ['Thighs', 'Glutes', 'Calves'] as BodyRegion[], primitives: ['Lunge', 'ControlledTransition'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Knees', 'Hips', 'Ankles'] },
  { name: 'Single-Leg Deadlift', areas: ['Glutes', 'Lower Back', 'Thighs'] as BodyRegion[], primitives: ['Hinge', 'Balance'] as MovementPrimitive[], goals: ['Strength', 'Balance'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Bear Crawl Hold', areas: ['Core', 'Shoulders', 'Knees'] as BodyRegion[], primitives: ['Hold', 'Balance'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Shoulders', 'Hips', 'Knees'] },
  { name: 'Tricep Dip', areas: ['Arms', 'Shoulders', 'Chest'] as BodyRegion[], primitives: ['ControlledTransition', 'Hold'] as MovementPrimitive[], goals: ['Strength'] as Goal[], joints: ['Elbows', 'Shoulders'] },
  { name: 'Pike Push-up', areas: ['Shoulders', 'Arms', 'Core'] as BodyRegion[], primitives: ['ControlledTransition', 'Hold'] as MovementPrimitive[], goals: ['Strength'] as Goal[], joints: ['Shoulders', 'Wrists'] },
  { name: 'Diamond Push-up', areas: ['Chest', 'Arms', 'Shoulders'] as BodyRegion[], primitives: ['ControlledTransition', 'Hold'] as MovementPrimitive[], goals: ['Strength'] as Goal[], joints: ['Elbows', 'Shoulders'] },
  { name: 'Wide Push-up', areas: ['Chest', 'Shoulders', 'Core'] as BodyRegion[], primitives: ['ControlledTransition', 'Hold'] as MovementPrimitive[], goals: ['Strength'] as Goal[], joints: ['Shoulders', 'Wrists'] },
];

const breathingExercises = [
  { name: 'Box Breathing', areas: ['Chest'] as BodyRegion[], primitives: ['BreathingCycle', 'Hold'] as MovementPrimitive[], goals: ['Stress Relief', 'Focus'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: '4-7-8 Breathing', areas: ['Chest'] as BodyRegion[], primitives: ['BreathingCycle', 'Hold'] as MovementPrimitive[], goals: ['Stress Relief', 'Better Sleep'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: 'Alternate Nostril Breathing', areas: ['Head'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Stress Relief'] as Goal[], joints: ['Sinuses', 'Lungs'] },
  { name: 'Diaphragmatic Breathing', areas: ['Chest', 'Core'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Relaxation', 'Stress Relief'] as Goal[], joints: ['Diaphragm', 'Lungs'] },
  { name: 'Lion\'s Breath', areas: ['Neck', 'Head'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Energy'] as Goal[], joints: ['Jaw', 'Throat'] },
  { name: 'Ocean Breath', areas: ['Chest', 'Neck'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Relaxation'] as Goal[], joints: ['Throat', 'Lungs'] },
  { name: 'Skull-Shining Breath', areas: ['Chest', 'Core'] as BodyRegion[], primitives: ['BreathingCycle', 'ControlledTransition'] as MovementPrimitive[], goals: ['Energy', 'Focus'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: 'Cooling Breath', areas: ['Head'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Better Sleep'] as Goal[], joints: ['Sinuses', 'Lungs'] },
  { name: 'Bee Breath', areas: ['Head', 'Neck'] as BodyRegion[], primitives: ['BreathingCycle', 'Hold'] as MovementPrimitive[], goals: ['Stress Relief', 'Focus'] as Goal[], joints: ['Sinuses', 'Throat'] },
  { name: 'Coherent Breathing', areas: ['Chest'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Better Sleep'] as Goal[], joints: ['Lungs', 'Heart'] },
  { name: 'Wim Hof Style Breathing', areas: ['Chest', 'Core'] as BodyRegion[], primitives: ['BreathingCycle', 'Hold'] as MovementPrimitive[], goals: ['Energy', 'Stress Relief'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: 'Pursed Lip Breathing', areas: ['Chest'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Relaxation', 'Focus'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: 'Three-Part Breath', areas: ['Chest', 'Core'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Relaxation', 'Energy'] as Goal[], joints: ['Lungs', 'Diaphragm'] },
  { name: 'Breath of Fire', areas: ['Core', 'Chest'] as BodyRegion[], primitives: ['BreathingCycle', 'ControlledTransition'] as MovementPrimitive[], goals: ['Energy', 'Core Stability'] as Goal[], joints: ['Diaphragm', 'Lungs'] },
  { name: 'Sitali Breath', areas: ['Head'] as BodyRegion[], primitives: ['BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Better Sleep'] as Goal[], joints: ['Sinuses', 'Lungs'] },
];

const meditationPractices = [
  { name: 'Body Scan Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Relaxation'] as Goal[], joints: ['Mind'] },
  { name: 'Mindful Breathing', areas: ['Head'] as BodyRegion[], primitives: ['BreathingCycle', 'Hold'] as MovementPrimitive[], goals: ['Focus', 'Stress Relief'] as Goal[], joints: ['Mind'] },
  { name: 'Loving-Kindness Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Relaxation'] as Goal[], joints: ['Mind'] },
  { name: 'Walking Meditation', areas: ['Feet', 'Ankles'] as BodyRegion[], primitives: ['ControlledTransition', 'BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Mindfulness'] as Goal[], joints: ['Ankles', 'Hips'] },
  { name: 'Visualization Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Stress Relief'] as Goal[], joints: ['Mind'] },
  { name: 'Mantra Meditation', areas: ['Head', 'Neck'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Stress Relief'] as Goal[], joints: ['Mind', 'Throat'] },
  { name: 'Progressive Relaxation', areas: ['Head', 'Neck', 'Shoulders'] as BodyRegion[], primitives: ['Hold', 'ControlledTransition'] as MovementPrimitive[], goals: ['Relaxation', 'Better Sleep'] as Goal[], joints: ['Full Body'] },
  { name: 'Open Awareness Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Focus', 'Mindfulness'] as Goal[], joints: ['Mind'] },
  { name: 'Chakra Meditation', areas: ['Core', 'Chest', 'Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Relaxation', 'Focus'] as Goal[], joints: ['Mind', 'Spine'] },
  { name: 'Sound Bath Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Relaxation', 'Stress Relief'] as Goal[], joints: ['Mind'] },
  { name: 'Gratitude Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Relaxation'] as Goal[], joints: ['Mind'] },
  { name: 'Sleep Meditation', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Better Sleep', 'Relaxation'] as Goal[], joints: ['Mind'] },
];

const flowSequences = [
  { name: 'Sun Salutation A', areas: ['Core', 'Shoulders', 'Thighs'] as BodyRegion[], primitives: ['Flow', 'ControlledTransition'] as MovementPrimitive[], goals: ['Energy', 'Mobility'] as Goal[], joints: ['Full Body'] },
  { name: 'Sun Salutation B', areas: ['Core', 'Shoulders', 'Thighs'] as BodyRegion[], primitives: ['Flow', 'ControlledTransition'] as MovementPrimitive[], goals: ['Energy', 'Strength'] as Goal[], joints: ['Full Body'] },
  { name: 'Moon Salutation', areas: ['Hips', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['Flow', 'ControlledTransition'] as MovementPrimitive[], goals: ['Relaxation', 'Flexibility'] as Goal[], joints: ['Full Body'] },
  { name: 'Vinyasa Flow', areas: ['Core', 'Shoulders', 'Hips'] as BodyRegion[], primitives: ['Flow', 'ControlledTransition'] as MovementPrimitive[], goals: ['Energy', 'Mobility'] as Goal[], joints: ['Full Body'] },
  { name: 'Standing Flow', areas: ['Thighs', 'Hips', 'Core'] as BodyRegion[], primitives: ['Flow', 'Balance'] as MovementPrimitive[], goals: ['Balance', 'Strength'] as Goal[], joints: ['Full Body'] },
  { name: 'Seated Flow', areas: ['Hips', 'Lower Back', 'Core'] as BodyRegion[], primitives: ['Flow', 'Stretch'] as MovementPrimitive[], goals: ['Flexibility', 'Relaxation'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Gentle Morning Flow', areas: ['Neck', 'Shoulders', 'Hips'] as BodyRegion[], primitives: ['Flow', 'ControlledTransition'] as MovementPrimitive[], goals: ['Morning Energy', 'Mobility'] as Goal[], joints: ['Full Body'] },
  { name: 'Evening Wind-Down Flow', areas: ['Lower Back', 'Hips', 'Neck'] as BodyRegion[], primitives: ['Flow', 'Stretch'] as MovementPrimitive[], goals: ['Evening Wind-down', 'Relaxation'] as Goal[], joints: ['Full Body'] },
  { name: 'Core Flow', areas: ['Core', 'Lower Back', 'Hips'] as BodyRegion[], primitives: ['Flow', 'Hold'] as MovementPrimitive[], goals: ['Core Stability', 'Strength'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Balance Flow', areas: ['Ankles', 'Core', 'Hips'] as BodyRegion[], primitives: ['Flow', 'Balance'] as MovementPrimitive[], goals: ['Balance', 'Focus'] as Goal[], joints: ['Ankles', 'Hips'] },
  { name: 'Hip Opening Flow', areas: ['Hips', 'Lower Back', 'Glutes'] as BodyRegion[], primitives: ['Flow', 'HipOpener'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Heart Opening Flow', areas: ['Chest', 'Shoulders', 'Upper Back'] as BodyRegion[], primitives: ['Flow', 'Backbend'] as MovementPrimitive[], goals: ['Posture', 'Flexibility'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Spinal Flow', areas: ['Upper Back', 'Lower Back', 'Core'] as BodyRegion[], primitives: ['Flow', 'Twist'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Spine'] },
  { name: 'Strength Flow', areas: ['Thighs', 'Core', 'Shoulders'] as BodyRegion[], primitives: ['Flow', 'Squat'] as MovementPrimitive[], goals: ['Strength', 'Energy'] as Goal[], joints: ['Full Body'] },
  { name: 'Restorative Flow', areas: ['Lower Back', 'Hips', 'Neck'] as BodyRegion[], primitives: ['Flow', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Full Body'] },
];

const postureExercises = [
  { name: 'Chin Tucks', areas: ['Neck', 'Head'] as BodyRegion[], primitives: ['Flexion', 'Hold'] as MovementPrimitive[], goals: ['Posture'] as Goal[], joints: ['Neck', 'Cervical Spine'] },
  { name: 'Wall Angels', areas: ['Shoulders', 'Upper Back'] as BodyRegion[], primitives: ['ArmRaise', 'ControlledTransition'] as MovementPrimitive[], goals: ['Posture', 'Mobility'] as Goal[], joints: ['Shoulders', 'Spine'] },
  { name: 'Shoulder Blade Squeeze', areas: ['Upper Back', 'Shoulders'] as BodyRegion[], primitives: ['Hold', 'ControlledTransition'] as MovementPrimitive[], goals: ['Posture'] as Goal[], joints: ['Scapula', 'Shoulders'] },
  { name: 'Wall Posture Check', areas: ['Head', 'Shoulders', 'Lower Back'] as BodyRegion[], primitives: ['Hold'] as MovementPrimitive[], goals: ['Posture', 'Focus'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Doorway Stretch', areas: ['Chest', 'Shoulders'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Flexibility'] as Goal[], joints: ['Shoulders', 'Chest'] },
  { name: 'Upper Back Extension', areas: ['Upper Back', 'Neck'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Mobility'] as Goal[], joints: ['Thoracic Spine'] },
  { name: 'Neck Retraction', areas: ['Neck', 'Head'] as BodyRegion[], primitives: ['Flexion', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Stress Relief'] as Goal[], joints: ['Neck'] },
  { name: 'Standing Alignment Check', areas: ['Head', 'Shoulders', 'Feet'] as BodyRegion[], primitives: ['Hold'] as MovementPrimitive[], goals: ['Posture', 'Focus'] as Goal[], joints: ['Spine', 'Ankles'] },
  { name: 'Prone W-Raise', areas: ['Shoulders', 'Upper Back'] as BodyRegion[], primitives: ['ArmRaise', 'Hold'] as MovementPrimitive[], goals: ['Posture', 'Strength'] as Goal[], joints: ['Shoulders', 'Scapula'] },
  { name: 'Wall Slide', areas: ['Shoulders', 'Upper Back'] as BodyRegion[], primitives: ['ArmRaise', 'ControlledTransition'] as MovementPrimitive[], goals: ['Posture', 'Mobility'] as Goal[], joints: ['Shoulders', 'Spine'] },
];

const recoveryMovements = [
  { name: 'Legs Up the Wall', areas: ['Lower Back', 'Calves'] as BodyRegion[], primitives: ['Inversion', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Knees to Chest', areas: ['Lower Back', 'Hips'] as BodyRegion[], primitives: ['Flexion', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Gentle Spinal Twist', areas: ['Lower Back', 'Upper Back'] as BodyRegion[], primitives: ['Twist', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Mobility'] as Goal[], joints: ['Spine'] },
  { name: 'Supported Child Pose', areas: ['Hips', 'Lower Back', 'Shoulders'] as BodyRegion[], primitives: ['ForwardFold', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Hips', 'Knees', 'Spine'] },
  { name: 'Supine Rest Pose', areas: ['Core', 'Lower Back'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Full Body'] },
  { name: 'Gentle Hip Rock', areas: ['Hips', 'Lower Back'] as BodyRegion[], primitives: ['ControlledTransition', 'Stretch'] as MovementPrimitive[], goals: ['Recovery', 'Mobility'] as Goal[], joints: ['Hips', 'Spine'] },
  { name: 'Neck Release', areas: ['Neck', 'Shoulders'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Stress Relief'] as Goal[], joints: ['Neck'] },
  { name: 'Shoulder Release', areas: ['Shoulders', 'Neck'] as BodyRegion[], primitives: ['Stretch', 'ArmRotation'] as MovementPrimitive[], goals: ['Recovery', 'Stress Relief'] as Goal[], joints: ['Shoulders'] },
  { name: 'Foam Roller Spine', areas: ['Upper Back', 'Lower Back'] as BodyRegion[], primitives: ['Extension', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Mobility'] as Goal[], joints: ['Spine'] },
  { name: 'Gentle Knee Hug', areas: ['Lower Back', 'Hips', 'Knees'] as BodyRegion[], primitives: ['Flexion', 'Hold'] as MovementPrimitive[], goals: ['Recovery', 'Relaxation'] as Goal[], joints: ['Hips', 'Knees'] },
];

const movementBreaks = [
  { name: 'Desk Shoulder Roll', areas: ['Shoulders', 'Neck'] as BodyRegion[], primitives: ['ArmRotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Stress Relief', 'Mobility'] as Goal[], joints: ['Shoulders'] },
  { name: 'Seated Spinal Twist', areas: ['Lower Back', 'Upper Back'] as BodyRegion[], primitives: ['Twist', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Stress Relief'] as Goal[], joints: ['Spine'] },
  { name: 'Seated Forward Fold', areas: ['Lower Back', 'Neck'] as BodyRegion[], primitives: ['ForwardFold', 'Stretch'] as MovementPrimitive[], goals: ['Stress Relief', 'Recovery'] as Goal[], joints: ['Spine', 'Hips'] },
  { name: 'Standing Side Stretch', areas: ['Core', 'Shoulders'] as BodyRegion[], primitives: ['Lateral', 'Stretch'] as MovementPrimitive[], goals: ['Mobility', 'Energy'] as Goal[], joints: ['Spine', 'Shoulders'] },
  { name: 'Wrist Shake-Out', areas: ['Wrists', 'Arms'] as BodyRegion[], primitives: ['ControlledTransition'] as MovementPrimitive[], goals: ['Mobility', 'Stress Relief'] as Goal[], joints: ['Wrists'] },
  { name: 'Seated Hip Opener', areas: ['Hips', 'Lower Back'] as BodyRegion[], primitives: ['HipOpener', 'Hold'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Hips'] },
  { name: 'Eye Palming', areas: ['Head'] as BodyRegion[], primitives: ['Hold', 'BreathingCycle'] as MovementPrimitive[], goals: ['Stress Relief', 'Focus'] as Goal[], joints: ['Eyes', 'Mind'] },
  { name: 'Standing Hamstring Stretch', areas: ['Calves', 'Lower Back'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Flexibility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Seated Cat-Cow', areas: ['Upper Back', 'Lower Back'] as BodyRegion[], primitives: ['Flexion', 'Extension'] as MovementPrimitive[], goals: ['Mobility', 'Posture'] as Goal[], joints: ['Spine'] },
  { name: 'Ankle Circles Seated', areas: ['Ankles', 'Feet'] as BodyRegion[], primitives: ['Rotation', 'ControlledTransition'] as MovementPrimitive[], goals: ['Mobility'] as Goal[], joints: ['Ankles'] },
  { name: 'Standing Quad Stretch', areas: ['Thighs', 'Hips'] as BodyRegion[], primitives: ['Stretch', 'Balance'] as MovementPrimitive[], goals: ['Flexibility', 'Mobility'] as Goal[], joints: ['Knees', 'Hips'] },
  { name: 'Seated Neck Stretch', areas: ['Neck', 'Shoulders'] as BodyRegion[], primitives: ['Stretch', 'Hold'] as MovementPrimitive[], goals: ['Stress Relief', 'Mobility'] as Goal[], joints: ['Neck'] },
  { name: 'Standing March', areas: ['Hips', 'Thighs'] as BodyRegion[], primitives: ['ControlledTransition', 'Balance'] as MovementPrimitive[], goals: ['Energy', 'Mobility'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Seated Pigeon', areas: ['Hips', 'Glutes'] as BodyRegion[], primitives: ['HipOpener', 'Stretch'] as MovementPrimitive[], goals: ['Mobility', 'Recovery'] as Goal[], joints: ['Hips', 'Knees'] },
  { name: 'Shoulder Shrug Release', areas: ['Shoulders', 'Neck'] as BodyRegion[], primitives: ['Hold', 'ControlledTransition'] as MovementPrimitive[], goals: ['Stress Relief', 'Mobility'] as Goal[], joints: ['Shoulders'] },
];

interface BaseExercise {
  name: string;
  sanskrit?: string;
  areas: BodyRegion[];
  primitives: MovementPrimitive[];
  goals: Goal[];
  joints: string[];
}

const exerciseGroups: { exercises: BaseExercise[]; category: Exercise['category']; subcategory: string }[] = [
  { exercises: asanaPoses, category: 'Yoga', subcategory: 'Asana' },
  { exercises: mobilityDrills, category: 'Mobility', subcategory: 'Mobility Drill' },
  { exercises: strengthMovements, category: 'Strength', subcategory: 'Bodyweight Strength' },
  { exercises: breathingExercises, category: 'Breathing', subcategory: 'Pranayama' },
  { exercises: meditationPractices, category: 'Meditation', subcategory: 'Mindfulness Practice' },
  { exercises: flowSequences, category: 'Yoga', subcategory: 'Flow Sequence' },
  { exercises: postureExercises, category: 'Posture', subcategory: 'Posture Correction' },
  { exercises: recoveryMovements, category: 'Recovery', subcategory: 'Active Recovery' },
  { exercises: movementBreaks, category: 'Movement Break', subcategory: 'Desk Break' },
  ...additionalExerciseGroups,
];

const mistakeMap: Record<string, string[]> = {
  Yoga: ['Forcing the stretch beyond comfort', 'Holding breath during transitions', 'Misaligning joints', 'Rushing through movements'],
  Mobility: ['Moving too quickly', 'Forcing range of motion', 'Holding breath', 'Skipping warm-up'],
  Strength: ['Sacrificing form for reps', 'Holding breath', 'Rushing the eccentric', 'Poor core engagement'],
  Breathing: ['Straining to hold breath', 'Tensing shoulders', 'Rushing the rhythm', 'Breathing from chest instead of belly'],
  Meditation: ['Trying to empty the mind completely', 'Judging yourself for wandering thoughts', 'Tensing the body', 'Expecting immediate results'],
  Posture: ['Forcing the position', 'Tensing instead of engaging', 'Inconsistent practice', 'Forgetting to breathe'],
  Recovery: ['Pushing into pain', 'Rushing the recovery', 'Holding tension', 'Skipping breathing'],
  'Movement Break': ['Rushing through the movement', 'Not breathing fully', 'Forcing the stretch', 'Maintaining tension'],
};

const formCueMap: Record<string, FormCue[]> = {
  Yoga: [
    { cue: 'Keep spine long and extended' },
    { cue: 'Engage core for stability', phase: 'HOLD' },
    { cue: 'Relax shoulders away from ears' },
    { cue: 'Breathe steadily throughout' },
  ],
  Mobility: [
    { cue: 'Move through full comfortable range' },
    { cue: 'Keep movement smooth and controlled' },
    { cue: 'Do not force beyond comfort' },
    { cue: 'Maintain steady breathing' },
  ],
  Strength: [
    { cue: 'Engage core throughout movement' },
    { cue: 'Maintain controlled tempo', phase: 'MOVE' },
    { cue: 'Keep joints aligned' },
    { cue: 'Breathe out on exertion' },
  ],
  Breathing: [
    { cue: 'Sit tall with relaxed shoulders' },
    { cue: 'Breathe through the nose unless specified' },
    { cue: 'Keep the belly soft and relaxed' },
    { cue: 'Maintain steady rhythm' },
  ],
  Meditation: [
    { cue: 'Find a comfortable sustainable position' },
    { cue: 'Let the breath be natural' },
    { cue: 'When mind wanders, gently return' },
    { cue: 'Relax the body progressively' },
  ],
  Posture: [
    { cue: 'Keep movements slow and deliberate' },
    { cue: 'Focus on the target muscles' },
    { cue: 'Maintain awareness throughout the day' },
    { cue: 'Do not force the position' },
  ],
  Recovery: [
    { cue: 'Allow full relaxation' },
    { cue: 'Breathe slowly and deeply' },
    { cue: 'Let gravity assist' },
    { cue: 'Release tension with each exhale' },
  ],
  'Movement Break': [
    { cue: 'Move slowly and mindfully' },
    { cue: 'Breathe fully' },
    { cue: 'Release tension with movement' },
    { cue: 'Return to work feeling refreshed' },
  ],
};

// Stable IDs also let older favorites survive a reload or data refresh.
function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const guidedOnly = /headstand|peacock|king pigeon|noose|lotus|crow|crane|compass|wheel|bound|tortoise|angel|grasshopper|eight-angle|flying|koundinyasana|embryo|monkey|root lock|standing split|arm bind|scale pose|wild thing|firelog|reclined hero|closed eyes|backbend|marichi|thunderbolt|half moon|hand to foot extended|hand to big toe|hand to heel|bird of paradise/i;
const breathStudy = /478|4-7-8|box breathing|skull-shining|wim hof|breath of fire/i;

function level(base: BaseExercise, category: string): Difficulty {
  if (guidedOnly.test(base.name) || breathStudy.test(base.name)) return 'Advanced';
  if (category === 'Strength' || /balance|warrior|lunge|plank|split|bow|dancer|dolphin|boat|pigeon|eagle|camel|fish|frog|twist/i.test(base.name)) return 'Intermediate';
  return category === 'Yoga' && !/mountain pose|child pose|cat-cow|easy pose|staff pose|seated|supine/i.test(base.name) ? 'Intermediate' : 'Beginner';
}

const breathing = 'Let the breath arrive and leave naturally. No breath retention, rapid breathing or timed inhalations.';
const safety = 'Stop for pain, dizziness or shortness of breath. Consult a qualified professional about personal limitations.';
const neutral = 'Settle into a comfortable seat with your feet supported and your hands resting on your thighs.';
const meditation: Record<string, string> = {
  'Body Scan Meditation': 'Bring attention to the sensations at your feet, knees, hips, hands and face in turn.',
  'Mindful Breathing': 'Notice the sensation of air passing the nostrils without trying to change it.',
  'Loving-Kindness Meditation': 'Silently wish yourself well. Offer the same kind thought to a friend.',
  'Walking Meditation': 'On a clear, level path, walk with your eyes open. Follow the contact of each foot with the ground.',
  'Visualization Meditation': 'Picture a familiar view. Notice three colours and imagine how the light falls.',
  'Mantra Meditation': 'Choose a simple word and repeat it silently at an easy pace.',
  'Progressive Relaxation': 'Let the jaw soften, lower the shoulders and release the grip in your fingers.',
  'Open Awareness Meditation': 'Allow sounds, thoughts and physical sensations to come and go without chasing them.',
  'Chakra Meditation': 'Use a chosen colour as a visual focus and return to it when the mind wanders.',
  'Sound Bath Meditation': 'Listen for the quietest sound around you. Notice its beginning and end.',
  'Gratitude Meditation': 'Recall one small act of kindness and notice a detail you appreciated.',
  'Sleep Meditation': 'Let the contact with the surface beneath you be your focus. Let passing thoughts go.',
};

function singleSteps(base: BaseExercise, category: string, difficulty: Difficulty): string[] {
  const name = base.name;
  if (category === 'Meditation') return [
    name === 'Walking Meditation' ? 'Stand on a level surface with a clear path ahead.' : neutral,
    meditation[name] || 'Pay attention to one sound in the room.',
    'If attention wanders, bring it back gently. Keep your eyes open if you prefer.',
    'Return your attention to the space around you.',
  ];
  if (category === 'Breathing') return [
    neutral, 'Observe your usual breath without trying to slow it down.',
    name === 'Bee Breath' ? 'Try a quiet hum as air leaves, then breathe normally.' :
    name === 'Diaphragmatic Breathing' ? 'Rest a hand on the abdomen and notice its movement.' :
    name === 'Pursed Lip Breathing' ? 'Let air leave gently between softly pursed lips, without pushing.' :
    name === 'Three-Part Breath' ? 'Notice movement around the belly, side ribs and chest over several natural breaths.' :
    'Notice whether the air feels different as it enters and leaves your nose.',
    'Let go of the exercise and rest. Stop if you feel light-headed.',
  ];
  if (difficulty === 'Advanced') return [
    'This is a study entry. Learn the full movement in person with a qualified teacher.',
    'For this preview, stay comfortably seated with your feet on the floor.',
    'Notice the support under your feet and let your breathing settle. Skip the full pose.',
    'Ask your teacher about the setup, safe exit and any adjustments you need before trying it.',
  ];
  if (name === 'Neck Rolls') return [neutral, 'Use a tiny nod in place of a full neck circle.', 'Return to eye level, then make a small turn each way.', 'Face forward and soften the shoulders.'];
  return [
    'Use a clear, stable surface. Start only if you already know how to enter and leave ' + name + '.',
    practiceNote(name) ?? 'Move into the familiar setup for ' + name + ' slowly. Pause at the first easy range.',
    'Notice the ' + base.areas.join(' and ').toLowerCase() + '. Keep breathing easily and release if there is strain.',
    'Reverse the entry with control. Rest before changing sides where appropriate.',
  ];
}

function singles(): Exercise[] {
  const result: Exercise[] = [];
  const ids = new Set<string>();
  for (const {category, subcategory, exercises} of exerciseGroups) {
    for (const base of exercises) {
      const id = slugify(base.name);
      if (ids.has(id)) continue;
      ids.add(id);
      const difficulty = level(base, category);
      const duration = category === 'Meditation' ? 300 : category === 'Movement Break' ? 60 : 120;
      const guided = difficulty === 'Advanced';
      const isBreath = category === 'Breathing';
      const name = base.name;
      const steps = singleSteps(base, category, difficulty);
      const movementPhases: MovementPhase[] = ['START','MOVE','HOLD','RETURN'];
      const animationSequence: AnimationStep[] = steps.map((description, i) => ({
        phase: movementPhases[i], description, duration: duration / 4,
      }));
      const body = base.areas.join(', ').toLowerCase();
      const instructions = isBreath
        ? 'Gentle breath awareness in place of the full ' + name + ' technique. Skip any forceful breathing or breath holds. Learn formal techniques in person.'
        : guided ? name + ' involves the ' + body + '. This is a seated awareness alternative. The full movement requires qualified instruction.'
        : category === 'Meditation' ? 'Practise ' + name.toLowerCase() + ' in a quiet place where it is safe to pause.'
        : 'Use this as a reminder for ' + name + ' if you have learned it with a teacher. Focus on the ' + body + '. The time includes setup and rest, not a required hold.';
      result.push({
        id, name, category, subcategory: guided ? 'Teacher-led · preview only' : subcategory,
        difficulty, duration, targetAreas: base.areas, goals: base.goals,
        equipment: /wall/i.test(name) ? ['Wall'] : /block/i.test(name) ? ['Block'] :
          /strap/i.test(name) ? ['Strap'] : /bolster/i.test(name) ? ['Bolster'] :
          /foam roller/i.test(name) ? ['Foam roller'] : /step-up/i.test(name) ? ['Stable step'] : ['None'],
        instructions, steps, breathing,
        benefits: [category === 'Meditation' || isBreath ? 'Attention to present sensations' : 'Awareness of the ' + body, 'Practice at an individual pace'],
        commonMistakes: mistakeMap[category],
        beginnerModification: guided ? 'Stay with the supported preview and skip the full technique.' : 'Keep the practice short and rest whenever you need to.',
        advancedProgression: 'Review your technique with a qualified teacher before increasing the challenge.',
        relatedExercises: [],
        tags: [category, subcategory, difficulty, ...base.goals, ...base.areas, ...base.primitives, ...(base.sanskrit ? [base.sanskrit] : [])],
        safetyNotes: safety, movementPhases, movementType: base.primitives, jointsInvolved: base.joints, animationSequence,
        formCues: guided ? [{cue:'Stay in the seated preview.'}, {cue:'Keep breathing easily.'}] : formCueMap[category],
        primitives: base.primitives,
      });
    }
  }
  return result;
}

const singleExercises = singles();
const sequences = guidedExercises();
export const baseExerciseCount = singleExercises.length;
export const guidedExerciseCount = sequences.length;
export const exercises = singleExercises.concat(sequences);
export const exerciseCount = exercises.length;

// Find neighbours by station/category and target, never via nested full-library scans.
const buckets = new Map<string, Exercise[]>();
for (const exercise of exercises) {
  const key = exercise.subcategory + '/' + exercise.targetAreas[0];
  let group = buckets.get(key);
  if (!group) buckets.set(key, group = []);
  group.push(exercise);
}
for (const group of buckets.values()) {
  for (let i = 0; i < group.length; i++) {
    const related = group[i].relatedExercises;
    for (let n = 1; n < group.length && n <= 6; n++) related.push(group[(i + n) % group.length].id);
  }
}
