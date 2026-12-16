// Program, Form Cues, Low-FODMAP Onion & Garlic Swaps, and High-Protein Recipes

window.APP_DATA = {
  STARTER_WEIGHTS_KG: {
    squat: 40,
    deadlift: 60,
    cleanpress: 30
  },

  PROGRAM_DAYS: {
    A: {
      code: "SESSION 1",
      title: "Squat, Clean & Press + EMOM Engine",
      focus: "Session 1 of 2 weekly workouts — re-grooving squat depth, crisp bar path on the clean & strict overhead lockout.",
      warmup: [
        "3 min brisk row, bike, or skipping to raise core temp",
        "90/90 Hip Switches × 6/side + World's Greatest Stretch × 4/side",
        "Empty-bar Good Mornings × 8, Front-Rack Elbows-Up Stretch × 20s, Goblet Squat Pry × 5"
      ],
      exercises: [
        {
          id: "squat_a",
          liftKey: "squat",
          animKey: "back_squat",
          name: "Back Squat",
          sets: 3,
          reps: 5,
          multiplier: 1.0,
          cue: "3-second controlled descent, big belly brace, drive mid-foot through the floor.",
          restSec: 150
        },
        {
          id: "cleanpress_a",
          liftKey: "cleanpress",
          animKey: "clean_and_press",
          name: "Barbell Clean & Press",
          sets: 4,
          reps: 3,
          multiplier: 1.0,
          cue: "1 power clean from mid-shin to firm front rack, reset breath, then 1 strict press per rep.",
          restSec: 120
        },
        {
          id: "row_a",
          liftKey: null,
          fixedKg: 24,
          animKey: "pendlay_row",
          name: "Pendlay or Dumbbell Row (Postural Balance)",
          sets: 3,
          reps: 8,
          multiplier: 1.0,
          cue: "Keep torso quiet and pull elbows back to lock shoulders down for healthier presses.",
          restSec: 90
        }
      ],
      conditioning: {
        title: "10-Minute EMOM Conditioning",
        preset: "emom:10",
        animKey: "kettlebell_swing",
        prescription: "Odd minutes: 10 Kettlebell Swings (crisp hip snap) · Even minutes: 6–8 Burpees or 35s Assault Bike / Row sprint.",
        target: "Move smoothly at ~75–80% effort; you should finish each minute with 20+ seconds to recover."
      }
    },

    B: {
      code: "SESSION 2",
      title: "Deadlift, Squat & Press Power + AMRAP",
      focus: "Session 2 of 2 weekly workouts — rebuilding posterior chain tension, 2nd weekly squat/press touch & aerobic-power engine.",
      warmup: [
        "3 min easy bike/erg or brisk incline walk",
        "Cat-Cow × 8 + Band Pull-Aparts × 15 + Glute Bridges × 10",
        "Dowel / Empty-Bar Hip Hinge × 10 + 3×3 Hang Muscle Cleans (empty bar)"
      ],
      exercises: [
        {
          id: "deadlift_b",
          liftKey: "deadlift",
          animKey: "deadlift",
          name: "Conventional Deadlift",
          sets: 3,
          reps: 5,
          multiplier: 1.0,
          cue: "Pull slack out of the bar until plates click, lats in back pockets, push the floor away.",
          restSec: 180
        },
        {
          id: "tempo_squat_b",
          liftKey: "squat",
          animKey: "paused_squat",
          name: "Paused Back Squat (Technique Builder)",
          sets: 3,
          reps: 5,
          multiplier: 0.8,
          cue: "80% of working squat. 2-second pause in the hole without losing tightness — reinforces Session 1 squat.",
          restSec: 120
        },
        {
          id: "pushpress_b",
          liftKey: "cleanpress",
          animKey: "hang_clean_push_press",
          name: "Hang Clean + Push Press Complex",
          sets: 3,
          reps: 4,
          multiplier: 0.9,
          cue: "90% of Clean & Press. Clean from above the knee, then quick hip dip-and-drive overhead.",
          restSec: 120
        },
        {
          id: "rdl_b",
          liftKey: "deadlift",
          animKey: "rdl",
          name: "Romanian Deadlift (RDL)",
          sets: 2,
          reps: 8,
          multiplier: 0.7,
          cue: "70% of Deadlift. Soft knee bend, push hips straight back until hamstring stretch, snap tall.",
          restSec: 90
        }
      ],
      conditioning: {
        title: "12-Minute Aerobic-Power AMRAP",
        preset: "rest:120",
        animKey: "air_squat_pushup",
        prescription: "As many steady rounds as possible in 12 min: 200m Run/Row (or 40s High-Knees) · 10 Push-Ups · 12 Air Squats · 20m Heavy Farmer's Carry.",
        target: "Nasal-to-controlled breathing pace. Builds work capacity without trashing recovery before next week."
      }
    }
  },

  EXERCISE_ANIMATIONS: {
    back_squat: {
      title: "Back Squat",
      badge: "Squat Pattern",
      equipment: "Barbell on upper back (traps)",
      cycleMs: 3600,
      propType: "barbell",
      cues: [
        "Set bar across upper traps and pull elbows slightly down to lock upper back.",
        "Inhale 360° into your belly and break hips and knees together.",
        "Descend under control until hip crease reaches parallel (or just below).",
        "Drive through mid-foot, keeping chest and hips rising together."
      ],
      frames: [
        { t: 0.0, label: "1. Brace & Unrack", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] },
        { t: 0.35, label: "2. Controlled Descent", ankle: [170, 198], knee: [195, 160], hip: [148, 134], shoulder: [166, 86], head: [173, 66], elbow: [152, 102], hand: [160, 84], bar: [160, 82] },
        { t: 0.55, label: "3. Parallel Depth", ankle: [170, 198], knee: [204, 164], hip: [140, 154], shoulder: [166, 106], head: [174, 86], elbow: [150, 122], hand: [160, 104], bar: [160, 102] },
        { t: 0.85, label: "4. Drive Up Tall", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] },
        { t: 1.0, label: "1. Brace & Reset", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] }
      ]
    },

    paused_squat: {
      title: "Paused Back Squat",
      badge: "Squat Technique",
      equipment: "Barbell (80% load · 2s bottom hold)",
      cycleMs: 4400,
      propType: "barbell",
      cues: [
        "Lower under control for 2–3 seconds to full parallel depth.",
        "Hold the bottom position for a full 2-second count while staying braced (don't relax into ligaments).",
        "Explode smoothly up out of the hole without your hips shooting backward."
      ],
      frames: [
        { t: 0.0, label: "1. Tall Brace", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] },
        { t: 0.28, label: "2. Controlled Descent", ankle: [170, 198], knee: [204, 164], hip: [140, 154], shoulder: [166, 106], head: [174, 86], elbow: [150, 122], hand: [160, 104], bar: [160, 102] },
        { t: 0.62, label: "3. PAUSE 2s (Stay Tight)", ankle: [170, 198], knee: [204, 164], hip: [140, 154], shoulder: [166, 106], head: [174, 86], elbow: [150, 122], hand: [160, 104], bar: [160, 102] },
        { t: 0.88, label: "4. Explosive Drive", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] },
        { t: 1.0, label: "1. Reset", ankle: [170, 198], knee: [173, 152], hip: [167, 108], shoulder: [171, 58], head: [175, 38], elbow: [158, 76], hand: [165, 58], bar: [165, 56] }
      ]
    },

    clean_and_press: {
      title: "Barbell Clean & Press",
      badge: "Full-Body Power",
      equipment: "Barbell (Mid-shin → Front Rack → Overhead)",
      cycleMs: 5200,
      propType: "barbell",
      cues: [
        "Set up over mid-foot with flat back; sweep bar close up shins and thighs.",
        "Extend hips violently (jump & shrug) and snap elbows quickly under into front rack.",
        "Reset breath, squeeze glutes, tuck chin back and press straight overhead.",
        "Lock out with biceps by ears, then lower under control."
      ],
      frames: [
        { t: 0.0, label: "1. Mid-Shin Setup", ankle: [170, 198], knee: [188, 160], hip: [146, 134], shoulder: [182, 98], head: [194, 82], elbow: [184, 132], hand: [184, 164], bar: [184, 168] },
        { t: 0.22, label: "2. Triple Extension Pull", ankle: [170, 196], knee: [174, 150], hip: [172, 104], shoulder: [170, 54], head: [174, 34], elbow: [184, 70], hand: [184, 96], bar: [184, 98] },
        { t: 0.38, label: "3. Fast Front-Rack Catch", ankle: [170, 198], knee: [186, 158], hip: [158, 120], shoulder: [170, 72], head: [174, 52], elbow: [194, 76], hand: [178, 72], bar: [178, 70] },
        { t: 0.54, label: "4. Brace in Rack", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] },
        { t: 0.74, label: "5. Overhead Press Lockout", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 34], hand: [172, 14], bar: [172, 12] },
        { t: 0.88, label: "6. Lower to Rack", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] },
        { t: 1.0, label: "1. Return to Floor", ankle: [170, 198], knee: [188, 160], hip: [146, 134], shoulder: [182, 98], head: [194, 82], elbow: [184, 132], hand: [184, 164], bar: [184, 168] }
      ]
    },

    hang_clean_push_press: {
      title: "Hang Clean + Push Press",
      badge: "Explosive Complex",
      equipment: "Barbell (Knee Hang → Rack → Dip & Drive)",
      cycleMs: 4600,
      propType: "barbell",
      cues: [
        "Hinge hips back so bar rests just above the knees with chest tall.",
        "Snap hips forward, shrug, and punch elbows through into front rack.",
        "Shallow 10cm vertical knee dip (torso upright), then drive legs to launch bar overhead."
      ],
      frames: [
        { t: 0.0, label: "1. Above-Knee Hang", ankle: [170, 198], knee: [182, 156], hip: [148, 122], shoulder: [184, 82], head: [194, 66], elbow: [186, 112], hand: [184, 138], bar: [184, 140] },
        { t: 0.24, label: "2. Hang Clean Catch", ankle: [170, 198], knee: [186, 158], hip: [158, 120], shoulder: [170, 72], head: [174, 52], elbow: [194, 76], hand: [178, 72], bar: [178, 70] },
        { t: 0.44, label: "3. Shallow Knee Dip", ankle: [170, 198], knee: [185, 158], hip: [164, 120], shoulder: [170, 72], head: [174, 52], elbow: [192, 74], hand: [176, 70], bar: [176, 68] },
        { t: 0.68, label: "4. Leg-Driven Push Press", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 34], hand: [172, 14], bar: [172, 12] },
        { t: 0.88, label: "5. Return to Rack", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] },
        { t: 1.0, label: "1. Lower to Hang", ankle: [170, 198], knee: [182, 156], hip: [148, 122], shoulder: [184, 82], head: [194, 66], elbow: [186, 112], hand: [184, 138], bar: [184, 140] }
      ]
    },

    deadlift: {
      title: "Conventional Deadlift",
      badge: "Hinge Pillar",
      equipment: "Barbell from floor (mid-foot)",
      cycleMs: 3800,
      propType: "barbell",
      cues: [
        "Set bar directly over mid-foot (~2.5 cm from shins).",
        "Hinge back, grip just outside shins, pull slack out until plates click.",
        "Push the floor away with your legs, keeping bar brushing shins and thighs.",
        "Stand tall squeezing glutes (don't hyperextend lower back), then hinge down."
      ],
      frames: [
        { t: 0.0, label: "1. Wedge Setup", ankle: [170, 198], knee: [188, 160], hip: [142, 132], shoulder: [182, 98], head: [196, 82], elbow: [184, 134], hand: [184, 168], bar: [184, 172] },
        { t: 0.25, label: "2. Push Floor Away", ankle: [170, 198], knee: [182, 156], hip: [152, 120], shoulder: [178, 80], head: [188, 62], elbow: [180, 114], hand: [180, 142], bar: [180, 144] },
        { t: 0.50, label: "3. Tall Glute Lockout", ankle: [170, 198], knee: [173, 152], hip: [170, 108], shoulder: [171, 58], head: [175, 38], elbow: [174, 86], hand: [176, 116], bar: [178, 118] },
        { t: 0.72, label: "4. Controlled Hinge Down", ankle: [170, 198], knee: [182, 156], hip: [150, 122], shoulder: [178, 82], head: [188, 64], elbow: [180, 114], hand: [180, 144], bar: [180, 146] },
        { t: 1.0, label: "1. Reset on Floor", ankle: [170, 198], knee: [188, 160], hip: [142, 132], shoulder: [182, 98], head: [196, 82], elbow: [184, 134], hand: [184, 168], bar: [184, 172] }
      ]
    },

    rdl: {
      title: "Romanian Deadlift (RDL)",
      badge: "Hamstring & Grip",
      equipment: "Barbell (Top-down hinge)",
      cycleMs: 3600,
      propType: "barbell",
      cues: [
        "Start tall with soft, unlocked knees (about 15° bend — keep this angle fixed).",
        "Push hips straight backward as if closing a car door with your glutes.",
        "Slide bar down thighs until just below kneecaps when hamstrings reach full tension.",
        "Drive hips forward to stand tall."
      ],
      frames: [
        { t: 0.0, label: "1. Tall Start", ankle: [170, 198], knee: [174, 152], hip: [170, 108], shoulder: [171, 58], head: [175, 38], elbow: [174, 86], hand: [176, 116], bar: [178, 118] },
        { t: 0.45, label: "2. Push Hips Back", ankle: [170, 198], knee: [178, 154], hip: [138, 114], shoulder: [182, 88], head: [198, 76], elbow: [182, 118], hand: [182, 148], bar: [182, 150] },
        { t: 0.62, label: "3. Hamstring Stretch", ankle: [170, 198], knee: [178, 154], hip: [136, 116], shoulder: [184, 92], head: [200, 80], elbow: [183, 122], hand: [182, 154], bar: [182, 156] },
        { t: 0.90, label: "4. Snap Hips Forward", ankle: [170, 198], knee: [174, 152], hip: [170, 108], shoulder: [171, 58], head: [175, 38], elbow: [174, 86], hand: [176, 116], bar: [178, 118] },
        { t: 1.0, label: "1. Tall Finish", ankle: [170, 198], knee: [174, 152], hip: [170, 108], shoulder: [171, 58], head: [175, 38], elbow: [174, 86], hand: [176, 116], bar: [178, 118] }
      ]
    },

    pendlay_row: {
      title: "Pendlay / Bent-Over Row",
      badge: "Upper-Back Balance",
      equipment: "Barbell or Dumbbells",
      cycleMs: 3000,
      propType: "barbell",
      cues: [
        "Hinge torso near parallel to the floor with flat spine and braced core.",
        "Keep torso still — pull elbows up and back to touch lower ribs/sternum.",
        "Squeeze shoulder blades together briefly, then lower cleanly back to floor/hang."
      ],
      frames: [
        { t: 0.0, label: "1. Hinged Setup", ankle: [170, 198], knee: [180, 156], hip: [140, 118], shoulder: [190, 106], head: [208, 98], elbow: [190, 138], hand: [190, 168], bar: [190, 172] },
        { t: 0.38, label: "2. Pull to Lower Ribs", ankle: [170, 198], knee: [180, 156], hip: [140, 118], shoulder: [190, 104], head: [208, 96], elbow: [162, 92], hand: [174, 120], bar: [174, 122] },
        { t: 0.55, label: "3. Squeeze Back", ankle: [170, 198], knee: [180, 156], hip: [140, 118], shoulder: [190, 104], head: [208, 96], elbow: [160, 90], hand: [174, 118], bar: [174, 120] },
        { t: 0.90, label: "4. Lower Cleanly", ankle: [170, 198], knee: [180, 156], hip: [140, 118], shoulder: [190, 106], head: [208, 98], elbow: [190, 138], hand: [190, 168], bar: [190, 172] },
        { t: 1.0, label: "1. Reset", ankle: [170, 198], knee: [180, 156], hip: [140, 118], shoulder: [190, 106], head: [208, 98], elbow: [190, 138], hand: [190, 168], bar: [190, 172] }
      ]
    },

    kettlebell_swing: {
      title: "Kettlebell Swing (EMOM Engine)",
      badge: "Conditioning Demo",
      equipment: "Kettlebell (plus Burpees/Erg on even mins)",
      cycleMs: 2200,
      propType: "kettlebell",
      cues: [
        "Hike bell high between upper thighs with flat back — it's a hip hinge, not a squat.",
        "Snap hips forward explosively to float bell to chest height with relaxed arms.",
        "Let bell fall back toward hips before hinging at the last moment."
      ],
      frames: [
        { t: 0.0, label: "1. High Hike Hinge", ankle: [170, 198], knee: [182, 158], hip: [138, 122], shoulder: [184, 88], head: [198, 74], elbow: [168, 116], hand: [152, 136], bar: [146, 146] },
        { t: 0.45, label: "2. Crisp Hip Snap Float", ankle: [170, 198], knee: [173, 152], hip: [170, 108], shoulder: [171, 58], head: [175, 38], elbow: [196, 62], hand: [218, 66], bar: [224, 72] },
        { t: 0.85, label: "3. Catch in Hinge", ankle: [170, 198], knee: [182, 158], hip: [138, 122], shoulder: [184, 88], head: [198, 74], elbow: [168, 116], hand: [152, 136], bar: [146, 146] },
        { t: 1.0, label: "1. Next Rep", ankle: [170, 198], knee: [182, 158], hip: [138, 122], shoulder: [184, 88], head: [198, 74], elbow: [168, 116], hand: [152, 136], bar: [146, 146] }
      ]
    },

    air_squat_pushup: {
      title: "AMRAP Conditioning Cycle (Air Squat & Push-Up)",
      badge: "Conditioning Demo",
      equipment: "Bodyweight + Row/Run + Farmer's Carry",
      cycleMs: 3600,
      propType: "bodyweight",
      cues: [
        "Air Squats: Reach arms forward for balance, hit full depth, stand tall cleanly.",
        "Push-Ups: Rigid plank line from heels to head, chest touches near floor, press straight up.",
        "Farmer's Carry: Hold heavy dumbbells/kettlebells at sides, tall posture, brisk steady steps."
      ],
      frames: [
        { t: 0.0, label: "1. Air Squat Start", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [192, 66], hand: [212, 66], bar: [212, 66] },
        { t: 0.25, label: "2. Air Squat Bottom", ankle: [170, 198], knee: [204, 164], hip: [140, 154], shoulder: [168, 104], head: [175, 84], elbow: [192, 102], hand: [216, 98], bar: [216, 98] },
        { t: 0.52, label: "3. Plank Top (Push-Up)", ankle: [110, 194], knee: [148, 174], hip: [184, 154], shoulder: [224, 134], head: [244, 124], elbow: [224, 166], hand: [224, 198], bar: [224, 198] },
        { t: 0.76, label: "4. Chest-to-Floor Push-Up", ankle: [110, 194], knee: [148, 184], hip: [184, 174], shoulder: [224, 166], head: [244, 158], elbow: [204, 178], hand: [224, 198], bar: [224, 198] },
        { t: 1.0, label: "1. Next Movement", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [192, 66], hand: [212, 66], bar: [212, 66] }
      ]
    }
  },

  FORM_GUIDES: [
    {
      lift: "Back Squat",
      animKey: "back_squat",
      badge: "Lower Body Pillar",
      subtitle: "Rebuilding depth, brace & knee tracking",
      cues: [
        "Grip narrow enough to lock upper back tight; pull the bar down onto your traps like bending it across your shoulders.",
        "360° brace before unlocking hips — inhale into ribs and obliques, not just chest.",
        "Break hips and knees together; track knees over 2nd/3rd toe and keep whole foot planted.",
        "Return-to-barbell tip: Leave 2–3 reps in reserve the first 3 weeks so tendons adapt before chasing heavy numbers."
      ]
    },
    {
      lift: "Deadlift",
      animKey: "deadlift",
      badge: "Posterior Chain Pillar",
      subtitle: "Wedge tension & neutral spine",
      cues: [
        "Set shins ~2.5 cm (1 inch) from the bar (bar directly over mid-foot).",
        "Hinge to grip the bar, bring shins forward until they kiss the bar, then lift chest and squeeze armpits shut.",
        "Take the slack out ('click' the plates against the bar) before initiating the leg press off the floor.",
        "Return-to-barbell tip: Reset every rep on the floor rather than bouncing touch-and-go."
      ]
    },
    {
      lift: "Clean & Press",
      animKey: "clean_and_press",
      badge: "Full-Body Power Pillar",
      subtitle: "Triple extension + crisp overhead lockout",
      cues: [
        "Clean: Set back flat like a deadlift; sweep bar close up thighs, violently shrug & triple-extend, then snap elbows fast underneath.",
        "Front rack: Let bar rest across anterior delts (not wrists); keep ribs tucked down before pressing.",
        "Press: Squeeze glutes and quads tight, tuck chin slightly back so bar travels in a straight vertical line, then push head through the window at lockout.",
        "Return-to-barbell tip: If lower-back fatigues, perform each set as 1 Clean + 3 Strict Presses."
      ]
    }
  ],

  ONION_GARLIC_SWAPS: [
    {
      avoid: "Garlic Cloves & Garlic Powder",
      use: "Garlic-Infused Olive Oil",
      note: "Fructans are water-soluble, not oil-soluble. You get pure garlic flavor with zero FODMAP load."
    },
    {
      avoid: "White, Yellow & Red Onion Bulbs",
      use: "Green Tops of Spring Onions / Scallions",
      note: "Use only the vibrant green shoots; discard the white bulb base."
    },
    {
      avoid: "Shallots & Leek White Bulbs",
      use: "Fresh Chives & Leek Green Leaves",
      note: "Chives bring mild allium bite to steaks, eggs, salmon, and herb potatoes."
    },
    {
      avoid: "Onion Powder in Rubs & Sauces",
      use: "Asafoetida (Hing) Powder",
      note: "Bloom 1/8 tsp in warm oil for 10 seconds — creates an authentic savory onion-garlic base."
    }
  ],

  RECIPES_BATCH_DATE: "",
  RECIPES: []
};

