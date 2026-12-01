import { writeFileSync } from "node:fs";

// One-kilo high-protein pizza pitch — 1 to 600 characters.
const entry =
  "One kilo of pizza, 120 grams of protein, zero compromise. The dough: 300g Greek yogurt kneaded into 200g self-raising flour — no yeast, no waiting, no skill needed, rolled out in five minutes. Spread 150g garlicky tomato passata, then 150g torn mozzarella and 30g parmesan. Top with 150g sliced grilled chicken breast, a handful of spinach, chilli flakes. Twelve minutes at 240°C and the crust blisters golden while the cheese bubbles and stretches. Crisp edges, proper pizza — 15g of protein in every slice, and it eats like a cheat meal, not a diet.";

writeFileSync("/output/entry.txt", entry, "utf8");
