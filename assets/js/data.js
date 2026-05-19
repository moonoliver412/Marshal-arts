/* ============================================================
   Kaizen Martial Arts Academy — data.js
   Structured site content. Standing in for a CMS — disciplines,
   instructors and the weekly schedule live here as pure data so
   listing/detail pages render from one source. No DOM, no deps.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- disciplines ---------- */
  var disciplines = [
    {
      slug: 'brazilian-jiu-jitsu',
      name: 'Brazilian Jiu-Jitsu',
      short: 'BJJ',
      eyebrow: 'Grappling art',
      stat: 'All levels',
      tagline: 'Leverage over strength.',
      image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-bjj', imgW: 1280, imgH: 820,
      tags: ['Gi', 'No-Gi', 'Sparring'],
      about: [
        'Brazilian jiu-jitsu is the ground game — controlling another person without relying on size or speed. You learn to stay calm in bad positions, work methodically out of them, and finish from good ones.',
        'Train in the gi and no-gi. Beginners drill fundamentals in a dedicated track before any hard rolling, so your first months build a base, not bruises.'
      ],
      learn: [
        'Escape and survive every bad position',
        'Control from mount, side and the back',
        'A small, reliable set of submissions',
        'Live rolling — paced to your level'
      ],
      levels: [
        { name: 'Fundamentals', when: 'Months 0–6', detail: 'Falls, frames, posture and the core escapes. No hard sparring yet.' },
        { name: 'Intermediate', when: 'Months 6–24', detail: 'Linking positions under resistance and your first stripe gradings.' },
        { name: 'Advanced', when: 'Years 2+', detail: 'Building an A-game, helping new students and optional competition.' }
      ],
      facts: [
        { k: 'Session', v: '60–90 min' },
        { k: 'Class size', v: 'Capped at 16' },
        { k: 'Levels', v: 'All levels' },
        { k: 'Gear', v: 'Gi loaned for trials' }
      ],
      coach: 'david-mwangi',
      techniques: []
    },
    {
      slug: 'muay-thai',
      name: 'Muay Thai',
      short: 'Muay Thai',
      eyebrow: 'Stand-up striking',
      stat: 'All levels',
      tagline: 'The art of eight limbs.',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-muaythai', imgW: 1280, imgH: 820,
      tags: ['Pads', 'Clinch', 'Conditioning'],
      about: [
        'Muay Thai trains fists, elbows, knees and shins into one connected striking system. It is sharp, honest conditioning — and the footwork and timing carry into every other striking art.',
        'Padwork is the heart of every class. A coach holds for you, reads your technique, and corrects it rep by rep.'
      ],
      learn: [
        'A clean, balanced stance and guard',
        'Punches, elbows, knees and kicks',
        'Clinch control and the basics of defence',
        'Real conditioning, built gradually'
      ],
      levels: [
        { name: 'Fundamentals', when: 'Months 0–6', detail: 'Stance, the core strikes and how to hold pads safely.' },
        { name: 'Intermediate', when: 'Months 6–24', detail: 'Combinations, clinch work and light, controlled sparring.' },
        { name: 'Advanced', when: 'Years 2+', detail: 'Ring craft, timing and optional interclub competition.' }
      ],
      facts: [
        { k: 'Session', v: '60 min' },
        { k: 'Class size', v: 'Capped at 16' },
        { k: 'Levels', v: 'All levels' },
        { k: 'Gear', v: 'Gloves & wraps loaned' }
      ],
      coach: 'aisha-otieno',
      techniques: ['mawashi-geri']
    },
    {
      slug: 'boxing',
      name: 'Boxing',
      short: 'Boxing',
      eyebrow: 'The sweet science',
      stat: 'All levels',
      tagline: 'Hands, head and footwork.',
      image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-boxing', imgW: 1280, imgH: 820,
      tags: ['Footwork', 'Bagwork', 'Sparring'],
      about: [
        'Boxing is the deepest system there is for the hands — and the discipline that teaches you not to get hit. Footwork, head movement and timing are trained from your first class.',
        'Expect rounds on the bag, on the pads and on the floor. Sparring is supervised, optional, and only when your defence is ready.'
      ],
      learn: [
        'An efficient stance and guard',
        'The full punch set and combinations',
        'Head movement — slips, rolls and pulls',
        'Footwork that creates angles'
      ],
      levels: [
        { name: 'Fundamentals', when: 'Months 0–6', detail: 'Stance, the jab, and moving without crossing your feet.' },
        { name: 'Intermediate', when: 'Months 6–24', detail: 'Combinations, defence and controlled sparring rounds.' },
        { name: 'Advanced', when: 'Years 2+', detail: 'Ring generalship, counters and optional competition.' }
      ],
      facts: [
        { k: 'Session', v: '60 min' },
        { k: 'Class size', v: 'Capped at 14' },
        { k: 'Levels', v: 'All levels' },
        { k: 'Gear', v: 'Gloves & wraps loaned' }
      ],
      coach: 'brian-kamau',
      techniques: ['jab-cross']
    },
    {
      slug: 'karate',
      name: 'Karate',
      short: 'Karate',
      eyebrow: 'Traditional striking',
      stat: 'Kyokushin',
      tagline: 'Discipline with a modern edge.',
      image: 'https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-karate', imgW: 1280, imgH: 820,
      tags: ['Kata', 'Kumite', 'Grading'],
      about: [
        'Our karate is rooted in Kyokushin — full-contact, structured and demanding. It pairs traditional kata and stance work with practical kumite.',
        'Grading is honest and clearly mapped. You always know what the next belt asks of you, and you earn it on the floor.'
      ],
      learn: [
        'Stances, blocks and the core strikes',
        'Kata — form, balance and memory',
        'Kumite — controlled sparring',
        'A clear, graded path from white to black belt'
      ],
      levels: [
        { name: 'White–Blue', when: 'Year 1', detail: 'Stances, basic strikes and your first kata.' },
        { name: 'Yellow–Brown', when: 'Years 2–4', detail: 'Deeper kata, kumite and conditioning.' },
        { name: 'Black belt path', when: 'Years 5+', detail: 'Mastery, teaching and representing the dojo.' }
      ],
      facts: [
        { k: 'Session', v: '75 min' },
        { k: 'Class size', v: 'Capped at 20' },
        { k: 'Levels', v: 'All belts' },
        { k: 'Gear', v: 'Gi required from month two' }
      ],
      coach: 'grace-wanjiru',
      techniques: ['gyaku-zuki', 'mae-geri', 'zenkutsu-dachi']
    },
    {
      slug: 'kids-dojo',
      name: 'Kids Dojo',
      short: 'Kids',
      eyebrow: 'Ages 5–12',
      stat: 'Ages 5–12',
      tagline: 'Discipline they carry off the mat.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-kids', imgW: 1280, imgH: 820,
      tags: ['Focus', 'Respect', 'Confidence'],
      about: [
        'The Kids Dojo builds coordination, focus and respect through age-split martial arts classes. It is structured, encouraging, and never about aggression.',
        'Children train in small groups with coaches trained and vetted for working with kids. Parents are welcome to watch every session.'
      ],
      learn: [
        'Coordination, balance and body control',
        'Listening, focus and self-control',
        'Calm, confident responses to bullying',
        'Martial arts fundamentals, taught age-appropriately'
      ],
      levels: [
        { name: 'Little Dragons', when: 'Ages 5–8', detail: 'Games-led classes building coordination and listening.' },
        { name: 'Juniors', when: 'Ages 9–12', detail: 'Real technique, light drilling and belt gradings.' },
        { name: 'Teen pathway', when: 'Age 13+', detail: 'A bridge into the adult discipline of their choice.' }
      ],
      facts: [
        { k: 'Session', v: '45 min' },
        { k: 'Class size', v: 'Capped at 12' },
        { k: 'Levels', v: 'Split by age' },
        { k: 'Safeguarding', v: 'Vetted coaches' }
      ],
      coach: 'mercy-akinyi',
      techniques: []
    },
    {
      slug: 'strength-conditioning',
      name: 'Strength & Conditioning',
      short: 'S&C',
      eyebrow: 'Built for fighters',
      stat: 'Members',
      tagline: 'Move better, hit harder.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1280&q=80&auto=format&fit=crop',
      seed: 'kaizen-strength', imgW: 1280, imgH: 820,
      tags: ['Mobility', 'Power', 'Engine'],
      about: [
        'Strength and conditioning at Kaizen is built around what fighters actually need — mobility, power, and an engine that lasts into the last round.',
        'Sessions are circuit-based and scalable. Train it as a standalone, or as a supplement to your discipline.'
      ],
      learn: [
        'Mobility and injury-resilient movement',
        'Strength that transfers to the mat',
        'Conditioning for real rounds',
        'Recovery and training structure'
      ],
      levels: [
        { name: 'Foundations', when: 'Anytime', detail: 'Movement quality, mobility and a base of strength.' },
        { name: 'Development', when: 'Ongoing', detail: 'Progressive strength and conditioning blocks.' },
        { name: 'Fight camp', when: 'By plan', detail: 'Peaking work timed to a competition date.' }
      ],
      facts: [
        { k: 'Session', v: '50 min' },
        { k: 'Class size', v: 'Capped at 16' },
        { k: 'Levels', v: 'Members' },
        { k: 'Gear', v: 'None — just train' }
      ],
      coach: 'kevin-odhiambo',
      techniques: []
    }
  ];

  /* ---------- instructors ---------- */
  var instructors = [
    {
      slug: 'david-mwangi',
      name: 'David Mwangi',
      role: 'Head coach · BJJ',
      rank: 'BJJ black belt',
      years: 16,
      disciplines: ['Brazilian Jiu-Jitsu'],
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach1', imgW: 900, imgH: 1120,
      bio: 'David founded Kaizen in 2009 after a decade competing on the mats. He coaches with patience and a structural eye — and he still rolls every day.',
      specialties: ['Guard retention', 'Competition prep', 'Beginners']
    },
    {
      slug: 'aisha-otieno',
      name: 'Aisha Otieno',
      role: 'Muay Thai coach',
      rank: 'Former national champion',
      years: 12,
      disciplines: ['Muay Thai'],
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach2', imgW: 900, imgH: 1120,
      bio: 'Aisha represented Kenya in Muay Thai before turning to coaching. Her classes are sharp, technical, and known for relentless, well-held padwork.',
      specialties: ['Padwork', 'Clinch', 'Ring craft']
    },
    {
      slug: 'brian-kamau',
      name: 'Brian Kamau',
      role: 'Boxing coach',
      rank: 'Pro record 12–2',
      years: 10,
      disciplines: ['Boxing'],
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach3', imgW: 900, imgH: 1120,
      bio: 'Brian boxed professionally across East Africa. He teaches defence first — students leave knowing how not to get hit before they learn to land.',
      specialties: ['Defence', 'Footwork', 'Counters']
    },
    {
      slug: 'grace-wanjiru',
      name: 'Grace Wanjiru',
      role: 'Karate sensei',
      rank: '4th Dan · Kyokushin',
      years: 20,
      disciplines: ['Karate', 'Kids Dojo'],
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach4', imgW: 900, imgH: 1120,
      bio: 'Sensei Grace has trained Kyokushin karate for two decades. She runs honest gradings and a kata program students travel to learn.',
      specialties: ['Kata', 'Kumite', 'Grading']
    },
    {
      slug: 'kevin-odhiambo',
      name: 'Kevin Odhiambo',
      role: 'Strength coach',
      rank: 'CSCS · BJJ purple belt',
      years: 8,
      disciplines: ['Strength & Conditioning', 'Brazilian Jiu-Jitsu'],
      image: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach5', imgW: 900, imgH: 1120,
      bio: 'Kevin builds the engines. A certified strength coach and BJJ competitor, he keeps the team mobile, powerful and durable.',
      specialties: ['Strength', 'Mobility', 'Fight camps']
    },
    {
      slug: 'mercy-akinyi',
      name: 'Mercy Akinyi',
      role: 'Kids Dojo lead',
      rank: 'Safeguarding certified',
      years: 9,
      disciplines: ['Kids Dojo', 'Karate'],
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&q=80&auto=format&fit=crop',
      seed: 'kaizen-coach6', imgW: 900, imgH: 1120,
      bio: 'Mercy leads the Kids Dojo. She turns restless energy into focus, and is the reason parents say their children changed within a term.',
      specialties: ['Ages 5–8', 'Ages 9–12', 'Confidence']
    }
  ];

  /* ---------- weekly schedule ----------
     Slot-based grid: 6 time slots × 7 days. A cell may hold more
     than one class. `disc` matches a discipline slug for filtering. */
  var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var slots = ['6:00 AM', '7:30 AM', '12:30 PM', '5:00 PM', '6:30 PM', '8:00 PM'];

  var schedule = [
    { day: 0, slot: 0, disc: 'boxing', name: 'Boxing — Conditioning', level: 'All levels', coach: 'Brian Kamau', room: 'Ring' },
    { day: 0, slot: 2, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Lunch Roll', level: 'All levels', coach: 'David Mwangi', room: 'Mat A' },
    { day: 0, slot: 3, disc: 'kids-dojo', name: 'Kids Dojo — Ages 5–8', level: 'Little Dragons', coach: 'Mercy Akinyi', room: 'Mat B' },
    { day: 0, slot: 4, disc: 'muay-thai', name: 'Muay Thai — Fundamentals', level: 'Beginner', coach: 'Aisha Otieno', room: 'Studio' },
    { day: 0, slot: 5, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Fundamentals', level: 'Beginner', coach: 'David Mwangi', room: 'Mat A' },

    { day: 1, slot: 0, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Morning', level: 'All levels', coach: 'Kevin Odhiambo', room: 'Mat A' },
    { day: 1, slot: 2, disc: 'strength-conditioning', name: 'S&C — Circuit', level: 'Members', coach: 'Kevin Odhiambo', room: 'Studio' },
    { day: 1, slot: 3, disc: 'kids-dojo', name: 'Kids Dojo — Ages 9–12', level: 'Juniors', coach: 'Mercy Akinyi', room: 'Mat B' },
    { day: 1, slot: 4, disc: 'karate', name: 'Karate — All Belts', level: 'All belts', coach: 'Grace Wanjiru', room: 'Mat B' },
    { day: 1, slot: 5, disc: 'boxing', name: 'Boxing — Sparring', level: 'Intermediate+', coach: 'Brian Kamau', room: 'Ring' },

    { day: 2, slot: 0, disc: 'muay-thai', name: 'Muay Thai — Clinch', level: 'All levels', coach: 'Aisha Otieno', room: 'Studio' },
    { day: 2, slot: 2, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Lunch Roll', level: 'All levels', coach: 'David Mwangi', room: 'Mat A' },
    { day: 2, slot: 3, disc: 'kids-dojo', name: 'Kids Dojo — Ages 5–8', level: 'Little Dragons', coach: 'Mercy Akinyi', room: 'Mat B' },
    { day: 2, slot: 4, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Advanced', level: 'Advanced', coach: 'David Mwangi', room: 'Mat A' },
    { day: 2, slot: 5, disc: 'muay-thai', name: 'Muay Thai — Pads', level: 'All levels', coach: 'Aisha Otieno', room: 'Studio' },

    { day: 3, slot: 0, disc: 'boxing', name: 'Boxing — Conditioning', level: 'All levels', coach: 'Brian Kamau', room: 'Ring' },
    { day: 3, slot: 2, disc: 'strength-conditioning', name: 'S&C — Circuit', level: 'Members', coach: 'Kevin Odhiambo', room: 'Studio' },
    { day: 3, slot: 3, disc: 'kids-dojo', name: 'Kids Dojo — Ages 9–12', level: 'Juniors', coach: 'Mercy Akinyi', room: 'Mat B' },
    { day: 3, slot: 4, disc: 'karate', name: 'Karate — Kata', level: 'All belts', coach: 'Grace Wanjiru', room: 'Mat B' },
    { day: 3, slot: 5, disc: 'brazilian-jiu-jitsu', name: 'BJJ — No-Gi', level: 'All levels', coach: 'Kevin Odhiambo', room: 'Mat A' },

    { day: 4, slot: 0, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Morning', level: 'All levels', coach: 'David Mwangi', room: 'Mat A' },
    { day: 4, slot: 2, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Lunch Roll', level: 'All levels', coach: 'David Mwangi', room: 'Mat A' },
    { day: 4, slot: 4, disc: 'muay-thai', name: 'Muay Thai — Fundamentals', level: 'Beginner', coach: 'Aisha Otieno', room: 'Studio' },
    { day: 4, slot: 5, disc: 'boxing', name: 'Boxing — Open Sparring', level: 'Intermediate+', coach: 'Brian Kamau', room: 'Ring' },

    { day: 5, slot: 1, disc: 'boxing', name: 'Saturday Intro Class', level: 'Free · all welcome', coach: 'Brian Kamau', room: 'Ring' },
    { day: 5, slot: 1, disc: 'karate', name: 'Karate — All Belts', level: 'All belts', coach: 'Grace Wanjiru', room: 'Mat B' },
    { day: 5, slot: 2, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Open Mat', level: 'Members', coach: 'Kevin Odhiambo', room: 'Mat A' },
    { day: 5, slot: 2, disc: 'muay-thai', name: 'Muay Thai — Open', level: 'Members', coach: 'Aisha Otieno', room: 'Studio' },
    { day: 5, slot: 3, disc: 'strength-conditioning', name: 'S&C — Circuit', level: 'Members', coach: 'Kevin Odhiambo', room: 'Studio' },

    { day: 6, slot: 1, disc: 'brazilian-jiu-jitsu', name: 'BJJ — Open Mat', level: 'Members', coach: 'David Mwangi', room: 'Mat A' },
    { day: 6, slot: 2, disc: 'muay-thai', name: 'Muay Thai — Open', level: 'Members', coach: 'Aisha Otieno', room: 'Studio' }
  ];

  window.KAIZEN_DATA = {
    disciplines: disciplines,
    instructors: instructors,
    schedule: schedule,
    days: days,
    slots: slots,
    discipline: function (slug) {
      return disciplines.filter(function (d) { return d.slug === slug; })[0] || null;
    },
    instructor: function (slug) {
      return instructors.filter(function (i) { return i.slug === slug; })[0] || null;
    }
  };
})();