(function initDailyRecipeEngine() {
  function getEffectiveBatchDateStr(now = new Date()) {
    const d = new Date(now);
    if (d.getHours() < 5) {
      d.setDate(d.getDate() - 1);
    }
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function createSeededRng(dateStr) {
    let h = 2166136261;
    for (let i = 0; i < dateStr.length; i++) {
      h ^= dateStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function next() {
      h += 0x6d2b79f5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildBreakfastPool() {
    const savoryProteins = [
      { name: "Cold-smoked salmon", short: "Smoked Salmon", qty: "95 g", cat: "Meat & Seafood", p: 21, f: 5, category: "seafood" },
      { name: "Smoked rainbow trout", short: "Smoked Trout", qty: "100 g", cat: "Meat & Seafood", p: 22, f: 6, category: "seafood" },
      { name: "Lean back bacon medallions", short: "Pork Bacon Medallions", qty: "110 g", cat: "Meat & Seafood", p: 24, f: 4, category: "beef-pork" },
      { name: "Extra-lean beef mince", short: "Lean Beef", qty: "130 g", cat: "Meat & Seafood", p: 26, f: 6, category: "beef-pork" },
      { name: "Lean pork mince", short: "Herb Pork", qty: "130 g", cat: "Meat & Seafood", p: 25, f: 7, category: "beef-pork" },
      { name: "Lean sirloin steak, diced", short: "Sirloin Steak", qty: "140 g", cat: "Meat & Seafood", p: 29, f: 7, category: "beef-pork" },
      { name: "Cooked peeled prawns", short: "King Prawns", qty: "115 g", cat: "Meat & Seafood", p: 23, f: 2, category: "seafood" },
      { name: "Spring-water canned tuna, drained", short: "Tuna", qty: "110 g", cat: "Meat & Seafood", p: 25, f: 1, category: "seafood" },
      { name: "Lean lamb mince", short: "Spiced Lamb", qty: "130 g", cat: "Meat & Seafood", p: 25, f: 9, category: "beef-pork" }
    ];

    const savoryStyles = [
      { style: "Chive & Garlic-Oil Scramble", veg: "Baby spinach", vegQty: "1 handful", herb: "Fresh chives & spring onion green tops", swap: "Fresh chives + garlic-infused olive oil + scallion green tops", prep: 10 },
      { style: "Crispy Potato & Egg Hash", veg: "Baby potatoes, cubed + red bell pepper", vegQty: "160 g + 1/2 pepper", herb: "Rosemary & spring onion green tops", swap: "Garlic-infused olive oil + scallion green tops + rosemary", prep: 16 },
      { style: "Aged-Cheddar & Leek Green Omelette", veg: "Shredded leek green leaves + aged cheddar", vegQty: "1/3 cup + 20 g", herb: "Fresh chives", swap: "Leek green leaves + chives + garlic-infused oil", prep: 12 },
      { style: "Baked Tomato & Hing Shakshuka", veg: "Plain canned chopped tomatoes (no onion/garlic)", vegQty: "180 g", herb: "Asafoetida (hing), cumin & parsley", swap: "Asafoetida (hing) + garlic-infused oil + scallion green tops", prep: 18 },
      { style: "Creamy Polenta & Soft Egg Bowl", veg: "Quick-cook polenta + baby spinach", vegQty: "55 g + 1 handful", herb: "Fresh chives & aged Parmesan", swap: "Fresh chives + garlic-infused olive oil + aged Parmesan", prep: 14 },
      { style: "Herb Frittata", veg: "Red bell pepper + baby spinach", vegQty: "1/2 pepper + 1 handful", herb: "Fresh chives & smoked paprika", swap: "Garlic-infused olive oil + fresh chives", prep: 16 }
    ];

    const pool = [];
    for (const prot of savoryProteins) {
      for (const st of savoryStyles) {
        const carbs = st.veg.includes("potato") || st.veg.includes("polenta") ? 32 : 12;
        const pTotal = prot.p + 18;
        const fTotal = prot.f + 12;
        pool.push({
          title: `${prot.short} ${st.style}`,
          mealType: "breakfast",
          category: prot.category,
          prepMin: st.prep,
          protein: pTotal,
          carbs,
          fat: fTotal,
          calories: pTotal * 4 + carbs * 4 + fTotal * 9,
          tags: ["No Chicken", "No Mushrooms", pTotal >= 40 ? "40g+ Protein" : "High Protein", "Quick"],
          swapNote: st.swap,
          ingredients: [
            { name: prot.name, qty: prot.qty, cat: prot.cat },
            { name: "Large eggs + liquid egg whites", qty: "2 eggs + 60 ml whites", cat: "Dairy, Eggs & Tofu" },
            { name: st.veg, qty: st.vegQty, cat: "Produce & Herbs" },
            { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
            { name: st.herb, qty: "2 tbsp", cat: "Produce & Herbs" }
          ],
          steps: [
            `Warm garlic-infused olive oil in a skillet and sauté ${st.veg.toLowerCase()} until tender.`,
            `Cook ${prot.name.toLowerCase()} for 3–5 minutes until browned or warmed through.`,
            `Add eggs and egg whites for the ${st.style.toLowerCase()}, cook gently until set, and finish with ${st.herb.toLowerCase()}.`
          ]
        });
      }
    }

    const sweetBases = [
      { name: "Lactose-Free Greek Yogurt & Whey Bowl", base: "Lactose-free Greek yogurt", baseQty: "200 g", baseCat: "Dairy, Eggs & Tofu", extra: "Rolled oats", extraQty: "40 g", p: 46, c: 42, f: 12, prep: 5 },
      { name: "Creamy Whey Protein Oatmeal", base: "Rolled oats + lactose-free milk", baseQty: "60 g + 250 ml", baseCat: "Pantry & Infused Oils", extra: "Whey protein isolate", extraQty: "32 g", p: 41, c: 50, f: 10, prep: 8 },
      { name: "Lactose-Free Cottage Cheese Protein Pancakes", base: "Lactose-free cottage cheese + 2 eggs", baseQty: "180 g + 2 eggs", baseCat: "Dairy, Eggs & Tofu", extra: "Rolled oats", extraQty: "50 g", p: 42, c: 40, f: 12, prep: 12 },
      { name: "Almond-Milk Whey Chia Pudding", base: "Unsweetened almond milk + chia seeds", baseQty: "220 ml + 2 tbsp", baseCat: "Dairy, Eggs & Tofu", extra: "Lactose-free Greek yogurt", extraQty: "120 g", p: 39, c: 30, f: 15, prep: 5 },
      { name: "Espresso-Oat Whey Power Shake", base: "Lactose-free milk + cooled espresso", baseQty: "280 ml + 30 ml", baseCat: "Dairy, Eggs & Tofu", extra: "Rolled oats", extraQty: "35 g", p: 42, c: 38, f: 11, prep: 4 }
    ];

    const sweetToppings = [
      { label: "Firm Banana & Peanut Butter", fruit: "Firm/unripe banana, sliced", fruitQty: "1 small", nut: "Natural peanut butter", swap: "Lactose-free dairy + whey isolate + firm banana (low-FODMAP)" },
      { label: "Blueberry & Walnut Maple", fruit: "Fresh blueberries", fruitQty: "70 g", nut: "Chopped walnuts & maple syrup", swap: "Lactose-free dairy + whey isolate + pure maple syrup" },
      { label: "Strawberry & Pumpkin Seed", fruit: "Fresh strawberries, sliced", fruitQty: "100 g", nut: "Pumpkin seeds & cinnamon", swap: "Lactose-free dairy + whey isolate + strawberries" },
      { label: "Green Kiwi & Chia Crunch", fruit: "Green kiwi, sliced", fruitQty: "2 kiwis", nut: "Chia seeds & peanut butter", swap: "Lactose-free dairy + green kiwi (gut-friendly)" }
    ];

    for (const sb of sweetBases) {
      for (const st of sweetToppings) {
        pool.push({
          title: `${st.label} ${sb.name}`,
          mealType: "breakfast",
          category: "plant-dairy",
          prepMin: sb.prep,
          protein: sb.p,
          carbs: sb.c,
          fat: sb.f,
          calories: sb.p * 4 + sb.c * 4 + sb.f * 9,
          tags: ["No Chicken", "No Mushrooms", sb.p >= 40 ? "40g+ Protein" : "High Protein", "Quick"],
          swapNote: st.swap,
          ingredients: [
            { name: sb.base, qty: sb.baseQty, cat: sb.baseCat },
            { name: sb.extra, qty: sb.extraQty, cat: "Pantry & Infused Oils" },
            { name: "Vanilla or unflavored whey protein isolate", qty: "30 g", cat: "Pantry & Infused Oils" },
            { name: st.fruit, qty: st.fruitQty, cat: "Produce & Herbs" },
            { name: st.nut, qty: "1 tbsp", cat: "Pantry & Infused Oils" }
          ],
          steps: [
            `Prepare ${sb.name.toLowerCase()} by mixing ${sb.base.toLowerCase()} with whey protein isolate and ${sb.extra.toLowerCase()}.`,
            `Top generously with ${st.fruit.toLowerCase()} and ${st.nut.toLowerCase()}.`
          ]
        });
      }
    }

    const tofuVeg = [
      { v: "Baby spinach & cherry tomatoes (max 5)", q: "2 handfuls + 5", label: "Spinach & Tomato" },
      { v: "Red bell pepper & shredded leek green leaves", q: "1/2 pepper + 1/3 cup", label: "Pepper & Leek-Green" }
    ];
    for (const tv of tofuVeg) {
      pool.push({
        title: `Hing & Chive ${tv.label} Tofu Breakfast Scramble`,
        mealType: "breakfast",
        category: "plant-dairy",
        prepMin: 14,
        protein: 36,
        carbs: 34,
        fat: 15,
        calories: 415,
        tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
        swapNote: "Asafoetida (hing) + garlic-infused olive oil + fresh chives",
        ingredients: [
          { name: "Extra-firm tofu, crumbled", qty: "240 g", cat: "Dairy, Eggs & Tofu" },
          { name: tv.v, qty: tv.q, cat: "Produce & Herbs" },
          { name: "Gluten-free sourdough or oatcakes", qty: "2 slices", cat: "Pantry & Infused Oils" },
          { name: "Garlic-infused olive oil & asafoetida (hing)", qty: "1 tbsp + 1/8 tsp", cat: "Pantry & Infused Oils" },
          { name: "Fresh chives & turmeric", qty: "2 tbsp + 1/2 tsp", cat: "Produce & Herbs" }
        ],
        steps: [
          "Bloom asafoetida and turmeric in garlic-infused olive oil for 10 seconds.",
          "Add crumbled extra-firm tofu and sauté 5–6 minutes until golden.",
          `Fold in ${tv.v.toLowerCase()} until wilted and serve on toasted gluten-free bread topped with chives.`
        ]
      });
    }
    return pool;
  }

  function buildAsianPool(mealType) {
    const proteins = [
      { name: "Extra-lean beef mince", short: "Lean Beef", qty: "190 g", cat: "Meat & Seafood", p: 42, f: 10, category: "beef-pork" },
      { name: "Sirloin steak strips", short: "Seared Steak", qty: "190 g", cat: "Meat & Seafood", p: 44, f: 11, category: "beef-pork" },
      { name: "Pork tenderloin strips", short: "Tender Pork", qty: "190 g", cat: "Meat & Seafood", p: 42, f: 8, category: "beef-pork" },
      { name: "Wild salmon fillets", short: "Glazed Salmon", qty: "190 g", cat: "Meat & Seafood", p: 41, f: 15, category: "seafood" },
      { name: "Raw king prawns, peeled", short: "King Prawn", qty: "200 g", cat: "Meat & Seafood", p: 40, f: 5, category: "seafood" },
      { name: "Extra-firm tofu, cubed", short: "Crispy Tofu", qty: "225 g", cat: "Dairy, Eggs & Tofu", p: 36, f: 14, category: "plant-dairy" },
      { name: "Fermented soy tempeh, sliced", short: "Seared Tempeh", qty: "100 g", cat: "Dairy, Eggs & Tofu", p: 34, f: 13, category: "plant-dairy" }
    ];

    const bases = [
      { name: "Jasmine rice (uncooked)", short: "Jasmine Rice Bowl", qty: "80 g", c: 52 },
      { name: "Flat rice noodles (dry)", short: "Rice Noodle Bowl", qty: "75 g", c: 50 },
      { name: "100% buckwheat soba noodles (dry)", short: "Buckwheat Soba Bowl", qty: "75 g", c: 48 },
      { name: "Dry quinoa (rinsed)", short: "Quinoa Power Bowl", qty: "75 g", c: 44 }
    ];

    const sauces = [
      { name: "Ginger & Tamari", items: "Tamari, fresh grated ginger & toasted sesame oil", swap: "Garlic-infused oil + spring onion green tops + fresh ginger" },
      { name: "Maple-Miso", items: "White miso paste (1 tbsp), maple syrup & tamari", swap: "White miso + ginger + scallion green tops (no garlic cloves)" },
      { name: "Satay Peanut-Lime", items: "Natural peanut butter, tamari & lime juice", swap: "Garlic-infused oil + scallion green tops + ginger (no shallots)" },
      { name: "Lemongrass & Chilli", items: "Minced tender lemongrass, tamari & chilli flakes", swap: "Lemongrass + garlic-infused olive oil + scallion green tops" }
    ];

    const vegSets = [
      "Pak choi & julienned carrot",
      "Green beans & red bell pepper",
      "Baby spinach & shelled edamame (80g)",
      "Cucumber ribbons & shredded green cabbage"
    ];

    const pool = [];
    for (let i = 0; i < proteins.length; i++) {
      for (let j = 0; j < bases.length; j++) {
        const prot = proteins[i];
        const base = bases[j];
        const sauce = sauces[(i + j) % sauces.length];
        const veg = vegSets[(i * 2 + j) % vegSets.length];
        const pTotal = prot.p + (veg.includes("edamame") ? 4 : 0);
        pool.push({
          title: `${sauce.name} ${prot.short} & ${base.short}`,
          mealType,
          category: prot.category,
          prepMin: mealType === "lunch" ? 18 : 20,
          protein: pTotal,
          carbs: base.c,
          fat: prot.f + 4,
          calories: pTotal * 4 + base.c * 4 + (prot.f + 4) * 9,
          tags: ["No Chicken", "No Mushrooms", pTotal >= 40 ? "40g+ Protein" : "Plant-Based", "Quick"],
          swapNote: sauce.swap,
          ingredients: [
            { name: prot.name, qty: prot.qty, cat: prot.cat },
            { name: base.name, qty: base.qty, cat: "Pantry & Infused Oils" },
            { name: veg, qty: "1.5 cups", cat: "Produce & Herbs" },
            { name: sauce.items, qty: "2 tbsp", cat: "Pantry & Infused Oils" },
            { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
            { name: "Spring onion green tops, sliced", qty: "3 tbsp", cat: "Produce & Herbs" }
          ],
          steps: [
            `Prepare ${base.name.split(" (")[0].toLowerCase()} according to pack instructions.`,
            `Heat garlic-infused olive oil in a skillet or wok and sear ${prot.name.toLowerCase()} for 4–6 minutes.`,
            `Toss in ${veg.toLowerCase()} and ${sauce.items.toLowerCase()} for 2 minutes; serve over the base topped with spring onion green tops.`
          ]
        });
      }
    }
    return pool;
  }

  function buildMedHerbPool(mealType) {
    const proteins = [
      { name: "Lean sirloin steak", short: "Sirloin Steak", qty: "210 g", cat: "Meat & Seafood", p: 47, f: 14, category: "beef-pork" },
      { name: "Lean rump steak", short: "Rump Steak", qty: "210 g", cat: "Meat & Seafood", p: 47, f: 12, category: "beef-pork" },
      { name: "Pork tenderloin medallions", short: "Pork Tenderloin", qty: "200 g", cat: "Meat & Seafood", p: 44, f: 9, category: "beef-pork" },
      { name: "Lean lamb leg steaks", short: "Rosemary Lamb", qty: "200 g", cat: "Meat & Seafood", p: 43, f: 15, category: "beef-pork" },
      { name: "Wild salmon fillets", short: "Herb Salmon", qty: "200 g", cat: "Meat & Seafood", p: 43, f: 17, category: "seafood" },
      { name: "Skinless cod loin", short: "Paprika Cod", qty: "210 g", cat: "Meat & Seafood", p: 42, f: 7, category: "seafood" },
      { name: "Sea bass fillets", short: "Crispy Sea Bass", qty: "205 g", cat: "Meat & Seafood", p: 41, f: 11, category: "seafood" },
      { name: "Tuna steak", short: "Seared Tuna", qty: "195 g", cat: "Meat & Seafood", p: 46, f: 7, category: "seafood" },
      { name: "King scallops", short: "Seared Scallops", qty: "200 g", cat: "Meat & Seafood", p: 40, f: 7, category: "seafood" },
      { name: "Picked white crab meat", short: "Lemon Crab", qty: "190 g", cat: "Meat & Seafood", p: 39, f: 6, category: "seafood" }
    ];

    const sides = [
      { name: "Baby potatoes, halved", short: "Crispy Herb Potatoes", qty: "210 g", c: 38, prep: 22 },
      { name: "Dry quinoa (rinsed)", short: "Lemon-Herb Quinoa", qty: "75 g", c: 42, prep: 18 },
      { name: "Quick-cook polenta", short: "Aged-Parmesan Polenta", qty: "75 g", c: 42, prep: 18 },
      { name: "White or arborio rice (uncooked)", short: "Spinach-Parmesan Rice", qty: "80 g", c: 48, prep: 20 }
    ];

    const finishes = [
      { label: "Hing & Chive", herb: "Asafoetida (hing) + fresh chives + lemon", swap: "Asafoetida (hing) + fresh chives + garlic-infused olive oil" },
      { label: "Mustard-Chive", herb: "Pure Dijon mustard + fresh chives + thyme", swap: "Fresh chives + pure Dijon + garlic-infused olive oil" },
      { label: "Parsley Chimichurri", herb: "Fresh flat-leaf parsley, chives & red wine vinegar", swap: "Parsley + chives + garlic-infused olive oil (zero raw garlic)" },
      { label: "Leek-Green & Rosemary", herb: "Shredded leek green leaves + fresh rosemary", swap: "Leek green leaves only + garlic-infused olive oil + rosemary" }
    ];

    const vegList = [
      "Baby spinach leaves",
      "Trimmed green beans",
      "Baby arugula & roasted carrots",
      "Diced red bell pepper & capers"
    ];

    const pool = [];
    for (let i = 0; i < proteins.length; i++) {
      for (let j = 0; j < sides.length; j++) {
        const prot = proteins[i];
        const side = sides[j];
        const fin = finishes[(i + j) % finishes.length];
        const veg = vegList[(i + j * 2) % vegList.length];
        pool.push({
          title: `${fin.label} ${prot.short} with ${side.short}`,
          mealType,
          category: prot.category,
          prepMin: side.prep,
          protein: prot.p,
          carbs: side.c,
          fat: prot.f + 5,
          calories: prot.p * 4 + side.c * 4 + (prot.f + 5) * 9,
          tags: ["No Chicken", "No Mushrooms", prot.p >= 40 ? "40g+ Protein" : "High Protein", side.prep <= 20 ? "Quick" : "Post-Lift Carb Reload"],
          swapNote: fin.swap,
          ingredients: [
            { name: prot.name, qty: prot.qty, cat: prot.cat },
            { name: side.name, qty: side.qty, cat: side.name.includes("potato") ? "Produce & Herbs" : "Pantry & Infused Oils" },
            { name: veg, qty: "1.5 cups", cat: "Produce & Herbs" },
            { name: "Garlic-infused olive oil", qty: "1.5 tbsp", cat: "Pantry & Infused Oils" },
            { name: fin.herb, qty: "2 tbsp", cat: "Produce & Herbs" }
          ],
          steps: [
            `Prepare ${side.name.split(",")[0].toLowerCase()} until tender (roast/crisp potatoes, simmer quinoa or rice, or whisk polenta).`,
            `Cook ${veg.toLowerCase()} in half the garlic-infused olive oil with ${fin.herb.toLowerCase()}.`,
            `Sear seasoned ${prot.name.toLowerCase()} in remaining oil until cooked to your liking and plate together.`
          ]
        });
      }
    }
    return pool;
  }

  function generateDailyRecipesForDate(dateStr) {
    const rng = createSeededRng(dateStr);
    const compactDate = dateStr.replace(/-/g, "");
    const bfPool = shuffle(buildBreakfastPool(), rng);
    const lnPool = shuffle([...buildAsianPool("lunch"), ...buildMedHerbPool("lunch")], rng);
    const dnPool = shuffle([...buildAsianPool("dinner"), ...buildMedHerbPool("dinner")], rng);

    function pickDistinct(pool, count, prefix) {
      const picked = [];
      const seen = new Set();
      for (const r of pool) {
        if (seen.has(r.title)) continue;
        seen.add(r.title);
        picked.push({
          id: `${compactDate}-${prefix}-${String(picked.length + 1).padStart(2, "0")}`,
          ...r
        });
        if (picked.length === count) break;
      }
      return picked;
    }

    return [
      ...pickDistinct(bfPool, 16, "bf"),
      ...pickDistinct(lnPool, 17, "ln"),
      ...pickDistinct(dnPool, 17, "dn")
    ];
  }

  window.APP_DATA.getEffectiveBatchDateStr = getEffectiveBatchDateStr;
  window.APP_DATA.generateDailyRecipesForDate = generateDailyRecipesForDate;

  const initialDate = getEffectiveBatchDateStr();
  window.APP_DATA.RECIPES_BATCH_DATE = initialDate;
  window.APP_DATA.RECIPES = generateDailyRecipesForDate(initialDate);
})();
