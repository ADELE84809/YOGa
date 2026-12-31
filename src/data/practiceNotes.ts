// Reminders for already familiar movements. More specialised poses should be
// learned with a teacher. Avoid suggesting the same range or load to everyone.
const notes: [RegExp, string][] = [
  [/mountain pose|standing alignment check/i, 'Plant both feet about hip-width apart, soften the knees and let the crown of the head rise. Keep the shoulders easy.'],
  [/downward dog|down dog/i, 'In your familiar inverted V, press the palms evenly, lift through the hips and keep both knees as bent as needed. The heels may stay lifted.'],
  [/warrior iii|airplane pose|single-leg deadlift/i, 'Use a wall or fixed counter for support. Hinge forward only a little and extend the other foot back along the floor. Keep the pelvis level.'],
  [/warrior ii|peaceful warrior|reverse warrior|extended side angle/i, 'Use a short, wide stance with the front knee tracking the toes. Keep the rear foot grounded and the front knee comfortably bent.'],
  [/warrior i|lunge|split squat|pyramid pose/i, 'Shorten your stride and widen the distance between your feet from side to side. Keep the front knee in line with the toes and use stable support.'],
  [/tree pose|standing tree/i, 'Use a wall for support. Keep the lifted toes touching down and rest that heel against the inner ankle. Avoid pressure on the side of the knee.'],
  [/triangle/i, 'Keep both legs soft. Tilt from the hip and let the lower hand rest on a high block instead of reaching for the floor.'],
  [/chair pose|chair with|squat|goddess pose|goddess with/i, 'Keep feet flat and bend the knees in line with the toes. Send the hips back a little and rise before your heels lift.'],
  [/prone cobra|cobra pose|cobra low|cobra high|cobra with|sphinx/i, 'From a supported front-lying position, reach the chest a little forward. Keep the elbows soft and the neck long. Avoid pushing into a higher arch.'],
  [/child pose|kneeling forward bend/i, 'Pad the knees, keep them a comfortable distance apart and move the hips back only as far as is easy. Rest the torso on a cushion if helpful.'],
  [/cat-cow|spinal wave/i, 'Gently round the upper back, return to a long spine and allow only a small opening through the front of the chest. Keep the head moving with the spine.'],
  [/seated forward|seated angle|standing forward|standing hinge|forward fold|hamstring sweep|halfway lift/i, 'Keep your knees soft. Fold only a little from the hips and use your hands for support. Let the head follow the trunk.'],
  [/^(bridge|glute bridge|supported bridge)/i, 'Keep the pressure even through both feet. Let the shoulder blades support the upper body and keep the head still, with no weight on the neck.'],
  [/side plank/i, 'Start with the lower knee supported. Stack the shoulder above its support and keep both sides of the waist long.'],
  [/plank|push-up|shoulder taps/i, 'Use the knees or a stable elevated surface for a lighter load. Keep the trunk steady and stop before the hips sink.'],
  [/seated twist|spinal twist|standing twist|thoracic rotation|t-spine rotation|goddess twist/i, 'Keep the pelvis steady and turn the ribs a short distance. Avoid using the arms as levers to force the turn.'],
  [/standing march|step-up|leg extension|standing knee to|standing leg/i, 'Hold a fixed support. Shift weight to one foot before unweighting the other. Keep the standing knee soft and the torso upright.'],
  [/bird dog|quadruped opposite/i, 'Practise the reach with the moving foot touching the ground. Keep the hips level as you draw the foot back.'],
  [/quadruped|thread the needle/i, 'Pad the knees and distribute pressure across the supporting hand or hands. Move only as far as the wrists and knees remain comfortable.'],
  [/shoulder circles|shoulder roll|arm circles|shrug release/i, 'Relax the fingers and trace small circles that feel easy in both directions. Let the shoulders settle afterwards.'],
  [/wall angels|wall slide|scapular slides/i, 'Keep the ribs quiet as your arms slide upward a few centimetres. Stop before the back arches or shoulders lift.'],
  [/chin tuck|cervical nod|neck retraction|neck stretch|neck release/i, 'Keep the head supported or balanced over the shoulders. Make the motion very small and avoid pulling with the hands.'],
  [/calf raises|calf wall stretch|ankle circles|hip circles/i, 'Keep a steady point of support. Move slowly, keeping the motion small and controlled without bouncing.'],
  [/rest pose|gentle knee hug|knees to chest|wind-relieving pose/i, 'Keep the back of the head resting comfortably. Support the thighs and let the hips and knees bend only as far as feels easy.'],
  [/shoulder blade squeeze|prone w-raise/i, 'Keep the neck long. Let the shoulder blades glide gently toward each other without pinching or lifting the ribs.'],
  [/pigeon|figure-4|figure four|firelog/i, 'Support the hips and avoid pressing down on the bent leg. Skip this practice if you notice a pulling sensation at the knee.'],
  [/standing side|side bend|side lean/i, 'Keep a steady base and lengthen the side of the waist. Ease back to centre before moving to the other side.'],
  [/staff pose|easy pose|hero pose|seated/i, 'Support the seat with a folded blanket if needed. Keep weight on both sitting bones and let your knees rest where they feel comfortable.'],
  [/flow|salutation/i, 'Rehearse the entry and exit of each familiar posture separately. Pause in a stable position between movements whenever needed.'],
  [/supine|reclined|legs up/i, 'Use support beneath the head and rest the arms on the mat. Move slowly enough to keep the neck and jaw at ease.'],
];

export function practiceNote(name: string) {
  return notes.find(([pattern]) => pattern.test(name))?.[1];
}
