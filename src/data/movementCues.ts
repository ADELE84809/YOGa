// Original movement prompts. Each group begins and ends at one support position.
// Background reading on gradual progression and supported movements:
// https://www.nhs.uk/live-well/exercise/sitting-exercises/
// https://www.nhs.uk/live-well/exercise/strength-exercises/
// https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety
import type { BodyRegion, ExerciseCategory, Goal } from './types';

interface Station {
  name: string;
  category: ExerciseCategory;
  setup: string;
  transition: string;
  finish: string;
  equipment: string[];
  goals: Goal[];
  cue: string;
  movements: string;
}

export interface Prompt {
  title: string;
  area: BodyRegion;
  cue: string;
}

export function parseMovements(station: Station): Prompt[] {
  return station.movements.split('\n').map(line => {
    const [area, title, cue] = line.split('|');
    return {area: area as BodyRegion, title, cue};
  });
}

export const stations: Station[] = [
  {
    name: 'Chair',
    category: 'Movement Break',
    equipment: ['Stable chair'],
    goals: ['Mobility', 'Focus'],
    setup: 'Sit on a sturdy chair without wheels. Rest both feet on the ground and the hands on your thighs.',
    transition: 'Return both feet to the floor and rest your hands in your lap.',
    finish: 'Settle back against the chair and let your hands and feet rest.',
    cue: 'Leave space on both sides of the chair. Keep your weight on the seat.',
    movements: `Ankles|Heel lifts|Lift both heels and lower slowly, keeping the toes in contact.
Feet|Toe fans|Spread the toes, relax them and feel the soles widen.
Feet|Big toe press|Press the big toes down lightly while relaxing the smaller toes.
Feet|Arch draw|Shorten each foot slightly by drawing the ball toward the heel without curling the toes.
Ankles|Toe lifts|Rest the heels and lift the front of each foot in turn.
Ankles|Ankle alphabet|Float one heel and trace three letters with your toes. Change feet.
Ankles|Foot pumps|Reach one heel forward and alternate pointing the foot and drawing the toes back. Switch sides.
Calves|Heel walks|Move both heels forward in tiny steps and walk back.
Feet|Side taps|Tap one foot beside the chair and return before changing sides.
Thighs|Knee extensions|Straighten one knee comfortably, then lower and switch legs.
Thighs|Thigh press|Press both feet down as though about to stand, then soften without leaving the chair.
Hips|Low march|Lift one foot just clear of the floor and replace it softly. Alternate.
Hips|Hip openings|Step one foot out, letting the knee follow, then bring it back. Switch sides.
Hips|Knee circles|Support a thigh with your hands and guide the bent knee in a small circle. Change legs.
Hips|Foot slides|Slide a foot beneath the chair and back to neutral. Alternate legs.
Glutes|Seat squeeze|Lightly tighten both buttocks, then relax against the seat.
Hips|Pelvic rocks|Roll a little forward and back over your sitting bones.
Hips|Side weight shifts|Transfer a little weight between sitting bones, keeping both on the seat.
Core|Upright hinge|Lead with the chest as you tilt forward from the hips and sit tall again.
Core|Diagonal reach|Reach toward the outside of the opposite thigh and return upright. Alternate.
Core|Palm to thigh|Press one palm gently into the same thigh while the thigh resists. Switch.
Core|Opposite march|Raise one knee slightly while reaching the opposite hand forward. Alternate.
Upper Back|Seated wave|Round your upper back gently, then broaden the collarbones.
Upper Back|Chair turns|Cross the arms loosely over the chest and turn the ribs a little each way.
Core|Side arc|Slide one hand toward the floor without leaving the chair. Return and change sides.
Chest|Rib expansion|Place your palms on your side ribs and notice their movement as you breathe.
Chest|Open palms|Turn the palms forward beside the hips and open the collarbones, then release.
Upper Back|Self embrace|Wrap the arms around your upper back and release. Swap the top arm.
Upper Back|Elbow rows|Draw both elbows back past the waist and release without arching.
Shoulders|Shoulder clocks|Glide the shoulders up, back, down and forward in a small circle.
Shoulders|Alternating shrugs|Lift one shoulder slightly, let it settle, then change shoulders.
Shoulders|Wall-free slides|Raise bent elbows into a W. Slide the hands upward a little and return.
Shoulders|Front arm lift|With thumbs up, reach both arms forward to a comfortable height and lower.
Shoulders|Wing lift|Lift the arms out to the sides below shoulder level and float them down.
Shoulders|Elbow circles|Touch fingertips to shoulders and draw small circles with the elbows.
Shoulders|Cross-body sweep|Sweep one arm across the chest and open it again. Alternate.
Shoulders|Cactus rotation|Keep elbows by the waist and turn the forearms outward, then inward.
Arms|Biceps curls|Turn palms up and bend the elbows before slowly extending.
Arms|Forward press|Press palms forward from the chest as if moving a box and draw them back.
Arms|Air swimming|Trace a small breaststroke with both hands below shoulder height.
Arms|Forearm rolls|Rest elbows at the ribs and turn palms alternately up and down.
Arms|Elbow reach|Reach one elbow gently toward the opposite knee without collapsing the chest. Alternate.
Chest|Prayer press|Bring palms together in front of the chest, press lightly and release.
Wrists|Wrist waves|Rest forearms on thighs and tilt hands up and down.
Wrists|Wrist circles|Make loose fists and circle each wrist in both directions.
Wrists|Hand windscreen wipers|Rest the forearms on your lap and sweep hands side to side at the wrists.
Hands|Finger ladder|Touch each fingertip to the thumb in order, then reverse.
Hands|Piano taps|Tap each fingertip against the thigh independently, one at a time.
Hands|Finger fans|Spread fingers wide and draw them together gently.
Hands|Hook curls|Curl only the middle and end finger joints into a hook and release.
Hands|Palm opening|Close a loose fist and unfold one finger at a time.
Hands|Thumb compass|Draw slow circles with the thumbs while other fingers relax.
Neck|Small nods|Nod as if saying a quiet yes and return to eye level.
Neck|Horizon turns|Turn your head slightly toward one shoulder and back. Repeat to the other side.
Neck|Ear tilts|Let one ear move a little toward its shoulder without lifting the shoulder. Alternate.
Head|Jaw release|Rest the tongue gently and let the teeth separate. Relax the jaw.
Head|Near and far focus|Shift your gaze between a fingertip at arm’s length and a point across the room.
Core|Seat grounding|Notice the pressure at the feet and seat, then grow comfortably tall without stiffening.`,
  },
  {
    name: 'Standing',
    category: 'Mobility',
    equipment: ['Fixed counter'],
    goals: ['Balance', 'Mobility'],
    setup: 'Stand on a clear, non-slip floor beside a fixed counter with feet hip-width apart. Keep a hand on the counter.',
    transition: 'Plant both feet under your hips, keeping the counter within easy reach.',
    finish: 'Stand evenly on both feet with support until you feel steady.',
    cue: 'Stay supported. When changing hands, place the new hand before releasing the other.',
    movements: `Feet|Tripod balance|Spread your weight across the heel, big toe base and little toe base on each foot.
Ankles|Ankle sway|Rock slightly toward the toes and return, keeping both heels down.
Calves|Double heel rise|Lift your heels a little, then lower them evenly.
Ankles|Forefoot lift|Keep both heels down and raise the fronts of the feet slightly.
Calves|Pedal steps|Bend one knee and lift that heel while keeping the other heel down. Alternate.
Feet|Heel digs|Tap one heel forward with toes lifted, then return and switch sides.
Feet|Toe points|Reach one foot forward, touch the toes down and return. Alternate.
Ankles|Clock taps|Tap forward, sideways and behind with one foot, returning between taps. Switch.
Hips|Lateral taps|Touch one foot out to the side and return it under the hip. Alternate.
Hips|Back taps|Tap the toes just behind you without leaning forward. Change feet.
Hips|Diagonal taps|Step a foot slightly forward and out, then return it. Alternate.
Hips|Marching steps|Raise one foot a few centimetres and set it down gently. Repeat on the other side.
Thighs|Heel curls|Bend one knee to draw the heel back, keeping thighs parallel. Alternate.
Hips|Side leg raise|Take one leg a little out to the side without tipping the trunk, then return and switch.
Glutes|Hip extension|Move a straight leg just behind you without arching the back. Alternate.
Hips|Knee glide|Lift a bent knee slightly, move it outward a little, then centre and lower. Alternate.
Thighs|Mini squats|Send your hips a little back, bend the knees over the toes and rise.
Thighs|Split stance dips|Place one foot slightly behind the other, soften both knees and straighten. Switch lead foot.
Thighs|Wide knee bends|Step out comfortably, turn toes slightly outward and bend in line with toes. Rise and reset.
Hips|Side transfers|Shift a little weight over one bent knee, then centre and change sides.
Glutes|Hip hinge|Tip forward slightly from the hips with soft knees and a long back. Stand tall.
Glutes|Glute setting|Tighten the buttocks lightly while keeping the ribs relaxed, then release.
Hips|Hip clocks|Trace a small circle with the hips over grounded feet. Reverse.
Core|Pelvis tuck|Draw the belt line slightly upward and release to neutral without leaning back.
Hips|Short stride rocks|Use a short staggered stance and rock a little toward the front foot and back. Change legs.
Calves|Calf lengthening|Step one foot back, lower its heel and slightly bend the front knee. Return and switch.
Thighs|Hamstring hinge|Extend a heel just forward and tilt the hips back until the thigh gently lengthens. Switch.
Feet|Narrow stance|Bring feet a little closer while keeping a hand on support. Pause and step out again.
Feet|Offset stance|Place one heel a short distance ahead of the other toes, feet still apart. Return and swap.
Feet|Step together|Take a small side step, bring the other foot halfway in and reverse.
Hips|Out and in steps|Open your stance one foot at a time, then walk the feet back beneath the hips.
Ankles|Toe tracing|Draw a small circle on the floor with one toe without shifting the trunk. Switch feet.
Core|Standing mountain|Stand evenly over your feet with knees soft and reach the crown upward. Relax.
Core|Side lengthening|Slide your free hand down the outside thigh, then rise. Change sides.
Upper Back|Rib turns|With hips forward, turn your upper chest slightly to either side and return to centre.
Upper Back|Standing curl|Let the upper back widen and the shoulders come forward. Uncurl to upright.
Chest|Chest lift|Keep the lower ribs quiet while lifting the breastbone slightly and releasing.
Shoulders|One arm arc|Sweep your free arm sideways and upward within easy reach, then lower. Switch arms.
Shoulders|Low pendulum|Tip forward a little with support. Let one relaxed arm swing gently, then stand and switch.
Arms|High shelf reach|Reach one hand toward an imaginary shelf, keeping heels grounded. Lower and switch.
Shoulders|Diagonal pull|Reach one hand diagonally forward and draw it toward the same hip. Switch.
Arms|Triceps sweep|Keep an elbow close to the waist and straighten that arm behind you. Release and change arms.
Upper Back|Scapular glide|Slide the free shoulder blade toward the spine and away again. Change sides.
Shoulders|Hand to shoulder|Touch the opposite shoulder lightly with your free hand, then lower and switch.
Arms|Painter circles|Trace a small circle in front with a relaxed palm. Reverse and switch arms.
Arms|Low figure eight|Trace a sideways eight at waist height with your free hand. Switch.
Shoulders|External rotation|Keep an elbow tucked and turn the forearm away from the body. Reset and swap arms.
Core|Cross-body tap|Touch a hand to the opposite hip and return it to your side. Alternate.
Shoulders|Counter reach|Rest hands on the counter and step slightly back. Tip hips back gently and return.
Chest|Counter push|Place palms on the stable counter, take a small step back, bend the elbows slightly and press away.
Arms|Counter press-down|Press palms down gently on the counter without lifting your feet. Release.
Upper Back|Counter shoulder push|With hands supported and elbows soft, widen the shoulder blades and relax.
Core|Counter weight transfer|With palms on the counter, shift a little pressure from hand to hand.
Wrists|Palm rock|With hands supported, gently transfer pressure from heels of hands toward fingers and back.
Feet|Supported stop and start|Walk in place for two steps, pause on both feet, then repeat with the other foot leading.`,
  },
  {
    name: 'Supine',
    category: 'Recovery',
    equipment: ['Mat'],
    goals: ['Recovery', 'Mobility'],
    setup: 'Lie comfortably on your back on a mat with knees bent, feet flat, arms by your sides and head supported.',
    transition: 'Return to bent knees, feet on the mat and arms resting by your sides.',
    finish: 'Rest on your back. When ready, roll to one side and use your arms to help you sit up slowly.',
    cue: 'Keep the neck comfortable. Choose a seated session instead if lying on your back is uncomfortable.',
    movements: `Core|Resting scan|Notice where the head, shoulder blades, pelvis and heels meet the mat without forcing contact.
Chest|Rib breathing|Set your hands along your side ribs and feel the movement under your fingers.
Core|Gentle bracing|Lightly firm your abdomen as though preparing to laugh, breathe easily and release.
Core|Pelvic tilt|Roll your belt line slightly toward the ribs and let it return.
Core|Pelvic clock|Trace a tiny circle with the back of your pelvis on the mat. Reverse.
Hips|Knee sways|Let the knees travel together a short distance sideways and back. Change direction.
Hips|Bent knee opening|Ease one knee outward, keeping the other upright. Return and alternate.
Hips|Butterfly opening|Let both knees drift apart a little under control and draw them back together.
Hips|Hip fold|Support one thigh with your hands. Guide it gently toward your chest and lower. Alternate.
Glutes|Glute squeeze|Lightly tighten both buttocks without lifting the pelvis and let go.
Glutes|Low bridge|Press the feet down, raise the hips slightly and lower smoothly. Keep weight off the neck.
Glutes|Heel drag|Gently draw the heels toward the hips without moving them. Relax.
Thighs|Knee press|Put your palms between the knees, press inward lightly and relax.
Thighs|Outer thigh press|Rest hands on the outside of the knees and press gently out into them. Release.
Hips|Heel slide|Slide one heel away without rocking the pelvis. Bring it back and alternate.
Thighs|Knee unroll|Support one thigh behind the knee, straighten the knee a little and bend again. Switch.
Thighs|Quad setting|Slide one leg straight, gently firm the front thigh, relax and bend the knee. Change legs.
Hips|Heel hover|Lift one foot just clear of the mat and return it quietly. Switch sides.
Core|Opposite press|Meet one thigh with the opposite palm and press lightly in both directions. Release and switch.
Core|Diagonal slide|Slide one heel away while the opposite arm reaches along the mat overhead only as far as comfortable. Return and switch.
Core|Side reach|Slide one hand toward the same heel without lifting the head, then return and alternate.
Ankles|Ankle pump|With one leg resting long, gently point and flex the foot. Return and change sides.
Ankles|Ankle circles|Slide one leg long. Circle that foot slowly in each direction, then reset and switch.
Calves|Heel raises|Lift both heels off the mat while keeping toes grounded. Lower slowly.
Feet|Foot domes|Leave the toes relaxed while drawing the ball of each foot a little closer to the heel. Release.
Feet|Toe spread|Lift and separate the toes, setting them back down gently.
Feet|Sole contact|Press both feet evenly into the mat, ease off and notice the pressure change.
Shoulders|Ceiling punches|Point hands toward the ceiling and lift one shoulder blade slightly. Lower and alternate.
Shoulders|Arm pendulum|Point one arm upward and trace a small circle in the air. Reverse and switch arms.
Shoulders|Arm arcs|Sweep the arms up toward the ceiling then a little overhead without arching. Reverse.
Shoulders|Snow angels|Slide both arms along the mat out to the sides and back toward the hips.
Chest|Book opening|Bring palms together above the chest. Open arms partway to the sides and return slowly.
Chest|Arm crossover|Cross the arms in a loose hug, then unfold. Swap which arm passes on top.
Shoulders|Cactus slides|Bend elbows into a relaxed W. Slide arms a little upward along the mat and return.
Shoulders|Forearm gates|Rest elbows beside the waist with hands up. Rotate forearms outward slightly, then back up.
Upper Back|Elbow press|With elbows tucked, gently press them into the mat, then release.
Upper Back|Shoulder settling|Glide both shoulders toward the ears then let them settle away.
Upper Back|Blade squeeze|Draw the shoulder blades slightly toward each other while keeping the ribs relaxed. Release.
Arms|Elbow bends|Rest the upper arms on the mat and bring the hands toward the shoulders. Lower.
Arms|Ceiling extension|Support one upper arm pointing up with the other hand. Bend and straighten that elbow. Switch.
Arms|Palm press|Bring palms together over the chest and press gently for a moment, then ease off.
Wrists|Wrist flexion|With elbows resting and forearms lifted, tip fingertips toward and away from the face.
Hands|Fist release|Make a loose fist in each hand, then let the fingers unfurl against the mat.
Neck|Chin glide|With the head supported, nod very slightly and return to neutral.
Neck|Head turns|Keeping the head supported, turn slightly to one side then back through centre. Alternate.
Head|Eye tracking|Without moving your head, let your eyes follow a fingertip moving slowly from side to side.
Head|Face relaxation|Soften the forehead, release the lips and let the jaw hang easily.`,
  },
  {
    name: 'Tabletop',
    category: 'Core',
    equipment: ['Mat'],
    goals: ['Core Stability', 'Mobility'],
    setup: 'On a padded mat, line hands up below shoulders and knees below hips. Keep a comfortable spine and gaze down.',
    transition: 'Return both palms and both knees to the mat. Rest as needed.',
    finish: 'Bring the hips toward the heels only as far as comfortable, unload your hands and rest.',
    cue: 'Choose another position if loading your wrists or knees is uncomfortable.',
    movements: `Core|Tabletop check|Press the floor away gently and find a comfortable line from head to hips.
Wrists|Palm pressure|Spread your fingers and distribute weight evenly across both hands. Unload by rocking back.
Shoulders|Front rock|Ease the chest just forward over your hands and return to centre.
Hips|Hip rock|Glide hips a short distance toward the heels, then come forward over the knees.
Hips|Side rock|Move your hips slightly toward one knee, then return through centre. Alternate.
Hips|Hip circle|Draw a small horizontal circle over the knees with the hips. Change direction.
Core|Tail tuck|Tip the tailbone slightly down and release the pelvis back to neutral.
Upper Back|Cat curve|Gently round the back toward the ceiling and return to a long spine.
Upper Back|Chest glide|Draw the breastbone forward slightly without tipping the head back. Release.
Shoulders|Blade spread|With elbows soft, let the shoulder blades glide apart as you press into the mat. Ease off.
Shoulders|Hand walk|Walk both hands one small step forward and back, keeping weight centred over the knees.
Arms|Forward slide|Slide one hand ahead along the mat, then back under the shoulder. Alternate.
Arms|Side slide|Slide one hand a little to the side and back while keeping your shoulders level. Alternate.
Shoulders|Hand hover|Transfer a little weight to one hand, float the other palm briefly and replace. Switch.
Shoulders|Opposite wrist tap|Tap the other wrist with one hand, replace it, then change sides.
Upper Back|Threaded reach|Slide a hand between the opposite hand and knee without lowering the head. Return and switch.
Shoulders|Elbow row|Draw one elbow close past the ribs, then replace the palm. Switch.
Upper Back|Small wing turn|Rest one hand on the side ribs and turn that elbow out a little. Reset and change sides.
Core|Diagonal rock|Shift a little weight diagonally toward one palm, then sit back to centre. Alternate.
Glutes|Toe slide|Slide one foot straight back with toes on the mat and return to both knees. Alternate.
Hips|Toe arc|Straighten a leg behind you with toes down, trace a small arc outward and back. Reset and switch.
Calves|Heel reach|Extend a leg behind, tuck its toes and reach the heel back slightly. Return and alternate.
Glutes|Low leg lift|Slide a foot straight behind, float it a little without arching, then lower and reset. Switch.
Glutes|Bent leg lift|Lift one bent knee slightly behind you without tilting the pelvis. Return and alternate.
Hips|Knee opening|Lift one bent knee a little sideways, keeping hips level. Lower and change legs.
Hips|Knee slide|Slide one knee a short way toward the same wrist, return and switch.
Core|Diagonal extension|Slide one hand forward and the opposite foot back, keeping both touching the mat. Return and swap.
Core|Side gaze|Turn gently to look toward one hip, return to centre and repeat on the other side.
Feet|Toe tuck|Curl the toes under briefly without sitting on the heels, then lay the tops of the feet down.
Neck|Head alignment|Lengthen the back of the neck by making a very small nod. Let the head return in line with the spine.`,
  },
];
