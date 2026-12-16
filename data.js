// Program, Form Cues, Low-FODMAP Onion & Garlic Swaps, and High-Protein Recipes

window.APP_DATA = {
  STARTER_WEIGHTS_KG: {
    squat: 40,
    deadlift: 60,
    cleanpress: 30,
    overheadpress: 25
  },

  GOAL_WEIGHTS_KG: {
    squat: 85,
    deadlift: 100,
    cleanpress: 35,
    overheadpress: 35
  },

  ACCESSORY_WEIGHTS_KG: {
    row_a: 35,
    db_incline_a: 16,
    lat_pulldown_b: 40,
    db_lunge_b: 12
  },

  PROGRAM_DAYS: {
    A: {
      code: "SESSION 1",
      title: "Squat, Clean & Press + Dumbbell & Machine Mix (~45 min)",
      focus: "Session 1 of 2 (~45 min total) — barbell strength first, followed by cable/machine back work, dumbbell pressing, and cardio machine intervals.",
      warmup: [
        "3 min brisk row, bike, or treadmill walk to raise core temp",
        "90/90 Hip Switches × 6/side + World's Greatest Stretch × 4/side",
        "Empty-bar Good Mornings × 8, Front-Rack Elbows-Up Stretch × 20s, Goblet Squat Pry × 5"
      ],
      exercises: [
        {
          id: "squat_a",
          liftKey: "squat",
          isBarbell: true,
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
          isBarbell: true,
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
          isBarbell: false,
          fixedKg: 35,
          animKey: "cable_row",
          name: "Seated Cable or Chest-Supported Machine Row",
          sets: 3,
          reps: 10,
          multiplier: 1.0,
          cue: "Keep chest tall, pull handles to lower ribs, and squeeze shoulder blades for 1 second.",
          restSec: 75
        },
        {
          id: "db_incline_a",
          liftKey: null,
          isBarbell: false,
          fixedKg: 16,
          animKey: "db_incline_press",
          name: "Incline Dumbbell Press (per dumbbell)",
          sets: 3,
          reps: 10,
          multiplier: 1.0,
          cue: "Set bench ~30°, tuck elbows slightly at 45°, lower to chest level and press smoothly.",
          restSec: 75
        }
      ],
      conditioning: {
        title: "Cardio Machine Intervals (Rower, Bike or SkiErg)",
        preset: "interval:60:30:5",
        summaryMeta: "~8 min · Rower / Bike / SkiErg",
        animKey: "machine_cardio",
        prescription: "Pick Rower, Assault/Stationary Bike, or SkiErg: 5 rounds of 60s brisk effort / 30s easy recovery spin.",
        target: "Smooth, repeatable pace (~8 min) so the full session wraps right around 45 minutes."
      }
    },

    B: {
      code: "SESSION 2",
      title: "Deadlift, Squat, Overhead Press + Machine & Dumbbell Mix (~45 min)",
      focus: "Session 2 of 2 (~45 min total) — deadlift hinge strength, paused back squat, strict barbell overhead press, lat pulldown machine, dumbbell lunges, and incline climb.",
      warmup: [
        "3 min easy bike/erg or brisk incline walk",
        "Cat-Cow × 8 + Band Pull-Aparts × 15 + Glute Bridges × 10",
        "Dowel / Empty-Bar Hip Hinge × 10 + 3×3 Hang Muscle Cleans (empty bar)"
      ],
      exercises: [
        {
          id: "deadlift_b",
          liftKey: "deadlift",
          isBarbell: true,
          animKey: "deadlift",
          name: "Conventional Deadlift",
          sets: 3,
          reps: 5,
          multiplier: 1.0,
          cue: "Pull slack out of the bar until plates click, lats in back pockets, push the floor away.",
          restSec: 150
        },
        {
          id: "tempo_squat_b",
          liftKey: "squat",
          isBarbell: true,
          animKey: "paused_squat",
          name: "Paused Back Squat (Technique Builder)",
          sets: 3,
          reps: 4,
          multiplier: 0.8,
          cue: "80% of working squat. 2-second pause in the hole without losing tightness — reinforces Session 1 squat.",
          restSec: 120
        },
        {
          id: "overheadpress_b",
          liftKey: "overheadpress",
          isBarbell: true,
          animKey: "overhead_press",
          name: "Barbell Overhead Press",
          sets: 3,
          reps: 5,
          multiplier: 1.0,
          cue: "Strict standing press from upper chest — squeeze glutes, brace core, tuck chin back and press straight up.",
          restSec: 120
        },
        {
          id: "lat_pulldown_b",
          liftKey: null,
          isBarbell: false,
          fixedKg: 40,
          animKey: "lat_pulldown",
          name: "Lat Pulldown Machine",
          sets: 3,
          reps: 10,
          multiplier: 1.0,
          cue: "Slightly wider than shoulder grip, drive elbows down to upper chest without swinging torso.",
          restSec: 75
        },
        {
          id: "db_lunge_b",
          liftKey: null,
          isBarbell: false,
          fixedKg: 12,
          animKey: "db_lunge",
          name: "Dumbbell Reverse Lunges (per dumbbell, 10/leg)",
          sets: 2,
          reps: 10,
          multiplier: 1.0,
          cue: "Hold dumbbells at sides, step back softly, keep front shin upright, drive through front heel.",
          restSec: 60
        }
      ],
      conditioning: {
        title: "Dumbbell Farmer's Carry + Machine Climb",
        preset: "rest:360",
        summaryMeta: "~7 min · StairMaster / Incline + Carry",
        animKey: "db_carry_machine",
        prescription: "2 × 25m Heavy Dumbbell Farmer's Carry (tall posture), then 6 min steady Incline Treadmill Walk (6–10%) or StairMaster climb.",
        target: "Steady controlled breathing (~7 min) to build aerobic fitness & grip without exceeding ~45 min total."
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

    overhead_press: {
      title: "Barbell Overhead Press",
      badge: "Upper-Body Strength",
      equipment: "Barbell (Front Rack → Strict Overhead Lockout)",
      cycleMs: 3600,
      propType: "barbell",
      cues: [
        "Set grip just outside shoulders with wrists stacked straight over forearms.",
        "Squeeze glutes, brace abs tight, and keep knees locked (no leg drive).",
        "Tuck chin slightly back so bar travels straight up past your face.",
        "Push head slightly forward at the top with biceps by ears, then lower smoothly to collarbones."
      ],
      frames: [
        { t: 0.0, label: "1. Brace in Front Rack", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] },
        { t: 0.25, label: "2. Clear Chin & Press", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [168, 38], elbow: [180, 44], hand: [175, 32], bar: [175, 30] },
        { t: 0.52, label: "3. Strong Overhead Lockout", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 34], hand: [172, 14], bar: [172, 12] },
        { t: 0.85, label: "4. Controlled Lower", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] },
        { t: 1.0, label: "1. Reset & Breathe", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [174, 38], elbow: [194, 62], hand: [178, 58], bar: [178, 56] }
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
      title: "Conditioning Cycle (Air Squat & Push-Up)",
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
    },

    cable_row: {
      title: "Seated Cable or Machine Row",
      badge: "Machine Upper-Back",
      equipment: "Cable Row or Chest-Supported Machine",
      cycleMs: 2800,
      propType: "kettlebell",
      cues: [
        "Sit upright with tall chest and slight knee bend against footplate.",
        "Pull elbows straight back along your sides toward lower ribs without leaning far back.",
        "Pause 1 second squeezing shoulder blades together, then reach forward under control."
      ],
      frames: [
        { t: 0.0, label: "1. Full Reach Setup", ankle: [222, 192], knee: [184, 166], hip: [134, 168], shoulder: [148, 114], head: [152, 92], elbow: [182, 120], hand: [214, 124], bar: [218, 124] },
        { t: 0.45, label: "2. Pull Elbows to Ribs", ankle: [222, 192], knee: [184, 166], hip: [134, 168], shoulder: [134, 112], head: [138, 90], elbow: [114, 134], hand: [152, 136], bar: [156, 136] },
        { t: 0.62, label: "3. Squeeze Back (1s)", ankle: [222, 192], knee: [184, 166], hip: [134, 168], shoulder: [134, 112], head: [138, 90], elbow: [114, 134], hand: [152, 136], bar: [156, 136] },
        { t: 1.0, label: "4. Controlled Return", ankle: [222, 192], knee: [184, 166], hip: [134, 168], shoulder: [148, 114], head: [152, 92], elbow: [182, 120], hand: [214, 124], bar: [218, 124] }
      ]
    },

    db_incline_press: {
      title: "Incline Dumbbell Press",
      badge: "Dumbbell Accessory",
      equipment: "Pair of Dumbbells + 30° Incline Bench",
      cycleMs: 3000,
      propType: "barbell",
      cues: [
        "Plant feet firmly, squeeze shoulder blades onto the bench pad.",
        "Lower dumbbells smoothly with elbows angled ~45° from ribs until near outer chest.",
        "Press dumbbells up and slightly inward over upper chest without locking shoulders forward."
      ],
      frames: [
        { t: 0.0, label: "1. Top Start Position", ankle: [216, 198], knee: [204, 162], hip: [164, 164], shoulder: [130, 126], head: [118, 108], elbow: [142, 92], hand: [148, 60], bar: [148, 58] },
        { t: 0.45, label: "2. Controlled Lower", ankle: [216, 198], knee: [204, 162], hip: [164, 164], shoulder: [130, 126], head: [118, 108], elbow: [122, 140], hand: [138, 114], bar: [138, 112] },
        { t: 0.88, label: "3. Smooth Drive Up", ankle: [216, 198], knee: [204, 162], hip: [164, 164], shoulder: [130, 126], head: [118, 108], elbow: [142, 92], hand: [148, 60], bar: [148, 58] },
        { t: 1.0, label: "1. Reset", ankle: [216, 198], knee: [204, 162], hip: [164, 164], shoulder: [130, 126], head: [118, 108], elbow: [142, 92], hand: [148, 60], bar: [148, 58] }
      ]
    },

    lat_pulldown: {
      title: "Lat Pulldown Machine",
      badge: "Machine Upper-Back",
      equipment: "Lat Pulldown Cable Machine",
      cycleMs: 2900,
      propType: "barbell",
      cues: [
        "Lock thighs snugly under knee pad and sit tall with slight chest lift.",
        "Initiate by pulling shoulders down away from ears, then drive elbows toward hips.",
        "Bring bar to upper chest/collarbone and let arms extend smoothly overhead."
      ],
      frames: [
        { t: 0.0, label: "1. Overhead Reach", ankle: [176, 198], knee: [192, 158], hip: [152, 158], shoulder: [152, 104], head: [154, 82], elbow: [156, 62], hand: [160, 26], bar: [160, 24] },
        { t: 0.48, label: "2. Drive Elbows Down", ankle: [176, 198], knee: [192, 158], hip: [152, 158], shoulder: [148, 106], head: [152, 84], elbow: [146, 124], hand: [162, 94], bar: [162, 92] },
        { t: 0.65, label: "3. Chest Squeeze", ankle: [176, 198], knee: [192, 158], hip: [152, 158], shoulder: [148, 106], head: [152, 84], elbow: [146, 124], hand: [162, 94], bar: [162, 92] },
        { t: 1.0, label: "4. Controlled Extension", ankle: [176, 198], knee: [192, 158], hip: [152, 158], shoulder: [152, 104], head: [154, 82], elbow: [156, 62], hand: [160, 26], bar: [160, 24] }
      ]
    },

    db_lunge: {
      title: "Dumbbell Reverse Lunges",
      badge: "Dumbbell Single-Leg",
      equipment: "Pair of Dumbbells held at sides",
      cycleMs: 3200,
      propType: "kettlebell",
      cues: [
        "Stand tall holding dumbbells at your sides with braced core.",
        "Step one foot back softly, lowering back knee toward the floor (90°/90° knee angles).",
        "Drive through your front heel to stand tall and alternate legs."
      ],
      frames: [
        { t: 0.0, label: "1. Tall Start", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 86], hand: [172, 114], bar: [172, 118] },
        { t: 0.45, label: "2. 90/90 Lunge Bottom", ankle: [188, 198], knee: [194, 156], hip: [152, 150], shoulder: [158, 102], head: [164, 82], elbow: [158, 130], hand: [158, 158], bar: [158, 162] },
        { t: 0.88, label: "3. Drive Through Front Heel", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 86], hand: [172, 114], bar: [172, 118] },
        { t: 1.0, label: "1. Switch Legs", ankle: [170, 198], knee: [173, 152], hip: [168, 108], shoulder: [171, 58], head: [175, 38], elbow: [172, 86], hand: [172, 114], bar: [172, 118] }
      ]
    },

    machine_cardio: {
      title: "Cardio Machine Intervals (Rower / Bike / SkiErg)",
      badge: "Machine Conditioning",
      equipment: "Rower, Assault Bike, Stationary Bike, or SkiErg",
      cycleMs: 2200,
      propType: "kettlebell",
      cues: [
        "Rower: Push hard with legs first, lean back slightly, then pull handle to lower ribs.",
        "Bike / SkiErg: Maintain smooth rhythmic breathing during 60s work efforts.",
        "Use the 30s recovery spin/rest to bring heart rate down before the next round."
      ],
      frames: [
        { t: 0.0, label: "1. Catch / Drive Setup", ankle: [216, 192], knee: [204, 154], hip: [158, 166], shoulder: [182, 116], head: [192, 96], elbow: [196, 128], hand: [216, 132], bar: [220, 132] },
        { t: 0.48, label: "2. Full Leg Drive & Pull", ankle: [216, 192], knee: [178, 174], hip: [122, 168], shoulder: [104, 118], head: [102, 96], elbow: [92, 136], hand: [124, 138], bar: [128, 138] },
        { t: 0.92, label: "3. Smooth Recovery", ankle: [216, 192], knee: [204, 154], hip: [158, 166], shoulder: [182, 116], head: [192, 96], elbow: [196, 128], hand: [216, 132], bar: [220, 132] },
        { t: 1.0, label: "1. Next Stroke", ankle: [216, 192], knee: [204, 154], hip: [158, 166], shoulder: [182, 116], head: [192, 96], elbow: [196, 128], hand: [216, 132], bar: [220, 132] }
      ]
    },

    db_carry_machine: {
      title: "Heavy Dumbbell Carry + Incline Climb",
      badge: "Carry & Machine",
      equipment: "Heavy Dumbbells + Treadmill Incline / StairMaster",
      cycleMs: 2800,
      propType: "kettlebell",
      cues: [
        "Farmer's Carry: Pack shoulders down, brace core, walk briskly without side-to-side sway.",
        "Machine Climb: Keep upright posture on Treadmill (6–10% incline) or StairMaster without slouching onto rails."
      ],
      frames: [
        { t: 0.0, label: "1. Tall Carry Posture", ankle: [164, 198], knee: [170, 152], hip: [168, 108], shoulder: [170, 58], head: [174, 38], elbow: [170, 88], hand: [170, 118], bar: [170, 124] },
        { t: 0.50, label: "2. Brisk March Step", ankle: [184, 194], knee: [186, 150], hip: [170, 108], shoulder: [172, 58], head: [176, 38], elbow: [172, 88], hand: [172, 118], bar: [172, 124] },
        { t: 1.0, label: "1. Steady Stride", ankle: [164, 198], knee: [170, 152], hip: [168, 108], shoulder: [170, 58], head: [174, 38], elbow: [170, 88], hand: [170, 118], bar: [170, 124] }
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
    },
    {
      lift: "Overhead Press",
      animKey: "overhead_press",
      badge: "Upper Body Pillar",
      subtitle: "Strict standing lockout & shoulder stability",
      cues: [
        "Take bar out of rack across collarbones with elbows slightly in front of the bar.",
        "Stack wrists over elbows, brace abs, and squeeze glutes hard so lower back doesn't arch.",
        "Pull chin slightly back to clear the face, then drive straight up until shoulders shrug slightly at lockout.",
        "Return-to-barbell tip: Treat every rep like the first — reset your breath at shoulder height."
      ]
    }
  ],

  ONION_GARLIC_SWAPS: [
    {
      avoid: "Garlic Cloves & Garlic Powder",
      use: "Garlic-Infused Olive Oil",
      note: "Sold in most supermarkets — gives full garlic flavour in the pan with zero gut triggers."
    },
    {
      avoid: "White, Yellow & Red Onion Bulbs",
      use: "Spring Onion Green Tops",
      note: "Just snip and use the green tops; leave out the white bulb."
    },
    {
      avoid: "Shallots & Leek Bulbs",
      use: "Fresh or Dried Chives",
      note: "Easy shortcut for eggs, potatoes, salmon, and steak."
    },
    {
      avoid: "Onion & Garlic Seasoning",
      use: "Smoked Paprika, Soy Sauce & Lemon",
      note: "Simple everyday flavour boosters that keep every meal Low-FODMAP."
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
      { name: "Smoked salmon", short: "Smoked Salmon", qty: "90 g", cat: "Meat & Seafood", p: 20, f: 5, category: "seafood" },
      { name: "Lean bacon medallions", short: "Bacon", qty: "110 g", cat: "Meat & Seafood", p: 24, f: 4, category: "beef-pork" },
      { name: "Lean beef mince", short: "Beef", qty: "130 g", cat: "Meat & Seafood", p: 26, f: 6, category: "beef-pork" },
      { name: "Lean pork mince", short: "Pork", qty: "130 g", cat: "Meat & Seafood", p: 25, f: 7, category: "beef-pork" },
      { name: "Sirloin steak strips", short: "Steak", qty: "140 g", cat: "Meat & Seafood", p: 29, f: 7, category: "beef-pork" },
      { name: "Cooked king prawns", short: "Prawn", qty: "120 g", cat: "Meat & Seafood", p: 24, f: 2, category: "seafood" },
      { name: "Tinned tuna, drained", short: "Tuna", qty: "110 g", cat: "Meat & Seafood", p: 25, f: 1, category: "seafood" },
      { name: "Extra-firm tofu, crumbled", short: "Tofu", qty: "200 g", cat: "Dairy, Eggs & Tofu", p: 22, f: 9, category: "plant-dairy" }
    ];

    const savoryStyles = [
      { style: "& Chive Scrambled Eggs", side: "Baby spinach", sideQty: "1 handful", carb: "Gluten-free toast", carbQty: "2 slices", carbs: 28, prep: 8, swap: "Garlic-infused olive oil + chives" },
      { style: "& Spinach Omelette", side: "Mature cheddar, grated", sideQty: "25 g", carb: "Baby spinach", carbQty: "1 handful", carbs: 6, prep: 8, swap: "Chives + spring onion green tops" },
      { style: "& Crispy Potato Hash", side: "Baby potatoes, diced", sideQty: "160 g", carb: "Red pepper, diced", carbQty: "1/2 pepper", carbs: 30, prep: 15, swap: "Garlic-infused olive oil + spring onion green tops" },
      { style: "& Tomato Egg Pan", side: "Cherry tomatoes (4–5 halved)", sideQty: "5 tomatoes", carb: "Gluten-free toast", carbQty: "2 slices", carbs: 28, prep: 10, swap: "Garlic-infused olive oil + chives" }
    ];

    const pool = [];
    for (const prot of savoryProteins) {
      for (const st of savoryStyles) {
        const pTotal = prot.p + 18;
        const fTotal = prot.f + 12;
        pool.push({
          title: `${prot.short} ${st.style}`,
          mealType: "breakfast",
          category: prot.category,
          prepMin: st.prep,
          protein: pTotal,
          carbs: st.carbs,
          fat: fTotal,
          calories: pTotal * 4 + st.carbs * 4 + fTotal * 9,
          tags: ["No Chicken", "No Mushrooms", pTotal >= 40 ? "40g+ Protein" : "Quick"],
          swapNote: st.swap,
          ingredients: [
            { name: prot.name, qty: prot.qty, cat: prot.cat },
            { name: "Large eggs", qty: "3 eggs", cat: "Dairy, Eggs & Tofu" },
            { name: st.side, qty: st.sideQty, cat: st.side.includes("cheddar") ? "Dairy, Eggs & Tofu" : "Produce & Herbs" },
            { name: st.carb, qty: st.carbQty, cat: st.carb.includes("toast") ? "Pantry & Infused Oils" : "Produce & Herbs" },
            { name: "Garlic-infused olive oil & chives", qty: "1 tsp + 1 tbsp", cat: "Pantry & Infused Oils" }
          ],
          steps: [
            `Heat garlic-infused olive oil in a frying pan and cook ${prot.name.toLowerCase()} with ${st.side.toLowerCase()} for 3–5 minutes.`,
            `Add whisked eggs, cook until just set, sprinkle with chives, and serve${st.carb.includes("toast") ? " with toast" : ""}.`
          ]
        });
      }
    }

    const sweetBases = [
      { name: "Greek Yoghurt Protein Bowl", base: "Greek yoghurt", baseQty: "200 g", baseCat: "Dairy, Eggs & Tofu", extra: "Rolled oats", extraQty: "40 g", p: 45, c: 42, f: 11, prep: 4 },
      { name: "Protein Porridge", base: "Rolled oats + milk", baseQty: "60 g + 250 ml", baseCat: "Pantry & Infused Oils", extra: "Whey protein", extraQty: "30 g", p: 40, c: 48, f: 10, prep: 6 },
      { name: "Cottage Cheese & Berry Bowl", base: "Cottage cheese", baseQty: "200 g", baseCat: "Dairy, Eggs & Tofu", extra: "Rolled oats", extraQty: "35 g", p: 40, c: 38, f: 10, prep: 4 },
      { name: "High-Protein Breakfast Shake", base: "Milk + rolled oats", baseQty: "280 ml + 35 g", baseCat: "Dairy, Eggs & Tofu", extra: "Whey protein", extraQty: "35 g", p: 42, c: 38, f: 10, prep: 3 }
    ];

    const sweetToppings = [
      { label: "Banana & Peanut Butter", fruit: "Firm banana, sliced", fruitQty: "1 small", nut: "Peanut butter", swap: "Firm banana + peanut butter" },
      { label: "Blueberry & Maple", fruit: "Blueberries", fruitQty: "70 g", nut: "Maple syrup & walnuts", swap: "Blueberries + pure maple syrup" },
      { label: "Strawberry & Honey", fruit: "Strawberries, sliced", fruitQty: "100 g", nut: "Pumpkin seeds", swap: "Strawberries + pumpkin seeds" },
      { label: "Kiwi & Chia", fruit: "Green kiwi, sliced", fruitQty: "2 kiwis", nut: "Chia seeds", swap: "Green kiwi + chia seeds" }
    ];

    for (const sb of sweetBases) {
      for (const st of sweetToppings) {
        const needsExtraWhey = !sb.extra.includes("Whey");
        const ings = [
          { name: sb.base, qty: sb.baseQty, cat: sb.baseCat },
          { name: sb.extra, qty: sb.extraQty, cat: "Pantry & Infused Oils" }
        ];
        if (needsExtraWhey) {
          ings.push({ name: "Vanilla whey protein", qty: "1 scoop (25 g)", cat: "Pantry & Infused Oils" });
        }
        ings.push({ name: st.fruit, qty: st.fruitQty, cat: "Produce & Herbs" });
        ings.push({ name: st.nut, qty: "1 tbsp", cat: "Pantry & Infused Oils" });

        pool.push({
          title: `${st.label} ${sb.name}`,
          mealType: "breakfast",
          category: "plant-dairy",
          prepMin: sb.prep,
          protein: sb.p,
          carbs: sb.c,
          fat: sb.f,
          calories: sb.p * 4 + sb.c * 4 + sb.f * 9,
          tags: ["No Chicken", "No Mushrooms", "40g+ Protein", "Quick"],
          swapNote: st.swap,
          ingredients: ings,
          steps: [
            `Mix ${sb.base.toLowerCase()} with ${sb.extra.toLowerCase()}${needsExtraWhey ? " and whey protein" : ""} in a bowl${sb.name.includes("Shake") ? " or blender" : ""}.`,
            `Top with ${st.fruit.toLowerCase()} and ${st.nut.toLowerCase()}.`
          ]
        });
      }
    }
    return pool;
  }

  function buildSimpleAsianPool(mealType) {
    const proteins = [
      { name: "Lean beef mince", short: "Beef Mince", qty: "200 g", cat: "Meat & Seafood", p: 44, f: 11, category: "beef-pork" },
      { name: "Sirloin steak strips", short: "Steak", qty: "200 g", cat: "Meat & Seafood", p: 46, f: 12, category: "beef-pork" },
      { name: "Pork loin strips", short: "Pork", qty: "200 g", cat: "Meat & Seafood", p: 44, f: 9, category: "beef-pork" },
      { name: "Salmon fillets", short: "Salmon", qty: "190 g", cat: "Meat & Seafood", p: 41, f: 16, category: "seafood" },
      { name: "King prawns, peeled", short: "Prawn", qty: "200 g", cat: "Meat & Seafood", p: 40, f: 5, category: "seafood" },
      { name: "Extra-firm tofu, cubed", short: "Crispy Tofu", qty: "225 g", cat: "Dairy, Eggs & Tofu", p: 36, f: 14, category: "plant-dairy" }
    ];

    const carbs = [
      { name: "Cooked jasmine or basmati rice (pouch or boiled)", short: "Rice Bowl", qty: "200 g", c: 50 },
      { name: "Rice noodles (dry)", short: "Noodle Stir-Fry", qty: "75 g", c: 50 }
    ];

    const vegOptions = [
      { veg: "Pak choi & sliced carrot", shortVeg: "Pak Choi" },
      { veg: "Green beans & red pepper", shortVeg: "Greens & Pepper" },
      { veg: "Baby spinach & cucumber", shortVeg: "Spinach" }
    ];

    const flavors = [
      { label: "Soy & Ginger", sauce: "Soy sauce (or tamari) + grated ginger", swap: "Garlic-infused olive oil + spring onion green tops" },
      { label: "Sweet Chilli & Lime", sauce: "Sweet chilli sauce + lime juice", swap: "Garlic-infused olive oil + spring onion green tops" },
      { label: "Peanut Satay", sauce: "Peanut butter + soy sauce + splash of water", swap: "Garlic-infused olive oil + spring onion green tops" }
    ];

    const pool = [];
    for (let i = 0; i < proteins.length; i++) {
      for (let j = 0; j < carbs.length; j++) {
        for (let k = 0; k < vegOptions.length; k++) {
          const prot = proteins[i];
          const carb = carbs[j];
          const veg = vegOptions[k];
          const flav = flavors[(i + j + k) % flavors.length];
          pool.push({
            title: `${flav.label} ${prot.short} & ${veg.shortVeg} ${carb.short}`,
            mealType,
            category: prot.category,
            prepMin: 15,
            protein: prot.p,
            carbs: carb.c,
            fat: prot.f + 4,
            calories: prot.p * 4 + carb.c * 4 + (prot.f + 4) * 9,
            tags: ["No Chicken", "No Mushrooms", prot.p >= 40 ? "40g+ Protein" : "Quick", "Quick"],
            swapNote: flav.swap,
            ingredients: [
              { name: prot.name, qty: prot.qty, cat: prot.cat },
              { name: carb.name, qty: carb.qty, cat: "Pantry & Infused Oils" },
              { name: veg.veg, qty: "150 g (2 handfuls)", cat: "Produce & Herbs" },
              { name: flav.sauce, qty: "1.5 tbsp", cat: "Pantry & Infused Oils" },
              { name: "Garlic-infused olive oil & spring onion green tops", qty: "1 tbsp + 2 tbsp", cat: "Produce & Herbs" }
            ],
            steps: [
              `Cook or microwave ${carb.name.split(" (")[0].toLowerCase()}.`,
              `Fry ${prot.name.toLowerCase()} in garlic-infused olive oil for 4–5 minutes, then toss in ${veg.veg.toLowerCase()} and ${flav.sauce.toLowerCase()} for 2 minutes.`,
              `Serve over the ${carb.name.includes("rice") ? "rice" : "noodles"} and top with spring onion green tops.`
            ]
          });
        }
      }
    }
    return pool;
  }

  function buildSimplePlatePool(mealType) {
    const proteins = [
      { name: "Sirloin steak", short: "Sirloin Steak", qty: "220 g", cat: "Meat & Seafood", p: 48, f: 14, category: "beef-pork" },
      { name: "Pork loin medallions", short: "Pork Medallions", qty: "200 g", cat: "Meat & Seafood", p: 44, f: 9, category: "beef-pork" },
      { name: "Lamb chops or leg steaks", short: "Lamb Steak", qty: "200 g", cat: "Meat & Seafood", p: 43, f: 15, category: "beef-pork" },
      { name: "Salmon fillet", short: "Pan-Seared Salmon", qty: "200 g", cat: "Meat & Seafood", p: 43, f: 17, category: "seafood" },
      { name: "Cod fillet", short: "Paprika Cod", qty: "210 g", cat: "Meat & Seafood", p: 42, f: 7, category: "seafood" },
      { name: "Tuna steak or tinned tuna", short: "Tuna", qty: "190 g", cat: "Meat & Seafood", p: 45, f: 7, category: "seafood" },
      { name: "King prawns, peeled", short: "Garlic-Oil Prawns", qty: "200 g", cat: "Meat & Seafood", p: 40, f: 7, category: "seafood" },
      { name: "2 eggs + 45g halloumi", short: "Halloumi & Eggs", qty: "2 eggs + 45 g", cat: "Dairy, Eggs & Tofu", p: 32, f: 19, category: "plant-dairy" }
    ];

    const sides = [
      { name: "Baby potatoes, halved", short: "Crispy Potatoes", qty: "220 g", c: 38, prep: 18 },
      { name: "Cooked rice (microwave pouch or boiled)", short: "Rice", qty: "200 g", c: 50, prep: 12 },
      { name: "Cooked quinoa (pouch or boiled)", short: "Quinoa", qty: "180 g", c: 40, prep: 14 }
    ];

    const vegList = [
      { veg: "Baby spinach", shortVeg: "Spinach" },
      { veg: "Green beans", shortVeg: "Green Beans" },
      { veg: "Roasted carrots & red pepper", shortVeg: "Carrots & Pepper" },
      { veg: "Mixed salad leaves & cucumber", shortVeg: "Crisp Salad" }
    ];

    const seasonings = [
      { label: "Herb & Lemon", note: "Mixed herbs + lemon juice", swap: "Garlic-infused olive oil + fresh chives" },
      { label: "Smoked Paprika", note: "Smoked paprika + salt & pepper", swap: "Garlic-infused olive oil + spring onion green tops" },
      { label: "Dijon & Butter", note: "Pure Dijon mustard + knob of butter", swap: "Garlic-infused olive oil + chives" }
    ];

    const pool = [];
    for (let i = 0; i < proteins.length; i++) {
      for (let j = 0; j < sides.length; j++) {
        const prot = proteins[i];
        const side = sides[j];
        const veg = vegList[(i + j) % vegList.length];
        const seas = seasonings[(i + j * 2) % seasonings.length];
        pool.push({
          title: `${seas.label} ${prot.short}, ${side.short} & ${veg.shortVeg}`,
          mealType,
          category: prot.category,
          prepMin: side.prep,
          protein: prot.p,
          carbs: side.c,
          fat: prot.f + 5,
          calories: prot.p * 4 + side.c * 4 + (prot.f + 5) * 9,
          tags: ["No Chicken", "No Mushrooms", prot.p >= 40 ? "40g+ Protein" : "Quick", "Quick"],
          swapNote: seas.swap,
          ingredients: [
            { name: prot.name, qty: prot.qty, cat: prot.cat },
            { name: side.name, qty: side.qty, cat: side.name.includes("potato") ? "Produce & Herbs" : "Pantry & Infused Oils" },
            { name: veg.veg, qty: "150 g (2 handfuls)", cat: "Produce & Herbs" },
            { name: `Garlic-infused olive oil & ${seas.note.toLowerCase()}`, qty: "1 tbsp", cat: "Pantry & Infused Oils" },
            { name: "Chives or spring onion green tops", qty: "2 tbsp", cat: "Produce & Herbs" }
          ],
          steps: [
            `Cook ${side.name.split(" (")[0].toLowerCase()} (boil/air-fry potatoes 15 min, or heat rice/quinoa) and steam or toss ${veg.veg.toLowerCase()}.`,
            `Pan-fry ${prot.name.toLowerCase()} in garlic-infused olive oil with ${seas.note.toLowerCase()} until cooked.`,
            `Plate everything together and finish with chives or spring onion green tops.`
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
    const lnPool = shuffle([...buildSimpleAsianPool("lunch"), ...buildSimplePlatePool("lunch")], rng);
    const dnPool = shuffle([...buildSimpleAsianPool("dinner"), ...buildSimplePlatePool("dinner")], rng);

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
