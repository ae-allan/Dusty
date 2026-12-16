// Program, Form Cues, Low-FODMAP Onion & Garlic Swaps, and High-Protein Recipes

window.APP_DATA = {
  STARTER_WEIGHTS_KG: {
    squat: 40,
    deadlift: 60,
    cleanpress: 30
  },

  PROGRAM_DAYS: {
    A: {
      code: "DAY A",
      title: "Squat & Clean & Press + EMOM Engine",
      focus: "Re-grooving squat depth, crisp bar path on the clean & strict overhead lockout.",
      warmup: [
        "3 min brisk row, bike, or skipping to raise core temp",
        "90/90 Hip Switches × 6/side + World's Greatest Stretch × 4/side",
        "Empty-bar Good Mornings × 8, Front-Rack Elbows-Up Stretch × 20s, Goblet Squat Pry × 5"
      ],
      exercises: [
        {
          id: "squat_a",
          liftKey: "squat",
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
        prescription: "Odd minutes: 10 Kettlebell Swings (crisp hip snap) · Even minutes: 6–8 Burpees or 35s Assault Bike / Row sprint.",
        target: "Move smoothly at ~75–80% effort; you should finish each minute with 20+ seconds to recover."
      }
    },

    B: {
      code: "DAY B",
      title: "Deadlift & Hinge Conditioning",
      focus: "Rebuilding posterior chain tension, wedge setup, and anaerobic conditioning.",
      warmup: [
        "3 min easy bike/erg or brisk incline walk",
        "Cat-Cow × 8 + Band Pull-Aparts × 15 + Glute Bridges × 10",
        "Dowel / Empty-Bar Hip Hinge × 10 + 3×3 Hang Muscle Cleans (empty bar)"
      ],
      exercises: [
        {
          id: "deadlift_b",
          liftKey: "deadlift",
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
          name: "Paused Squat (Technique Builder)",
          sets: 3,
          reps: 4,
          multiplier: 0.75,
          cue: "75% of working squat. 2-second pause in the hole without losing tightness.",
          restSec: 120
        },
        {
          id: "pushpress_b",
          liftKey: "cleanpress",
          name: "Hang Clean + Push Press Complex",
          sets: 3,
          reps: 4,
          multiplier: 0.9,
          cue: "90% of Clean & Press. Quick hip dip-and-drive overhead to build explosive power.",
          restSec: 120
        }
      ],
      conditioning: {
        title: "12-Minute Aerobic-Power AMRAP",
        preset: "rest:120",
        prescription: "As many steady rounds as possible in 12 min: 200m Run/Row (or 40s High-Knees) · 10 Push-Ups · 12 Air Squats · 20m Heavy Farmer's Carry.",
        target: "Nasal-to-controlled breathing pace. Builds work capacity without trashing tomorrow's recovery."
      }
    },

    C: {
      code: "DAY C",
      title: "Squat Volume, Clean & Press Speed & Engine",
      focus: "Higher-quality reps with sub-maximal loads plus work-capacity intervals.",
      warmup: [
        "3 min jump rope / row + ankle dorsiflexion rocks × 8/side",
        "Thoracic Open-Books × 6/side + Scapular Push-Ups × 10",
        "Barbell Warm-Up Complex (bar only): 5 RDL, 5 Hang Clean, 5 Strict Press, 5 Back Squat"
      ],
      exercises: [
        {
          id: "squat_c",
          liftKey: "squat",
          name: "Back Squat (Volume & Bar Speed)",
          sets: 3,
          reps: 6,
          multiplier: 0.9,
          cue: "90% of Day A squat. Crisp, snappy ascent out of the bottom; every rep looks identical.",
          restSec: 120
        },
        {
          id: "cleanpress_c",
          liftKey: "cleanpress",
          name: "Clean & Press (Technical Doubles)",
          sets: 5,
          reps: 2,
          multiplier: 1.05,
          cue: "Slightly heavier or ultra-crisp doubles. Keep bar brushing thighs and punch straight up.",
          restSec: 120
        },
        {
          id: "rdl_c",
          liftKey: "deadlift",
          name: "Romanian Deadlift (RDL)",
          sets: 3,
          reps: 8,
          multiplier: 0.7,
          cue: "70% of Deadlift. Soft knee bend, push hips straight back until hamstring stretch, snap tall.",
          restSec: 90
        }
      ],
      conditioning: {
        title: "The Iron Engine — 5 Rounds of 40s / 20s",
        preset: "interval:40:20:5",
        prescription: "5 rounds (40s work / 20s rest): Alternate Dumbbell Thrusters (light), Kettlebell Goblet Marches, or Bike/Row hard efforts + finish with 2×45s Forearm Plank.",
        target: "Keep output consistent from Round 1 through Round 5."
      }
    }
  },

  FORM_GUIDES: [
    {
      lift: "Back Squat",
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
