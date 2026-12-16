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

  RECIPES: [
    {
      id: "steak-herb-potatoes",
      title: "Garlic-Oil Seared Sirloin & Crispy Herb Potatoes",
      category: "beef-pork",
      prepMin: 22,
      protein: 48,
      carbs: 38,
      fat: 20,
      calories: 540,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Post-Lift Carb Reload"],
      swapNote: "Garlic-infused olive oil + scallion green tops + fresh chives",
      ingredients: [
        { name: "Lean sirloin steak", qty: "220 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, halved", qty: "220 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1.5 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops, sliced", qty: "3 tbsp", cat: "Produce & Herbs" },
        { name: "Fresh chives & rosemary, chopped", qty: "2 tbsp", cat: "Produce & Herbs" },
        { name: "Baby spinach leaves", qty: "2 large handfuls", cat: "Produce & Herbs" },
        { name: "Sea salt & cracked black pepper", qty: "to taste", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Par-boil or microwave halved baby potatoes for 5–6 minutes until just tender, then pat dry.",
        "Heat 1 tbsp garlic-infused olive oil in a skillet over medium-high heat. Sear potatoes cut-side down with rosemary and salt for 6–7 minutes until golden and crisp; toss with baby spinach at the end.",
        "Season sirloin generously with salt and pepper. Sear in remaining 0.5 tbsp garlic-infused oil for 3–4 minutes per side (medium-rare) and rest 5 minutes.",
        "Slice steak against the grain, finish with chopped chives and green scallion tops, and serve alongside the crispy potatoes and wilted spinach."
      ]
    },
    {
      id: "hing-chive-salmon",
      title: "Hing & Chive Herb-Crusted Salmon with Lemon Quinoa",
      category: "seafood",
      prepMin: 20,
      protein: 44,
      carbs: 36,
      fat: 22,
      calories: 525,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Omega-3 Recovery", "Quick"],
      swapNote: "Asafoetida (hing) + fresh chives + garlic-infused olive oil",
      ingredients: [
        { name: "Wild salmon fillets", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Dry quinoa (rinsed)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Green beans, trimmed", qty: "140 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Asafoetida (hing) powder", qty: "1/8 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives, finely snipped", qty: "2 tbsp", cat: "Produce & Herbs" },
        { name: "Fresh lemon (zest & juice)", qty: "1/2 lemon", cat: "Produce & Herbs" }
      ],
      steps: [
        "Simmer rinsed quinoa in 160 ml water with a pinch of salt for 12–14 minutes until fluffy; steam green beans during the last 4 minutes.",
        "Warm garlic-infused olive oil in a pan over medium heat and bloom the pinch of asafoetida for 10 seconds.",
        "Place salmon skin-side down, season with salt, pepper, and lemon zest, and sear 4 minutes; flip and cook 2–3 minutes more until flaky.",
        "Fluff quinoa with lemon juice, green beans, and fresh chives, then plate with the herb-seared salmon."
      ]
    },
    {
      id: "ginger-beef-rice-bowl",
      title: "Ginger & Scallion-Top Lean Beef Rice Bowl",
      category: "beef-pork",
      prepMin: 18,
      protein: 45,
      carbs: 52,
      fat: 14,
      calories: 520,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Scallion green tops + garlic-infused oil + fresh grated ginger",
      ingredients: [
        { name: "Extra-lean beef mince (5% fat)", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Jasmine or basmati rice (uncooked)", qty: "85 g", cat: "Pantry & Infused Oils" },
        { name: "Pak choi / bok choy, sliced", qty: "150 g", cat: "Produce & Herbs" },
        { name: "Carrot, julienned or grated", qty: "1 medium", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh ginger, grated", qty: "1 tbsp", cat: "Produce & Herbs" },
        { name: "Spring onion green tops, sliced", qty: "4 tbsp", cat: "Produce & Herbs" },
        { name: "Tamari (gluten-free soy sauce) & toasted sesame oil", qty: "1.5 tbsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Cook jasmine rice according to pack instructions (about 12 minutes).",
        "Heat garlic-infused olive oil in a hot wok or skillet. Brown the lean beef mince for 4–5 minutes, then stir in grated ginger and carrot.",
        "Add pak choi and tamari, tossing for 2 minutes until pak choi stems are crisp-tender.",
        "Finish off-heat with toasted sesame oil and a generous handful of spring onion green tops over hot rice."
      ]
    },
    {
      id: "smoky-prawns-risotto",
      title: "Smoky Garlic-Oil Prawns & Aged-Parmesan Rice Bowl",
      category: "seafood",
      prepMin: 20,
      protein: 41,
      carbs: 48,
      fat: 14,
      calories: 490,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + fresh chives (no shallots or garlic cloves)",
      ingredients: [
        { name: "Raw king prawns, peeled", qty: "200 g", cat: "Meat & Seafood" },
        { name: "White or arborio rice (uncooked)", qty: "80 g", cat: "Pantry & Infused Oils" },
        { name: "Red bell pepper, diced", qty: "1/2 pepper", cat: "Produce & Herbs" },
        { name: "Baby spinach", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Smoked paprika", qty: "1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Aged Parmesan cheese, grated (naturally low-lactose)", qty: "20 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Fresh chives & lemon wedge", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Cook rice in salted water until tender, stirring in grated Parmesan and baby spinach at the end for a creamy risotto texture.",
        "Meanwhile, sauté diced red pepper in garlic-infused olive oil for 3 minutes.",
        "Toss in prawns, smoked paprika, salt, and pepper; sear 2 minutes per side until pink and curled.",
        "Spoon prawns over the creamy spinach-parmesan rice and top with fresh chives and a squeeze of lemon."
      ]
    },
    {
      id: "crispy-tofu-edamame",
      title: "Crispy Garlic-Sesame Tofu & Edamame Power Bowl",
      category: "plant-dairy",
      prepMin: 20,
      protein: 38,
      carbs: 46,
      fat: 18,
      calories: 505,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "Garlic-infused oil + scallion green tops (firm tofu & 80g edamame stay low-FODMAP)",
      ingredients: [
        { name: "Extra-firm tofu, pressed & cubed", qty: "220 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Shelled edamame beans (low-FODMAP portion)", qty: "80 g", cat: "Produce & Herbs" },
        { name: "Brown or white rice (uncooked)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Cucumber & carrot ribbons", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Cornstarch (for crisp crust)", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Tamari, rice vinegar & sesame seeds", qty: "1.5 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops, sliced", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Toss pressed extra-firm tofu cubes with a pinch of salt and cornstarch.",
        "Crisp tofu in garlic-infused olive oil over medium-high heat for 6–8 minutes until golden on all sides, adding tamari in the final 30 seconds to glaze.",
        "Warm shelled edamame in hot water for 2 minutes and drain.",
        "Assemble rice, cucumber, carrot ribbons, edamame, and glazed tofu; finish with rice vinegar, sesame seeds, and spring onion green tops."
      ]
    },
    {
      id: "yogurt-whey-power-bowl",
      title: "Post-Lift Lactose-Free Greek Yogurt & Whey Bowl",
      category: "plant-dairy",
      prepMin: 5,
      protein: 46,
      carbs: 44,
      fat: 14,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Sweet meal — lactose-free yogurt + whey isolate + firm banana keep FODMAPs minimal",
      ingredients: [
        { name: "Lactose-free Greek yogurt", qty: "200 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Whey protein isolate (vanilla or unflavored)", qty: "1 scoop (30 g)", cat: "Pantry & Infused Oils" },
        { name: "Rolled oats", qty: "40 g", cat: "Pantry & Infused Oils" },
        { name: "Firm/unripe banana, sliced (low-FODMAP)", qty: "1 small", cat: "Produce & Herbs" },
        { name: "Fresh blueberries", qty: "60 g", cat: "Produce & Herbs" },
        { name: "Natural peanut butter & chia seeds", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Whisk whey protein isolate into the lactose-free Greek yogurt until smooth and thick.",
        "Top with rolled oats, sliced firm banana, blueberries, chia seeds, and peanut butter.",
        "Ideal 30–60 minutes after heavy Squat or Deadlift sessions."
      ]
    },
    {
      id: "pork-mustard-polenta",
      title: "Pork Tenderloin with Mustard-Chive Jus & Polenta",
      category: "beef-pork",
      prepMin: 24,
      protein: 43,
      carbs: 40,
      fat: 13,
      calories: 465,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Fresh chives + leek green leaves + garlic-infused oil (pure Dijon, no onion/garlic)",
      ingredients: [
        { name: "Lean pork tenderloin, sliced into medallions", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Quick-cook polenta / cornmeal", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Carrots, sliced into coins", qty: "150 g", cat: "Produce & Herbs" },
        { name: "Leek green leaves only, finely shredded", qty: "1/2 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Pure Dijon mustard (check no garlic/onion)", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & thyme", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sauté carrot coins and shredded leek green leaves in half the garlic-infused oil for 6–7 minutes until tender.",
        "Whisk polenta into 300 ml simmering salted water and stir 4–5 minutes until creamy; fold in chopped thyme.",
        "Sear seasoned pork medallions in remaining garlic-infused oil for 3 minutes per side. Remove pork, stir Dijon mustard and 2 tbsp water into pan drippings to form a quick jus.",
        "Spoon polenta onto plate, top with pork, mustard jus, carrots, and fresh chives."
      ]
    },
    {
      id: "tuna-eggs-potato-salad",
      title: "Seared Tuna, Jammy Eggs & Warm Chive Potato Salad",
      category: "seafood",
      prepMin: 18,
      protein: 47,
      carbs: 34,
      fat: 16,
      calories: 475,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Chives + scallion green tops + garlic-infused lemon vinaigrette",
      ingredients: [
        { name: "Tuna steak (or olive-oil canned tuna, drained)", qty: "180 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby potatoes, cubed", qty: "200 g", cat: "Produce & Herbs" },
        { name: "Baby arugula / rocket", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Capers, drained", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused olive oil + lemon juice", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & scallion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Boil cubed baby potatoes for 10 minutes until tender. During the last 6.5 minutes, lower the eggs into the same pot for jammy yolks, then chill eggs in cold water and peel.",
        "Sear tuna steak in a hot pan for 60–90 seconds per side (or flake good-quality canned tuna).",
        "Whisk garlic-infused olive oil, lemon juice, Dijon or salt/pepper, capers, chives, and scallion tops; toss warm potatoes and arugula in the dressing.",
        "Top with sliced tuna and halved jammy eggs."
      ]
    }
  ]
};
