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

  RECIPES_BATCH_DATE: "2026-12-16",

  RECIPES: [
    // ==================== BREAKFAST (16) ====================
    {
      id: "bf-yogurt-whey-bowl",
      title: "Lactose-Free Greek Yogurt, Whey & Firm Banana Bowl",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 5,
      protein: 46,
      carbs: 44,
      fat: 14,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Sweet meal — lactose-free Greek yogurt + whey isolate + firm banana keep FODMAPs minimal",
      ingredients: [
        { name: "Lactose-free Greek yogurt", qty: "200 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Whey protein isolate (vanilla or unflavored)", qty: "30 g", cat: "Pantry & Infused Oils" },
        { name: "Rolled oats", qty: "40 g", cat: "Pantry & Infused Oils" },
        { name: "Firm/unripe banana, sliced", qty: "1 small", cat: "Produce & Herbs" },
        { name: "Fresh blueberries", qty: "60 g", cat: "Produce & Herbs" },
        { name: "Natural peanut butter & chia seeds", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Whisk whey protein isolate into lactose-free Greek yogurt until thick and smooth.",
        "Top with rolled oats, sliced firm banana, blueberries, chia seeds, and peanut butter.",
        "Serve immediately or chill overnight for thicker oats."
      ]
    },
    {
      id: "bf-smoked-salmon-chive-eggs",
      title: "Smoked Salmon, Chive & Garlic-Oil Scrambled Eggs",
      mealType: "breakfast",
      category: "seafood",
      prepMin: 10,
      protein: 38,
      carbs: 28,
      fat: 18,
      calories: 430,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "Fresh chives + garlic-infused olive oil + green scallion tops",
      ingredients: [
        { name: "Large eggs + egg whites", qty: "3 eggs + 100 ml whites", cat: "Dairy, Eggs & Tofu" },
        { name: "Cold-smoked salmon", qty: "90 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, diced small", qty: "150 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" },
        { name: "Baby spinach", qty: "1 handful", cat: "Produce & Herbs" }
      ],
      steps: [
        "Crisp diced baby potatoes in garlic-infused olive oil for 6 minutes until golden.",
        "Whisk eggs and egg whites with salt and pepper; scramble softly over low heat with spinach.",
        "Fold in smoked salmon ribbons, fresh chives, and green scallion tops."
      ]
    },
    {
      id: "bf-steak-eggs-hash",
      title: "Sirloin & Crispy Rosemary Potato Breakfast Hash",
      mealType: "breakfast",
      category: "beef-pork",
      prepMin: 18,
      protein: 47,
      carbs: 34,
      fat: 19,
      calories: 505,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + scallion green tops + rosemary",
      ingredients: [
        { name: "Lean sirloin steak, diced", qty: "160 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby potatoes, cubed", qty: "180 g", cat: "Produce & Herbs" },
        { name: "Red bell pepper, diced", qty: "1/2 pepper", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & rosemary", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sauté cubed potatoes and red bell pepper in garlic-infused olive oil for 8–9 minutes until crisp.",
        "Push hash aside, sear diced sirloin for 3 minutes, then crack 2 eggs into spaces in the pan.",
        "Cover 2 minutes until egg whites set and finish with spring onion green tops."
      ]
    },
    {
      id: "bf-whey-oats-strawberry",
      title: "High-Protein Strawberry & Maple Whey Oatmeal",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 8,
      protein: 40,
      carbs: 52,
      fat: 11,
      calories: 470,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Lactose-free milk + whey isolate + pure maple syrup (low-FODMAP sweetener)",
      ingredients: [
        { name: "Rolled oats", qty: "60 g", cat: "Pantry & Infused Oils" },
        { name: "Lactose-free milk", qty: "250 ml", cat: "Dairy, Eggs & Tofu" },
        { name: "Whey protein isolate (vanilla)", qty: "32 g", cat: "Pantry & Infused Oils" },
        { name: "Fresh strawberries, quartered", qty: "100 g", cat: "Produce & Herbs" },
        { name: "Pure maple syrup & walnuts", qty: "1 tsp + 15 g", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Simmer oats in lactose-free milk for 4–5 minutes until creamy.",
        "Remove from heat for 30 seconds, then stir in whey protein isolate smoothly.",
        "Top with fresh strawberries, chopped walnuts, and maple syrup."
      ]
    },
    {
      id: "bf-tofu-turmeric-scramble",
      title: "Asafoetida & Chive Extra-Firm Tofu Power Scramble",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 14,
      protein: 36,
      carbs: 36,
      fat: 16,
      calories: 435,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "Asafoetida (hing) + garlic-infused olive oil + fresh chives",
      ingredients: [
        { name: "Extra-firm tofu, crumbled", qty: "240 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Gluten-free sourdough or oat cakes", qty: "2 slices", cat: "Pantry & Infused Oils" },
        { name: "Baby spinach & cherry tomatoes (max 5)", qty: "2 handfuls + 5", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Asafoetida (hing) & turmeric", qty: "1/8 tsp + 1/2 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & nutritional yeast", qty: "2 tbsp + 1 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Warm garlic-infused oil and bloom asafoetida and turmeric for 10 seconds.",
        "Add crumbled tofu and nutritional yeast; sear 5–6 minutes until golden at edges.",
        "Fold in spinach and halved cherry tomatoes until wilted; serve over toasted gluten-free bread with chives."
      ]
    },
    {
      id: "bf-cottage-cheese-pancakes",
      title: "Lactose-Free Cottage Cheese & Oat Protein Pancakes",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 12,
      protein: 41,
      carbs: 42,
      fat: 12,
      calories: 445,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Lactose-free cottage cheese + pure maple syrup + blueberries",
      ingredients: [
        { name: "Lactose-free cottage cheese", qty: "180 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Large eggs + egg whites", qty: "2 eggs + 60 ml whites", cat: "Dairy, Eggs & Tofu" },
        { name: "Rolled oats", qty: "50 g", cat: "Pantry & Infused Oils" },
        { name: "Baking powder & cinnamon", qty: "1/2 tsp + 1/2 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh blueberries & maple syrup", qty: "70 g + 1 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Blend cottage cheese, eggs, egg whites, oats, baking powder, and cinnamon into a smooth batter.",
        "Cook 2–3 minutes per side on a lightly oiled non-stick skillet.",
        "Serve warm topped with blueberries and pure maple syrup."
      ]
    },
    {
      id: "bf-pork-sausage-egg-skillet",
      title: "Herb-Spiced Pork Mince & Egg Breakfast Skillet",
      mealType: "breakfast",
      category: "beef-pork",
      prepMin: 16,
      protein: 44,
      carbs: 26,
      fat: 18,
      calories: 450,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fennel seeds + garlic-infused olive oil + leek green leaves",
      ingredients: [
        { name: "Lean pork mince (5% fat)", qty: "160 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Leek green leaves only, shredded", qty: "1/2 cup", cat: "Produce & Herbs" },
        { name: "Baby potatoes, par-cooked & diced", qty: "140 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fennel seeds & dried sage", qty: "1/2 tsp + 1/2 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Brown lean pork mince in garlic-infused oil with fennel seeds, sage, salt, and pepper.",
        "Add diced potatoes and leek green leaves; crisp for 5 minutes.",
        "Make two wells, crack in eggs, and cook 3 minutes until whites are set."
      ]
    },
    {
      id: "bf-tuna-chive-omelette",
      title: "Aged-Cheddar, Chive & Flaked Tuna Omelette",
      mealType: "breakfast",
      category: "seafood",
      prepMin: 10,
      protein: 45,
      carbs: 14,
      fat: 19,
      calories: 410,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fresh chives + scallion green tops + garlic-infused oil",
      ingredients: [
        { name: "Large eggs", qty: "3 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Spring-water or olive-oil canned tuna", qty: "100 g", cat: "Meat & Seafood" },
        { name: "Aged cheddar cheese (naturally low-lactose)", qty: "25 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Garlic-infused olive oil", qty: "1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" },
        { name: "Baby arugula", qty: "1 large handful", cat: "Produce & Herbs" }
      ],
      steps: [
        "Whisk eggs with salt, pepper, and chopped chives.",
        "Pour into skillet warmed with garlic-infused oil; scatter tuna, cheddar, and green scallion tops over one half.",
        "Fold omelette and serve with baby arugula."
      ]
    },
    {
      id: "bf-beef-quinoa-egg-bowl",
      title: "Savory Lean Beef, Soft Egg & Spinach Quinoa Bowl",
      mealType: "breakfast",
      category: "beef-pork",
      prepMin: 16,
      protein: 46,
      carbs: 36,
      fat: 15,
      calories: 470,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Scallion green tops + garlic-infused olive oil + ginger",
      ingredients: [
        { name: "Extra-lean beef mince", qty: "150 g", cat: "Meat & Seafood" },
        { name: "Cooked quinoa", qty: "150 g", cat: "Pantry & Infused Oils" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby spinach & grated ginger", qty: "2 handfuls + 1 tsp", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & tamari", qty: "1 tsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Brown lean beef mince with ginger, tamari, and garlic-infused oil for 4–5 minutes.",
        "Toss warm quinoa and baby spinach into the pan for 1 minute.",
        "Top with 2 fried or soft-boiled eggs and spring onion green tops."
      ]
    },
    {
      id: "bf-kiwi-chia-pudding",
      title: "Kiwi, Peanut & Vanilla Whey Protein Chia Pudding",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 5,
      protein: 38,
      carbs: 34,
      fat: 16,
      calories: 435,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "Almond milk + lactose-free yogurt + green kiwi (great for gut motility)",
      ingredients: [
        { name: "Unsweetened almond milk", qty: "220 ml", cat: "Dairy, Eggs & Tofu" },
        { name: "Lactose-free Greek yogurt", qty: "120 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Vanilla whey protein isolate", qty: "30 g", cat: "Pantry & Infused Oils" },
        { name: "Chia seeds", qty: "2 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Green kiwi, peeled & sliced", qty: "2 kiwis", cat: "Produce & Herbs" },
        { name: "Natural peanut butter", qty: "1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Whisk almond milk, Greek yogurt, and whey isolate until smooth, then stir in chia seeds.",
        "Rest 10 minutes (or refrigerate overnight) until pudding thickens.",
        "Top with sliced kiwi and peanut butter."
      ]
    },
    {
      id: "bf-prawn-chive-frittata",
      title: "Garlic-Oil Prawn, Red Pepper & Chive Frittata",
      mealType: "breakfast",
      category: "seafood",
      prepMin: 15,
      protein: 42,
      carbs: 10,
      fat: 17,
      calories: 365,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + fresh chives + smoked paprika",
      ingredients: [
        { name: "Cooked peeled prawns, chopped", qty: "120 g", cat: "Meat & Seafood" },
        { name: "Large eggs + egg whites", qty: "3 eggs + 80 ml whites", cat: "Dairy, Eggs & Tofu" },
        { name: "Red bell pepper, finely diced", qty: "1/2 pepper", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & smoked paprika", qty: "2 tbsp + 1/2 tsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sauté diced red pepper in garlic-infused oil for 3 minutes, then toss in prawns and paprika.",
        "Pour whisked eggs, egg whites, salt, and chives over the prawns.",
        "Cook gently on low heat 5–6 minutes (or finish 2 minutes under grill) until set."
      ]
    },
    {
      id: "bf-buckwheat-crepes-salmon",
      title: "Buckwheat Galettes with Smoked Trout & Egg",
      mealType: "breakfast",
      category: "seafood",
      prepMin: 15,
      protein: 37,
      carbs: 34,
      fat: 15,
      calories: 425,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "100% buckwheat flour (low-FODMAP) + chives + lemon",
      ingredients: [
        { name: "Buckwheat flour", qty: "50 g", cat: "Pantry & Infused Oils" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Smoked rainbow trout fillets", qty: "100 g", cat: "Meat & Seafood" },
        { name: "Baby spinach", qty: "1 handful", cat: "Produce & Herbs" },
        { name: "Fresh chives & lemon wedge", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Whisk buckwheat flour, 1 egg, 100 ml water, and salt into a thin crepe batter; cook 2 minutes per side.",
        "Fry or poach the second egg separately.",
        "Fold galette around baby spinach, flaked smoked trout, egg, chives, and lemon juice."
      ]
    },
    {
      id: "bf-lamb-herb-egg-bake",
      title: "Spiced Lamb Mince & Baked Egg Tomato Shakshuka",
      mealType: "breakfast",
      category: "beef-pork",
      prepMin: 20,
      protein: 45,
      carbs: 18,
      fat: 21,
      calories: 445,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Asafoetida (hing) + garlic-infused oil + scallion green tops (no onion/garlic)",
      ingredients: [
        { name: "Lean lamb mince", qty: "150 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Plain canned chopped tomatoes (no garlic/onion)", qty: "200 g", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused olive oil & asafoetida", qty: "1 tsp + 1/8 tsp", cat: "Pantry & Infused Oils" },
        { name: "Ground cumin & smoked paprika", qty: "1/2 tsp + 1/2 tsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & parsley", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Bloom asafoetida, cumin, and paprika in garlic-infused oil, then brown lean lamb mince.",
        "Stir in plain chopped tomatoes and simmer 5 minutes.",
        "Crack 2 eggs into the sauce, cover 4 minutes until set, and garnish with green scallion tops."
      ]
    },
    {
      id: "bf-peanut-banana-protein-shake",
      title: "PB, Firm Banana & Espresso Whey Power Shake",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 4,
      protein: 42,
      carbs: 38,
      fat: 12,
      calories: 430,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Lactose-free milk + whey isolate + firm banana",
      ingredients: [
        { name: "Lactose-free milk", qty: "300 ml", cat: "Dairy, Eggs & Tofu" },
        { name: "Chocolate or vanilla whey isolate", qty: "35 g", cat: "Pantry & Infused Oils" },
        { name: "Firm banana, frozen or chilled", qty: "1 small", cat: "Produce & Herbs" },
        { name: "Rolled oats", qty: "30 g", cat: "Pantry & Infused Oils" },
        { name: "Natural peanut butter & shot of cooled espresso", qty: "1 tbsp + 30 ml", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Add lactose-free milk, cooled espresso, oats, firm banana, peanut butter, and whey isolate to a blender.",
        "Blend 30 seconds until frothy and smooth."
      ]
    },
    {
      id: "bf-feta-spinach-egg-muffins",
      title: "Feta, Baby Spinach & Chive Egg White Cups (4 Cups)",
      mealType: "breakfast",
      category: "plant-dairy",
      prepMin: 20,
      protein: 39,
      carbs: 16,
      fat: 16,
      calories: 370,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "Fresh chives + leek green leaves + low-lactose feta portion (40g)",
      ingredients: [
        { name: "Large eggs + liquid egg whites", qty: "3 eggs + 120 ml whites", cat: "Dairy, Eggs & Tofu" },
        { name: "Feta cheese, crumbled", qty: "40 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby spinach & shredded leek green leaves", qty: "2 handfuls + 1/4 cup", cat: "Produce & Herbs" },
        { name: "Fresh chives", qty: "2 tbsp", cat: "Produce & Herbs" },
        { name: "Gluten-free oatcakes (on the side)", qty: "2 oatcakes", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Whisk eggs, egg whites, salt, pepper, and chives.",
        "Divide chopped spinach, leek greens, and feta across 4 greased muffin tins and pour egg mixture over.",
        "Bake at 190°C (375°F) for 14–16 minutes until puffed and golden; serve with oatcakes."
      ]
    },
    {
      id: "bf-bacon-medallion-eggs-polenta",
      title: "Lean Back Bacon Medallions, Eggs & Creamy Polenta",
      mealType: "breakfast",
      category: "beef-pork",
      prepMin: 14,
      protein: 41,
      carbs: 38,
      fat: 14,
      calories: 445,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fresh chives + garlic-infused olive oil + aged Parmesan",
      ingredients: [
        { name: "Lean pork back bacon medallions", qty: "120 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Quick-cook polenta", qty: "55 g", cat: "Pantry & Infused Oils" },
        { name: "Aged Parmesan cheese, grated", qty: "15 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Garlic-infused olive oil & fresh chives", qty: "1 tsp + 2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sear bacon medallions in a pan for 2–3 minutes per side until browned; fry 2 eggs in the same pan.",
        "Whisk polenta into 240 ml simmering salted water for 4 minutes, stirring in Parmesan and garlic-infused oil.",
        "Top creamy polenta with bacon medallions, eggs, and snipped chives."
      ]
    },

    // ==================== LUNCH (17) ====================
    {
      id: "ln-tuna-jammy-potato-salad",
      title: "Seared Tuna, Jammy Eggs & Warm Chive Potato Salad",
      mealType: "lunch",
      category: "seafood",
      prepMin: 18,
      protein: 47,
      carbs: 34,
      fat: 16,
      calories: 475,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Chives + scallion green tops + garlic-infused lemon vinaigrette",
      ingredients: [
        { name: "Tuna steak (or olive-oil canned tuna)", qty: "180 g", cat: "Meat & Seafood" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby potatoes, cubed", qty: "200 g", cat: "Produce & Herbs" },
        { name: "Baby arugula / rocket", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Capers, drained", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused olive oil + lemon juice", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & scallion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Boil cubed potatoes 10 minutes; lower eggs in for the last 6.5 minutes, then chill and peel eggs.",
        "Sear tuna steak 60–90 seconds per side (or flake canned tuna).",
        "Toss warm potatoes and arugula in garlic-infused oil, lemon, capers, chives, and scallion tops; plate with tuna and eggs."
      ]
    },
    {
      id: "ln-ginger-beef-rice-bowl",
      title: "Ginger & Scallion-Top Lean Beef Rice Bowl",
      mealType: "lunch",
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
        { name: "Carrot, julienned", qty: "1 medium", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh ginger & spring onion green tops", qty: "1 tbsp + 4 tbsp", cat: "Produce & Herbs" },
        { name: "Tamari & toasted sesame oil", qty: "1.5 tbsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Cook rice according to pack instructions.",
        "Brown beef mince in garlic-infused oil for 4–5 minutes, then stir in ginger, carrot, pak choi, and tamari.",
        "Serve over hot rice finished with sesame oil and spring onion green tops."
      ]
    },
    {
      id: "ln-crispy-tofu-edamame",
      title: "Crispy Garlic-Sesame Tofu & Edamame Power Bowl",
      mealType: "lunch",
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
        { name: "Shelled edamame beans", qty: "80 g", cat: "Produce & Herbs" },
        { name: "Brown or white rice (uncooked)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Cucumber & carrot ribbons", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & cornstarch", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Tamari, rice vinegar & sesame seeds", qty: "1.5 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Toss tofu cubes with salt and cornstarch; crisp in garlic-infused oil for 7 minutes, glazing with tamari at the end.",
        "Blanch edamame 2 minutes and drain.",
        "Serve over rice with cucumber, carrot ribbons, rice vinegar, sesame seeds, and scallion green tops."
      ]
    },
    {
      id: "ln-prawn-rice-noodle-salad",
      title: "Zesty Lime King Prawn & Rice Noodle Crunch Salad",
      mealType: "lunch",
      category: "seafood",
      prepMin: 15,
      protein: 40,
      carbs: 44,
      fat: 12,
      calories: 445,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Scallion green tops + fresh mint + garlic-infused oil",
      ingredients: [
        { name: "King prawns, peeled", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Flat rice noodles (dry)", qty: "65 g", cat: "Pantry & Infused Oils" },
        { name: "Cucumber & grated carrot", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Fresh mint, coriander & scallion green tops", qty: "1/2 cup", cat: "Produce & Herbs" },
        { name: "Crushed peanuts", qty: "15 g", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused oil, lime juice & fish sauce", qty: "1 tbsp + 2 tbsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Soak or boil rice noodles until tender, rinse cold, and drain.",
        "Sear prawns in garlic-infused oil 2 minutes per side until pink.",
        "Toss noodles, cucumber, carrot, herbs, and prawns with lime-fish sauce dressing and crushed peanuts."
      ]
    },
    {
      id: "ln-salmon-quinoa-citrus-box",
      title: "Flaked Roast Salmon, Quinoa & Orange-Fennel Lunch Box",
      mealType: "lunch",
      category: "seafood",
      prepMin: 18,
      protein: 42,
      carbs: 38,
      fat: 18,
      calories: 485,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fennel fronds + fresh chives + garlic-infused olive oil",
      ingredients: [
        { name: "Salmon fillet", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Cooked quinoa", qty: "160 g", cat: "Pantry & Infused Oils" },
        { name: "Orange segments & baby spinach", qty: "1/2 orange + 2 handfuls", cat: "Produce & Herbs" },
        { name: "Pumpkin seeds (pepitas)", qty: "1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused olive oil & lemon juice", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & fennel fronds", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Pan-sear or air-fry seasoned salmon 6–7 minutes until flaky.",
        "Toss quinoa, spinach, orange segments, chives, and pumpkin seeds with garlic-infused oil and lemon.",
        "Flake warm or chilled salmon on top."
      ]
    },
    {
      id: "ln-pork-rice-paper-bowls",
      title: "Lemongrass Pork Strip & Vermicelli Noodle Bowl",
      mealType: "lunch",
      category: "beef-pork",
      prepMin: 18,
      protein: 43,
      carbs: 46,
      fat: 13,
      calories: 475,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fresh lemongrass + garlic-infused oil + scallion green tops",
      ingredients: [
        { name: "Pork loin strips", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Rice vermicelli noodles (dry)", qty: "70 g", cat: "Pantry & Infused Oils" },
        { name: "Lemongrass stalk (inner tender stalk minced)", qty: "1 tbsp", cat: "Produce & Herbs" },
        { name: "Cucumber & shredded lettuce", qty: "1.5 cups", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & tamari", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & lime", qty: "3 tbsp + 1/2 lime", cat: "Produce & Herbs" }
      ],
      steps: [
        "Prepare rice vermicelli per pack instructions and drain.",
        "Stir-fry pork strips in garlic-infused oil with minced lemongrass and tamari for 4–5 minutes.",
        "Layer noodles, crisp cucumber, lettuce, pork, lime juice, and green scallion tops."
      ]
    },
    {
      id: "ln-steak-arugula-parmesan",
      title: "Sliced Rump Steak, Rocket & Aged-Parmesan Potato Bowl",
      mealType: "lunch",
      category: "beef-pork",
      prepMin: 16,
      protein: 46,
      carbs: 32,
      fat: 18,
      calories: 480,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + fresh chives + balsamic vinegar",
      ingredients: [
        { name: "Lean rump steak", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, boiled & halved", qty: "180 g", cat: "Produce & Herbs" },
        { name: "Baby arugula / rocket", qty: "2 large handfuls", cat: "Produce & Herbs" },
        { name: "Aged Parmesan shavings", qty: "20 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Garlic-infused olive oil & balsamic", qty: "1 tbsp + 2 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sear seasoned rump steak 3 minutes per side; rest 4 minutes and slice thinly.",
        "Toss warm halved baby potatoes and rocket with garlic-infused oil, balsamic, and chives.",
        "Top with sliced steak and aged Parmesan shavings."
      ]
    },
    {
      id: "ln-tempeh-soba-tahini",
      title: "Seared Tempeh, Buckwheat Soba & Lemon-Tahini Bowl",
      mealType: "lunch",
      category: "plant-dairy",
      prepMin: 18,
      protein: 37,
      carbs: 48,
      fat: 17,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "100% buckwheat soba + garlic-infused oil + scallion green tops (tempeh <= 100g is low-FODMAP)",
      ingredients: [
        { name: "Plain fermented soy tempeh, sliced", qty: "100 g", cat: "Dairy, Eggs & Tofu" },
        { name: "100% buckwheat soba noodles (dry)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Shelled edamame", qty: "70 g", cat: "Produce & Herbs" },
        { name: "Pak choi & carrot ribbons", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Tahini, lemon juice & tamari", qty: "1 tbsp + 1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused oil & scallion green tops", qty: "1 tsp + 3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Boil 100% buckwheat soba noodles 5 minutes with edamame and pak choi for the last 2 minutes; drain.",
        "Pan-sear tempeh slices in garlic-infused oil and a splash of tamari for 4 minutes until crisp.",
        "Whisk tahini, lemon, tamari, and 2 tbsp warm water; toss with noodles and top with tempeh and scallion tops."
      ]
    },
    {
      id: "ln-crab-quinoa-cucumber",
      title: "Sweet Crab, Chive & Lemon-Herb Quinoa Salad",
      mealType: "lunch",
      category: "seafood",
      prepMin: 12,
      protein: 39,
      carbs: 36,
      fat: 12,
      calories: 410,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "Fresh chives + dill + garlic-infused olive oil",
      ingredients: [
        { name: "Picked white crab meat", qty: "180 g", cat: "Meat & Seafood" },
        { name: "Cooked quinoa", qty: "170 g", cat: "Pantry & Infused Oils" },
        { name: "Cucumber, finely diced", qty: "1/2 cucumber", cat: "Produce & Herbs" },
        { name: "Baby spinach", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & lemon juice", qty: "1 tbsp + 1.5 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & fresh dill", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Flake crab meat gently and check for shell.",
        "Toss quinoa, diced cucumber, spinach, chives, and dill with garlic-infused oil, lemon, salt, and pepper.",
        "Fold crab through and serve chilled."
      ]
    },
    {
      id: "ln-egg-halloumi-quinoa",
      title: "Grilled Halloumi, Soft Eggs & Roasted Carrot Quinoa",
      mealType: "lunch",
      category: "plant-dairy",
      prepMin: 20,
      protein: 36,
      carbs: 38,
      fat: 20,
      calories: 475,
      tags: ["No Chicken", "No Mushrooms", "Quick"],
      swapNote: "40g halloumi (low-FODMAP serving) + garlic-infused oil + chives",
      ingredients: [
        { name: "Halloumi cheese, sliced", qty: "45 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Cooked quinoa", qty: "160 g", cat: "Pantry & Infused Oils" },
        { name: "Carrots, sliced & roasted", qty: "150 g", cat: "Produce & Herbs" },
        { name: "Baby spinach & fresh chives", qty: "2 handfuls + 2 tbsp", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & lemon", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Roast or pan-sear carrots in garlic-infused oil until tender; soft-boil 2 eggs for 6.5 minutes.",
        "Sear halloumi slices 90 seconds per side until golden.",
        "Toss quinoa and spinach with lemon and chives, then top with halloumi, carrots, and halved eggs."
      ]
    },
    {
      id: "ln-mackerel-mustard-potato",
      title: "Peppered Smoked Mackerel, Beetroot & Herb Potato Bowl",
      mealType: "lunch",
      category: "seafood",
      prepMin: 12,
      protein: 38,
      carbs: 34,
      fat: 22,
      calories: 490,
      tags: ["No Chicken", "No Mushrooms", "Omega-3 Recovery", "Quick"],
      swapNote: "Pure Dijon mustard + fresh chives + garlic-infused olive oil",
      ingredients: [
        { name: "Peppered smoked mackerel fillets", qty: "160 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, boiled & halved", qty: "190 g", cat: "Produce & Herbs" },
        { name: "Pickled/cooked beetroot (max 2 slices low-FODMAP)", qty: "40 g", cat: "Produce & Herbs" },
        { name: "Baby arugula", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & pure Dijon", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & lemon juice", qty: "2 tbsp + 1 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Whisk garlic-infused oil, pure Dijon mustard, lemon juice, and chives.",
        "Toss warm boiled potatoes, rocket, and sliced beetroot in dressing.",
        "Flake smoked mackerel generously over the top."
      ]
    },
    {
      id: "ln-beef-bolognese-polenta",
      title: "Hing & Garlic-Oil Beef Ragu over Soft Polenta",
      mealType: "lunch",
      category: "beef-pork",
      prepMin: 22,
      protein: 44,
      carbs: 42,
      fat: 14,
      calories: 480,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Asafoetida (hing) + garlic-infused olive oil + leek green leaves (no onion/garlic)",
      ingredients: [
        { name: "Extra-lean beef mince", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Quick-cook polenta", qty: "70 g", cat: "Pantry & Infused Oils" },
        { name: "Plain canned chopped tomatoes", qty: "180 g", cat: "Pantry & Infused Oils" },
        { name: "Grated carrot & shredded leek green leaves", qty: "1/2 cup + 1/3 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & asafoetida", qty: "1 tbsp + 1/8 tsp", cat: "Pantry & Infused Oils" },
        { name: "Dried oregano & aged Parmesan", qty: "1 tsp + 15 g", cat: "Dairy, Eggs & Tofu" }
      ],
      steps: [
        "Bloom asafoetida in garlic-infused oil, then brown beef mince with grated carrot, leek greens, and oregano.",
        "Add plain chopped tomatoes and simmer 8 minutes.",
        "Whisk polenta into 280 ml simmering water for 4 minutes, stir in Parmesan, and spoon beef ragu on top."
      ]
    },
    {
      id: "ln-sardine-tomato-rice-bowl",
      title: "Mediterranean Sardines, Capers & Lemon-Herb Rice",
      mealType: "lunch",
      category: "seafood",
      prepMin: 12,
      protein: 36,
      carbs: 46,
      fat: 15,
      calories: 465,
      tags: ["No Chicken", "No Mushrooms", "Omega-3 Recovery", "Quick"],
      swapNote: "Fresh parsley + chives + garlic-infused olive oil",
      ingredients: [
        { name: "Sardines in olive oil, drained", qty: "150 g", cat: "Meat & Seafood" },
        { name: "Cooked basmati rice", qty: "180 g", cat: "Pantry & Infused Oils" },
        { name: "Cucumber & cherry tomatoes (max 5)", qty: "1/2 cup + 5", cat: "Produce & Herbs" },
        { name: "Capers & lemon zest", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused olive oil & fresh chives", qty: "1 tsp + 2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Warm cooked rice with garlic-infused oil, lemon zest, capers, and chopped chives.",
        "Plate with diced cucumber, halved cherry tomatoes, and olive-oil sardines."
      ]
    },
    {
      id: "ln-tofu-peanut-rice-bowl",
      title: "Satay Peanut Crispy Tofu & Pak Choi Jasmine Bowl",
      mealType: "lunch",
      category: "plant-dairy",
      prepMin: 18,
      protein: 37,
      carbs: 48,
      fat: 18,
      calories: 500,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "Garlic-infused olive oil + scallion green tops + ginger (no shallots)",
      ingredients: [
        { name: "Extra-firm tofu, cubed", qty: "220 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Jasmine rice (uncooked)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Pak choi, quartered", qty: "150 g", cat: "Produce & Herbs" },
        { name: "Natural peanut butter & tamari", qty: "1.5 tbsp + 1.5 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused oil & grated ginger", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & lime", qty: "3 tbsp + 1/2 lime", cat: "Produce & Herbs" }
      ],
      steps: [
        "Cook jasmine rice.",
        "Crisp tofu cubes in garlic-infused oil 6–7 minutes; steam-sauté pak choi alongside for 2 minutes.",
        "Whisk peanut butter, tamari, ginger, lime juice, and 2 tbsp warm water; drizzle over bowl and top with scallion greens."
      ]
    },
    {
      id: "ln-lamb-feta-rice-salad",
      title: "Charred Lamb Strips, Feta & Mint Quinoa Bowl",
      mealType: "lunch",
      category: "beef-pork",
      prepMin: 16,
      protein: 44,
      carbs: 38,
      fat: 17,
      calories: 485,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fresh mint + chives + garlic-infused olive oil (40g feta stays low-FODMAP)",
      ingredients: [
        { name: "Lean lamb leg steaks, sliced", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Cooked quinoa", qty: "160 g", cat: "Pantry & Infused Oils" },
        { name: "Feta cheese, crumbled", qty: "35 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Cucumber & baby spinach", qty: "1/2 cup + 2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & lemon", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh mint & chives", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sear lamb strips in garlic-infused oil with cumin, salt, and pepper for 3–4 minutes.",
        "Toss quinoa, spinach, cucumber, mint, chives, and lemon.",
        "Top with charred lamb and crumbled feta."
      ]
    },
    {
      id: "ln-cod-curry-rice",
      title: "Fragrant Hing & Turmeric Coconut Cod Rice Bowl",
      mealType: "lunch",
      category: "seafood",
      prepMin: 20,
      protein: 41,
      carbs: 48,
      fat: 13,
      calories: 475,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Asafoetida (hing) + ginger + leek green leaves (zero onion/garlic curry paste)",
      ingredients: [
        { name: "Skinless cod loin, cubed", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Basmati rice (uncooked)", qty: "80 g", cat: "Pantry & Infused Oils" },
        { name: "Light canned coconut milk (1/3 cup low-FODMAP)", qty: "80 ml", cat: "Pantry & Infused Oils" },
        { name: "Green beans & leek green leaves", qty: "120 g + 1/3 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused oil, hing, turmeric & cumin", qty: "1 tbsp + 1/8 tsp + 1 tsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Cook basmati rice.",
        "Bloom asafoetida, turmeric, and cumin in garlic-infused oil; sauté leek greens and green beans 3 minutes.",
        "Pour in 80 ml coconut milk + 50 ml water, nestle cod cubes in, and simmer 5 minutes until flaky; serve with rice."
      ]
    },
    {
      id: "ln-pork-apple-free-slaw-potato",
      title: "Paprika Pork Strips, Carrot-Cabbage Slaw & Sweet Potato",
      mealType: "lunch",
      category: "beef-pork",
      prepMin: 20,
      protein: 42,
      carbs: 38,
      fat: 14,
      calories: 455,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "75g sweet potato (low-FODMAP serve) + chives + garlic-infused olive oil",
      ingredients: [
        { name: "Pork tenderloin strips", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Sweet potato, cubed (low-FODMAP portion)", qty: "75 g", cat: "Produce & Herbs" },
        { name: "Baby potatoes, cubed", qty: "120 g", cat: "Produce & Herbs" },
        { name: "Common green cabbage & carrot, shredded", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & smoked paprika", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & lime juice", qty: "2 tbsp + 1 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Roast or pan-crisp sweet and baby potatoes in half the garlic-infused oil for 10 minutes.",
        "Sear paprika-rubbed pork strips in remaining oil for 4 minutes.",
        "Toss shredded cabbage, carrot, chives, and lime juice into a crisp slaw and serve alongside pork and potatoes."
      ]
    },

    // ==================== DINNER (17) ====================
    {
      id: "dn-steak-herb-potatoes",
      title: "Garlic-Oil Seared Sirloin & Crispy Herb Potatoes",
      mealType: "dinner",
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
        { name: "Fresh chives & rosemary", qty: "2 tbsp", cat: "Produce & Herbs" },
        { name: "Baby spinach leaves", qty: "2 large handfuls", cat: "Produce & Herbs" }
      ],
      steps: [
        "Par-boil halved baby potatoes 5–6 minutes, then crisp cut-side down in 1 tbsp garlic-infused oil with rosemary.",
        "Sear seasoned sirloin 3–4 minutes per side and rest 5 minutes.",
        "Toss spinach into warm potatoes, slice steak, and finish with chives and green scallion tops."
      ]
    },
    {
      id: "dn-hing-chive-salmon",
      title: "Hing & Chive Herb-Crusted Salmon with Lemon Quinoa",
      mealType: "dinner",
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
        { name: "Garlic-infused olive oil & asafoetida", qty: "1 tbsp + 1/8 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & lemon", qty: "2 tbsp + 1/2 lemon", cat: "Produce & Herbs" }
      ],
      steps: [
        "Simmer quinoa 12–14 minutes; steam green beans the last 4 minutes.",
        "Bloom asafoetida in garlic-infused oil for 10 seconds, then sear salmon 4 minutes skin-side down + 2–3 minutes flipped.",
        "Fluff quinoa with lemon juice, green beans, and chives; plate with salmon."
      ]
    },
    {
      id: "dn-smoky-prawns-risotto",
      title: "Smoky Garlic-Oil Prawns & Aged-Parmesan Rice Bowl",
      mealType: "dinner",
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
        { name: "Red bell pepper & baby spinach", qty: "1/2 pepper + 2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & smoked paprika", qty: "1 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Aged Parmesan cheese, grated", qty: "20 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Fresh chives & lemon wedge", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Cook rice in salted water, folding in Parmesan and baby spinach at the end.",
        "Sauté diced red pepper in garlic-infused oil 3 minutes, then sear prawns with smoked paprika 2 minutes per side.",
        "Spoon prawns over creamy spinach-parmesan rice and top with chives and lemon."
      ]
    },
    {
      id: "dn-pork-mustard-polenta",
      title: "Pork Tenderloin with Mustard-Chive Jus & Polenta",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 24,
      protein: 43,
      carbs: 40,
      fat: 13,
      calories: 465,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Fresh chives + leek green leaves + garlic-infused oil (pure Dijon)",
      ingredients: [
        { name: "Lean pork tenderloin medallions", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Quick-cook polenta", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Carrots & leek green leaves", qty: "150 g + 1/2 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & pure Dijon mustard", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & thyme", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Sauté carrots and leek green leaves in half the garlic-infused oil 6–7 minutes.",
        "Whisk polenta into 300 ml simmering salted water 4–5 minutes with thyme.",
        "Sear pork 3 minutes per side, swirl Dijon + 2 tbsp water in pan for jus, and serve over polenta with chives."
      ]
    },
    {
      id: "dn-ribeye-chimichurri-potatoes",
      title: "Lean Ribeye Steak with Parsley-Chive Chimichurri",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 22,
      protein: 49,
      carbs: 36,
      fat: 22,
      calories: 550,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Post-Lift Carb Reload"],
      swapNote: "Parsley + fresh chives + garlic-infused olive oil (zero raw garlic)",
      ingredients: [
        { name: "Lean trimmed ribeye or striploin steak", qty: "220 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, roasted", qty: "210 g", cat: "Produce & Herbs" },
        { name: "Fresh flat-leaf parsley & chives, finely chopped", qty: "1/2 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & red wine vinegar", qty: "2 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Green beans", qty: "120 g", cat: "Produce & Herbs" }
      ],
      steps: [
        "Roast or air-fry halved potatoes with 1 tbsp garlic-infused oil for 18 minutes; steam green beans.",
        "Mix parsley, chives, remaining 1 tbsp garlic-infused oil, red wine vinegar, chili flakes, and salt into chimichurri.",
        "Sear steak 3–4 minutes per side, rest, slice, and spoon chimichurri over."
      ]
    },
    {
      id: "dn-sea-bass-leek-greens",
      title: "Crispy Skin Sea Bass over Buttered Leek Greens & Mash",
      mealType: "dinner",
      category: "seafood",
      prepMin: 22,
      protein: 42,
      carbs: 38,
      fat: 16,
      calories: 470,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Leek green leaves only + garlic-infused olive oil + lactose-free butter",
      ingredients: [
        { name: "Sea bass fillets (skin-on)", qty: "210 g", cat: "Meat & Seafood" },
        { name: "Floury potatoes, peeled & cubed", qty: "220 g", cat: "Produce & Herbs" },
        { name: "Leek green leaves only, thinly sliced", qty: "1 cup", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & lactose-free milk", qty: "1 tbsp + 40 ml", cat: "Dairy, Eggs & Tofu" },
        { name: "Fresh chives & lemon", qty: "2 tbsp + 1/2 lemon", cat: "Produce & Herbs" }
      ],
      steps: [
        "Boil potatoes 12 minutes, mash with lactose-free milk, chives, and salt.",
        "Wilt leek green leaves in 1 tsp garlic-infused oil.",
        "Sear sea bass skin-side down 4 minutes until crisp, flip 1.5 minutes, and serve with lemon."
      ]
    },
    {
      id: "dn-teriyaki-beef-rice-greens",
      title: "Maple-Tamari Beef Strips & Broccoli-Free Pak Choi Rice",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 18,
      protein: 46,
      carbs: 50,
      fat: 14,
      calories: 515,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Tamari + maple syrup + ginger + scallion green tops (no garlic/onion)",
      ingredients: [
        { name: "Sirloin or rump beef strips", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Jasmine rice (uncooked)", qty: "85 g", cat: "Pantry & Infused Oils" },
        { name: "Pak choi & red bell pepper", qty: "150 g + 1/2 pepper", cat: "Produce & Herbs" },
        { name: "Tamari, maple syrup & grated ginger", qty: "2 tbsp + 1 tsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused oil & spring onion green tops", qty: "1 tbsp + 3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Cook jasmine rice.",
        "Stir-fry beef strips in hot garlic-infused oil 2–3 minutes, add pak choi and red pepper for 2 minutes.",
        "Pour in tamari, maple syrup, and ginger to glaze 1 minute; serve over rice with scallion green tops."
      ]
    },
    {
      id: "dn-scallops-bacon-polenta",
      title: "Seared King Scallops, Crispy Pork Bacon & Chive Polenta",
      mealType: "dinner",
      category: "seafood",
      prepMin: 18,
      protein: 41,
      carbs: 40,
      fat: 14,
      calories: 455,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Fresh chives + garlic-infused olive oil + aged Parmesan",
      ingredients: [
        { name: "King scallops, patted dry", qty: "190 g", cat: "Meat & Seafood" },
        { name: "Lean pork back bacon, diced", qty: "40 g", cat: "Meat & Seafood" },
        { name: "Quick-cook polenta", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Aged Parmesan & garlic-infused oil", qty: "15 g + 1 tbsp", cat: "Dairy, Eggs & Tofu" },
        { name: "Fresh chives & lemon", qty: "2 tbsp + 1/2 lemon", cat: "Produce & Herbs" }
      ],
      steps: [
        "Crisp diced bacon in a skillet and set aside; cook polenta 4 minutes with Parmesan.",
        "Sear dry scallops in garlic-infused oil 90 seconds per side until caramelized.",
        "Plate over polenta with bacon, lemon juice, and chives."
      ]
    },
    {
      id: "dn-lamb-cutlets-roast-veg",
      title: "Rosemary Lamb Cutlets with Roasted Carrots & Quinoa",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 24,
      protein: 45,
      carbs: 38,
      fat: 20,
      calories: 515,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Garlic-infused olive oil + rosemary + scallion green tops",
      ingredients: [
        { name: "Trimmed lamb cutlets", qty: "210 g", cat: "Meat & Seafood" },
        { name: "Dry quinoa", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Carrots & baby spinach", qty: "160 g + 2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & rosemary", qty: "1.5 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & lemon", qty: "2 tbsp + 1/2 lemon", cat: "Produce & Herbs" }
      ],
      steps: [
        "Roast carrot batons in 1 tbsp garlic-infused oil and rosemary at 200°C for 18 minutes; simmer quinoa.",
        "Sear lamb cutlets 3 minutes per side in remaining oil and rest 4 minutes.",
        "Toss quinoa with spinach, lemon, and scallion green tops; serve with lamb and carrots."
      ]
    },
    {
      id: "dn-miso-ginger-salmon-rice",
      title: "Maple-Miso Glazed Salmon with Pak Choi & Jasmine Rice",
      mealType: "dinner",
      category: "seafood",
      prepMin: 20,
      protein: 44,
      carbs: 50,
      fat: 18,
      calories: 535,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Omega-3 Recovery", "Quick"],
      swapNote: "White miso (1 tbsp is low-FODMAP) + ginger + scallion green tops",
      ingredients: [
        { name: "Salmon fillets", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Jasmine rice (uncooked)", qty: "85 g", cat: "Pantry & Infused Oils" },
        { name: "Pak choi", qty: "150 g", cat: "Produce & Herbs" },
        { name: "White miso paste, maple syrup & tamari", qty: "1 tbsp + 1 tsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Garlic-infused oil, ginger & scallion green tops", qty: "1 tsp + 1 tsp + 3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Cook jasmine rice.",
        "Mix miso, maple syrup, tamari, and ginger; brush on salmon and bake/air-fry at 200°C for 10–11 minutes.",
        "Sauté pak choi in garlic-infused oil 3 minutes; serve with rice, salmon, and scallion greens."
      ]
    },
    {
      id: "dn-tofu-ginger-pepper-stirfry",
      title: "Sizzling Pepper-Crusted Tofu & Rice Noodle Stir-Fry",
      mealType: "dinner",
      category: "plant-dairy",
      prepMin: 18,
      protein: 37,
      carbs: 50,
      fat: 16,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "Asafoetida (hing) + garlic-infused oil + spring onion green tops",
      ingredients: [
        { name: "Extra-firm tofu, cubed", qty: "230 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Flat rice noodles (dry)", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Red bell pepper & pak choi", qty: "1/2 pepper + 140 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & hing", qty: "1 tbsp + 1/8 tsp", cat: "Pantry & Infused Oils" },
        { name: "Tamari, black pepper & sesame oil", qty: "1.5 tbsp + 1 tsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Soak or boil rice noodles until just tender.",
        "Bloom hing in garlic-infused oil, crisp tofu cubes 6 minutes, then toss in pepper, pak choi, noodles, and tamari.",
        "Finish with sesame oil, plenty of cracked black pepper, and green scallion tops."
      ]
    },
    {
      id: "dn-pork-chop-sage-potato",
      title: "Garlic-Oil Pork Loin Chop, Green Beans & Mash",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 24,
      protein: 46,
      carbs: 38,
      fat: 16,
      calories: 485,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Garlic-infused olive oil + fresh sage + chives (lactose-free mash)",
      ingredients: [
        { name: "Lean boneless pork loin chop", qty: "210 g", cat: "Meat & Seafood" },
        { name: "Potatoes, peeled & cubed", qty: "220 g", cat: "Produce & Herbs" },
        { name: "Green beans", qty: "140 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & lactose-free milk", qty: "1 tbsp + 40 ml", cat: "Dairy, Eggs & Tofu" },
        { name: "Fresh sage & chives", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Boil potatoes 12 minutes and mash with lactose-free milk, half the garlic-infused oil, and chives.",
        "Sear seasoned pork chop in remaining oil with sage leaves for 4 minutes per side; rest 4 minutes.",
        "Steam green beans and plate together."
      ]
    },
    {
      id: "dn-beef-burger-bowl-fries",
      title: "Deconstructed Lean Beef Burger Bowl & Crisp Oven Fries",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 24,
      protein: 47,
      carbs: 40,
      fat: 18,
      calories: 515,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Aged cheddar + pure Dijon + scallion green tops (no wheat bun or onion rings)",
      ingredients: [
        { name: "Extra-lean beef mince (5% fat)", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Potatoes, cut into thin fries", qty: "220 g", cat: "Produce & Herbs" },
        { name: "Aged cheddar cheese, grated", qty: "25 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Baby spinach, diced tomato & gherkin", qty: "2 handfuls + 1/2 + 2", cat: "Produce & Herbs" },
        { name: "Garlic-infused oil, Dijon & scallion green tops", qty: "1 tbsp + 1 tsp + 3 tbsp", cat: "Pantry & Infused Oils" }
      ],
      steps: [
        "Toss potato fries in garlic-infused oil and salt; bake/air-fry at 210°C for 18 minutes.",
        "Form beef into a burger patty or sear loose mince 5 minutes; melt aged cheddar over the top.",
        "Serve over spinach, diced tomato, chopped gherkin, Dijon drizzle, and scallion green tops."
      ]
    },
    {
      id: "dn-cod-paprika-potato-bake",
      title: "One-Pan Paprika Cod, Olive & Baby Potato Traybake",
      mealType: "dinner",
      category: "seafood",
      prepMin: 25,
      protein: 42,
      carbs: 36,
      fat: 14,
      calories: 445,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein"],
      swapNote: "Garlic-infused olive oil + black olives + fresh chives (zero onion)",
      ingredients: [
        { name: "Cod loin fillets", qty: "210 g", cat: "Meat & Seafood" },
        { name: "Baby potatoes, thinly sliced", qty: "200 g", cat: "Produce & Herbs" },
        { name: "Red bell pepper & pitted black olives", qty: "1/2 pepper + 6 olives", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & smoked paprika", qty: "1.5 tbsp + 1 tsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives & lemon slices", qty: "2 tbsp + 2 slices", cat: "Produce & Herbs" }
      ],
      steps: [
        "Toss potato slices and red pepper in garlic-infused oil and paprika; roast at 200°C for 15 minutes.",
        "Nestle cod fillets, olives, and lemon slices onto the tray and bake 10 minutes more until cod flakes.",
        "Scatter with fresh chives."
      ]
    },
    {
      id: "dn-prawn-ginger-rice-bowl",
      title: "Garlic-Oil & Chilli Tiger Prawns over Coconut-Lime Rice",
      mealType: "dinner",
      category: "seafood",
      prepMin: 18,
      protein: 40,
      carbs: 48,
      fat: 15,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + scallion green tops + lime zest",
      ingredients: [
        { name: "Raw tiger prawns, peeled", qty: "200 g", cat: "Meat & Seafood" },
        { name: "Jasmine rice (uncooked)", qty: "80 g", cat: "Pantry & Infused Oils" },
        { name: "Light coconut milk (low-FODMAP 60 ml)", qty: "60 ml", cat: "Pantry & Infused Oils" },
        { name: "Green beans & baby spinach", qty: "100 g + 1 handful", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil, chilli flakes & lime", qty: "1 tbsp + pinch + 1/2 lime", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops", qty: "3 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Simmer jasmine rice in 60 ml coconut milk + 120 ml water until fluffy; fold in lime zest.",
        "Sear prawns and green beans in garlic-infused oil and chilli flakes for 4 minutes.",
        "Wilt spinach alongside and serve over coconut-lime rice with scallion green tops."
      ]
    },
    {
      id: "dn-egg-fried-tofu-rice",
      title: "High-Protein Egg & Crispy Tofu Fried Rice",
      mealType: "dinner",
      category: "plant-dairy",
      prepMin: 16,
      protein: 38,
      carbs: 48,
      fat: 16,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "Plant-Based", "Quick"],
      swapNote: "Asafoetida (hing) + garlic-infused oil + spring onion green tops",
      ingredients: [
        { name: "Extra-firm tofu, diced", qty: "170 g", cat: "Dairy, Eggs & Tofu" },
        { name: "Large eggs", qty: "2 eggs", cat: "Dairy, Eggs & Tofu" },
        { name: "Cold cooked jasmine rice", qty: "190 g", cat: "Pantry & Infused Oils" },
        { name: "Grated carrot & frozen peas (1 tbsp max) or edamame", qty: "1/2 cup + 60 g", cat: "Produce & Herbs" },
        { name: "Garlic-infused oil, hing & tamari", qty: "1 tbsp + 1/8 tsp + 1.5 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Spring onion green tops & sesame oil", qty: "4 tbsp + 1 tsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Crisp diced tofu in garlic-infused oil and hing for 5 minutes; push aside and scramble eggs.",
        "Toss in cold rice, carrot, edamame, and tamari; stir-fry 3–4 minutes on high heat.",
        "Finish with sesame oil and plenty of spring onion green tops."
      ]
    },
    {
      id: "dn-steak-quinoa-roasted-pepper",
      title: "Balsamic Rump Steak, Roasted Peppers & Chive Quinoa",
      mealType: "dinner",
      category: "beef-pork",
      prepMin: 20,
      protein: 48,
      carbs: 38,
      fat: 16,
      calories: 495,
      tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
      swapNote: "Garlic-infused olive oil + fresh chives + balsamic reduction",
      ingredients: [
        { name: "Lean rump steak", qty: "220 g", cat: "Meat & Seafood" },
        { name: "Dry quinoa", qty: "75 g", cat: "Pantry & Infused Oils" },
        { name: "Red & yellow bell peppers, sliced", qty: "1 pepper", cat: "Produce & Herbs" },
        { name: "Baby spinach", qty: "2 handfuls", cat: "Produce & Herbs" },
        { name: "Garlic-infused olive oil & balsamic vinegar", qty: "1 tbsp + 1 tbsp", cat: "Pantry & Infused Oils" },
        { name: "Fresh chives", qty: "2 tbsp", cat: "Produce & Herbs" }
      ],
      steps: [
        "Simmer quinoa 12–14 minutes.",
        "Sauté sliced peppers in half the garlic-infused oil 5 minutes until charred.",
        "Sear steak 3 minutes per side, rest, slice, and glaze pan with balsamic; toss quinoa with spinach and chives."
      ]
    }
  ]
};
