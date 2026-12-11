/* Creative Interventions — deck data.
   Edit this file to add or change cards. Images live in cards/<id>-recto.webp and cards/<id>-verso.webp.
   If an image is missing, the site draws a stand-in card from the category colour and pictogram. */

window.CATEGORIES = [
  { id: "Manipulation", color: "#3AAFB9", line: "Change what you are creating." },
  { id: "Process",      color: "#E9BC59", line: "Change how you are creating." },
  { id: "Feeling",      color: "#D97792", line: "Change how your work feels." },
  { id: "Perspective",  color: "#9986CC", line: "Change how you experience your work." },
  { id: "Intention",    color: "#DE895A", line: "Change why or for whom you are creating." },
  { id: "Imagination",  color: "#7FA56C", line: "Introduce unconventional possibilities." },
  { id: "Reflection",   color: "#526B9E", line: "Reconsider your existing creative decisions." }
];

window.CARDS = [
  { id: "detachment", title: "Detachment", category: "Manipulation",
    prompt: "Remove what you think you can't work without.",
    how: "Temporarily remove an element you are attached to. Continue without it and notice what new directions emerge." },
  { id: "repetition", title: "Repetition", category: "Manipulation",
    prompt: "Repeat an element of your work until something new emerges.",
    how: "Duplicate, layer or iterate an existing element. Notice how repetition changes its meaning or function." },
  { id: "distortion", title: "Distortion", category: "Manipulation",
    prompt: "Exaggerate an existing characteristic of your work beyond its usual limits.",
    how: "Pick one quality, like a colour, a tempo or a proportion, and push it further than feels comfortable. Pull back only after you have seen the extreme." },
  { id: "fragmentation", title: "Fragmentation", category: "Manipulation",
    prompt: "Break your work into fragments and explore new ways of assembling them.",
    how: "Cut, split or separate your work into parts. Rearrange them, leave gaps, or combine them with pieces that don't seem to belong." },
  { id: "inversion", title: "Inversion", category: "Manipulation",
    prompt: "Reverse an existing arrangement, relationship or sequence in your work.",
    how: "Swap what comes first and last, what is large and small, what sits in front and behind. Keep the reversal that surprises you most." },

  { id: "placeholder", title: "Placeholder", category: "Process",
    prompt: "Use something imperfect and temporary. Keep moving.",
    how: "Replace a detail that is slowing you down with a temporary alternative. Return to it later if necessary." },
  { id: "quickndirty", title: "Quick & Dirty", category: "Process", minutes: 5,
    prompt: "Recreate your work in five minutes. Embrace the shortcuts.",
    how: "Make a rough version without polishing. Look for unexpected decisions worth bringing back into your original." },
  { id: "restriction", title: "Restriction", category: "Process",
    prompt: "Limit yourself to a single tool or technique for the next stage of your work.",
    how: "Choose one tool, one colour, one instrument or one move, and use nothing else for a while. The constraint forces inventive solutions." },

  { id: "nostalgia", title: "Nostalgia", category: "Feeling",
    prompt: "Bring a memory into your work.",
    how: "Recall a memory and borrow a sensory detail, atmosphere or association from it." },
  { id: "moodshift", title: "Mood Shift", category: "Feeling",
    prompt: "Reimagine your work through an emotion that contrasts with its current mood.",
    how: "Identify the current mood and experiment with a contrasting emotional quality." },

  { id: "spatiality", title: "Spatiality", category: "Perspective",
    prompt: "Reimagine how your work occupies space.",
    how: "Explore scale, placement, movement or the relationship between your work and its audience." },
  { id: "outsider", title: "Outsider", category: "Perspective",
    prompt: "Seek the perspective of someone outside your creative discipline.",
    how: "Invite someone unfamiliar with your medium to experience your work. Consider what their observations reveal." },
  { id: "blindspot", title: "Blind Spot", category: "Perspective",
    prompt: "Shift your attention toward the part of your work you've given the least consideration.",
    how: "Find the corner, layer or moment you keep skipping past. Spend your next session there and see what it asks for." },

  { id: "dearsomeone", title: "Dear Someone", category: "Intention",
    prompt: "Continue your work as if it were a letter addressed to someone.",
    how: "Choose a recipient and let your relationship with them influence the work." },
  { id: "provocation", title: "Provocation", category: "Intention",
    prompt: "Give your work the intention of challenging someone's beliefs or expectations.",
    how: "Identify an expectation your work could challenge and experiment with a way to disrupt it." },

  { id: "absurdity", title: "Absurdity", category: "Imagination",
    prompt: "Introduce something seemingly nonsensical into your work. Find a way to make it belong.",
    how: "Add an unexpected element and explore whether to integrate it or preserve its strangeness." },
  { id: "timetravel", title: "Time Travel", category: "Imagination",
    prompt: "Imagine creating this work 100 years in the past or future.",
    how: "Choose an era and borrow its imagined materials, technologies or cultural context." },
  { id: "personification", title: "Personification", category: "Imagination",
    prompt: "Imagine your work as a living being. Incorporate aspects of its personality into your creation.",
    how: "Ask what your work would want, fear or say if it could speak. Let that character guide your next decision." },

  { id: "question-1", title: "Reflection 1", category: "Reflection",
    prompt: "What would you do differently if the outcome didn't matter?",
    how: "Consider one decision you would make without worrying about the final result. Try it temporarily." },
  { id: "question-2", title: "Reflection 2", category: "Reflection",
    prompt: "What have you been deliberately avoiding in your work?",
    how: "Identify an overlooked or avoided aspect of the project and consider exploring it in a small experiment." }
];
