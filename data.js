// =====================================================================
//  data.js  —  THE ONLY FILE YOU NEED TO EDIT
//
//  Every page on the site is built from what's in here.
//  After editing, open index.html in a browser to check it still works.
//  If a page goes blank, you've probably lost a comma or a quote mark.
//
//  Dates are always written as "YYYY-MM-DD"  (e.g. "2026-09-21").
//  Text can have blank lines in it to make paragraphs — use \n\n.
//  Anything marked TODO is still blank and shows as "(nothing written yet)".
// =====================================================================

window.SITE = {

  // Shows a "sample content" strip at the top of every page while true.
  sampleContent: false,

  // ------------------------------------------------------------------
  //  LEARNER  (shows on Home and Learner bio)
  //  This is public. Preferred name only — no surname, no school email,
  //  no photos of you, nothing you wouldn't want a stranger to read.
  // ------------------------------------------------------------------
  learner: {
    name: "Justin",
    grade: "",            // TODO only you know this — e.g. "Grade 11"
    year: "2026–27",

    // One sentence about you as a learner.
    // DRAFT — rewrite in your own words if it doesn't sound like you.
    tagline: "I would rather build something badly and then fix it than watch someone explain it perfectly.",

    // What you're taking this year and why (Home page).
    thisYear: "This year I'm taking CS50, Harvard's introduction to computer science, through VLD. I had a few things I wanted to work on, including SAT prep, but I chose to improve my computer science skills. My final project is a small Python program about machine learning.",

    // What you hoped to gain (Learner bio).
    // DRAFT — rewrite in your own words if it doesn't sound like you.
    hopedToGain: "I wanted to get far enough into programming to build something of my own, which is why my final project is a small machine learning program in Python. I chose this over SAT prep because I wanted a skill I would actually keep using afterwards.",

    // A quote or motto you'd actually say out loud.
    // DRAFT — this one is in your own words, so `by` is left empty.
    motto: {
      text: "Stop watching and start building.",
      by: ""
    },

    // The one thing you wish someone had told you in week one.
    // DRAFT — rewrite in your own words if it doesn't sound like you.
    adviceForG10: "Decide fast, then start. I lost most of my first session just picking a course, and a lot of the sessions after that to watching lectures instead of writing code. The videos are there to get you unstuck, not to be finished."
  },

  // ------------------------------------------------------------------
  //  COURSES  (Course log, Home, Learner bio)
  //  Keep them in the order you took them. If you switch, leave the
  //  old course in with status "switched" and fill in a `switched`
  //  block — the reason is the interesting part:
  //
  //    switched: { date: "2026-10-05", to: "New course name", reason: "..." }
  //
  //  status: "active" | "completed" | "switched"
  //  progress: a number from 0 to 100
  // ------------------------------------------------------------------
  courses: [
    {
      name: "CS50: Introduction to Computer Science",
      provider: "Harvard / edX",
      url: "https://cs50.harvard.edu/x/",
      approved: "2026-09-07",   // TODO change to the date your teacher approved it, if different
      status: "active",
      progress: 80,             // TODO adjust if you're further along than I guessed
      progressNote: "Week 8 of 10 — finished SQL, started artificial intelligence",
      why: "I had multiple things I wanted to work on, including preparing for the SAT, but I chose to improve my computer science skills."
      // completed: "2027-01-15",   <- add this line when you finish
    }
  ],

  // ------------------------------------------------------------------
  //  REFLECTION JOURNAL  — one entry after every session
  //  Entries can go in any order; the site sorts them by date.
  //  The journal page has a "Copy a blank entry" button that gives you
  //  a template with the next week and date already filled in.
  //
  //  score: your course rubric lists 100, 89, 79 and 69.
  //         Other numbers still display, but they won't match a rubric
  //         band, so check what your teacher expects.
  //  teacherScore: leave as null until you've checked ManageBac
  // ------------------------------------------------------------------
  journal: [
    {
      week: 2,
      date: "2026-09-07",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I worked on choosing my topic and eventually decided on CS50. I also watched the introductory video and got started on Week 0, which introduces CS50 and Scratch.",
      challenge: "The challenging part was deciding which course to actually choose for VLD. I had multiple options and things I wanted to work on, but I still chose to improve my computer science skills.",
      score: 89,
      scoreWhy: "I took a long while to decide whether to do computer science or prepare for the SAT.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "Next time I will focus and start doing the course as soon as the class begins, to prevent getting off task."
    },
    {
      week: 3,
      date: "2026-09-14",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video moving on from Scratch into C, and learned the fundamental basics of the C language and how it works using a simple starter program.",
      challenge: "Generally, remembering the names of the parts of the code that C needs in order to compile.",
      score: 90,           // TODO not one of the rubric bands (100 / 89 / 79 / 69)
      scoreWhy: "It went decently and I absorbed a good amount of information, but some of what I covered was material I already knew.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I would skip ahead to a more challenging and unfamiliar part once I can tell I already know the material, and start working on the CS50 project."
    },
    {
      week: 4,
      date: "2026-09-21",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video moving further into C, plus a brief introduction to the command line interface and the fundamental basics of Linux. I also hosted this progress website on GitHub Pages so that it is publicly available.",
      challenge: "Creating a workflow that deploys the pages once there is a commit or a push to GitHub.",
      score: 95,           // TODO not one of the rubric bands (100 / 89 / 79 / 69)
      scoreWhy: "It went pretty well and I picked up a couple of new concepts. I rate myself highly because of the amount of work I got through today.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I would start working on the CS50 final project instead of watching videos for the whole class."
    },
    {
      week: 6,
      date: "2026-10-05",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video moving on into arrays, which also introduced the fundamental basics of debugging code and the history of debugging.",
      challenge: "Finding the bugs inside the examples.",
      score: 95,           // TODO not one of the rubric bands (100 / 89 / 79 / 69)
      scoreWhy: "It went pretty well and I picked up a couple of new concepts. I also managed to update the website. I rate myself highly because of the amount of work I got through today.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I would start working on the CS50 final project next time."
    },
    {
      week: 7,
      date: "2026-10-12",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video about debugging methods and how a compiler works in terms of the computer. I also started working on the topic for my final project, which will be a small Python project about machine learning.",
      challenge: "Finding the bugs inside the examples, and explaining how Clang differs from Make in the C language.",
      score: 100,
      scoreWhy: "The learning I got was pretty decent and I learned a lot of new ideas during the process. I also got my hands on the website and the final project topic for the first time.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I would jump right into finishing the final project's topic next time, as soon as the class begins."
    },
    {
      week: 8,
      date: "2026-10-19",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I moved on to the video about computer searching algorithms. I also finalised my CS50 final project topic, and all of the journal entries are now implemented on the website.",
      challenge: "Since we are at the start of this chapter, everything explained so far is still fairly easy.",
      score: 100,
      scoreWhy: "The learning was good and I learned about algorithm notations and sample code that I did not know about before. I also finished some of the to-dos from last time.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I would go ahead and watch the video from the start."
    },
    {
      week: 10,
      date: "2026-11-02",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video about how memory addresses and storage work inside programming languages and inside the computer itself. I also learned some more operators in C, and format specifiers such as %p.",
      challenge: "The difficulty is manageable, but it can be confusing to learn hexadecimal while also learning binary.",
      score: 100,
      scoreWhy: "The learning was good and I learned about memory and some more C knowledge that will help with my CS50 project. I also added some entries to my website.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will keep the same pace as today, as it is actually beneficial."
    },
    {
      week: 11,
      date: "2026-11-09",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I watched the video about how strings, as a non-primitive data type, are stored in code. I also started learning about comparing string characters.",
      challenge: "Understanding and remembering the abbreviations used in the code, and making the website more interactive.",
      score: 100,
      scoreWhy: "The learning was good and I learned a lot about how strings work in C compared with the languages I already knew, like Java and Python. There is also actual progress on the website.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will watch the video for longer, as this time it was mainly about doing the website."
    },
    {
      week: 12,
      date: "2026-11-23",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I moved on to the next video, about Python and how higher-level languages like Python work compared with lower-level compiled languages like C. I also continued adding journal entries to the website.",
      challenge: "The main difficulty is remembering the different syntaxes from different languages, since I have just finished the videos for C.",
      score: 100,
      scoreWhy: "The learning was good, and I would consider today a day where I actually learned a lot, as I was just introduced to another programming language.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will keep watching the videos and allocate half the time next session to start coding my final project."
    },
    {
      week: 14,
      date: "2026-11-30",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I looked through past final projects from previous students of the course and broadly decided what to start coding for my own CS50 final project. I also watched the video on data types and the comparison between Python and C, and updated my VLD website.",
      challenge: "The hardest part right now is brainstorming the final project, and working out how the data structure and the code structure will actually fit together in it.",
      score: 100,
      scoreWhy: "The learning was good and I learned a lot about the perks of Python and the syntactic differences between it and C.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will wrap up the Python video next time and hopefully move on to SQL."
    },
    {
      week: 15,
      date: "2026-12-07",
      course: "CS50: Introduction to Computer Science",
      workedOn: "I finished the video introducing Python and data structures, and moved on to the video introducing SQL and data analytics. I also continued fixing my website, and decided to merge the website with the CS50 final project I had been planning.",
      challenge: "The most challenging thing right now is remembering the differences between the five programming languages we have learnt so far, since most of them have distinct syntax.",
      score: 100,
      scoreWhy: "The learning was effective and I actually made decent progress this time in class.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will keep watching the videos, and I would also like to take on some practice questions related to the course."
    },
    {
      week: 16,
      date: "2026-12-14",
      course: "CS50: Introduction to Computer Science",
      workedOn: "After wrapping up the SQL video I started the video introducing artificial intelligence. It covered the basics of generative models, including visual and audio models, and introduced system prompts and parameters for large language models.",
      challenge: "The hardest concept was understanding how decision making was implemented in earlier systems, like Pong on the Atari 2600 and other early video games.",
      score: 100,
      scoreWhy: "The learning was good and I made significant progress today.",
      teacherScore: null,  // fill in after checking ManageBac
      teacherNote: "",
      nextTime: "I will wrap up the artificial intelligence video by next time, and hopefully watch some videos in my own free time."
    }
  ],

  // ------------------------------------------------------------------
  //  RUBRIC  — what each score means. Edit the wording to match the
  //  rubric your teacher gave you.
  // ------------------------------------------------------------------
  rubric: {
    100: "Fully self-directed: planned the session, stayed on task the whole time, worked through problems on my own, and can show what I finished.",
    89:  "Mostly self-directed: on task nearly all session with one small slip (a late start, a distraction, an unfinished piece) that I noticed and named.",
    79:  "Partly self-directed: needed a nudge or lost a chunk of the session; got some work done but not what I planned.",
    69:  "Not really a working session: little progress, off task for most of it, or no plan to begin with."
  },

  // ------------------------------------------------------------------
  //  EVIDENCE  — certificates, screenshots, final project proof
  //  Put files in the evidence/ folder and point `file` at them.
  //  Images (png, jpg, gif, webp, svg) show as pictures; anything else
  //  (pdf etc.) shows as a link. Use `url` instead of `file` for
  //  something that lives online (a GitHub repo, a Scratch project).
  //
  //  type: "certificate" | "screenshot" | "project"
  // ------------------------------------------------------------------
  evidence: [
    {
      title: "This portfolio, live on GitHub Pages",
      type: "project",
      date: "2026-09-21",
      course: "CS50: Introduction to Computer Science",
      file: "",
      url: "https://cyli310.github.io/VLD/",
      caption: "Built and deployed the VLD progress site myself, including getting it to redeploy on every push."
    },
    {
      title: "CS50 final project",
      type: "project",
      date: "2026-12-07",
      course: "CS50: Introduction to Computer Science",
      file: "",
      url: "",              // TODO paste the repo or demo link once it exists
      caption: "In progress. Topic chosen in week 8. In week 15 I decided to build the project on top of this VLD site rather than as a separate program, after looking at past students’ projects. The earlier plan was a small Python program that trains on a dataset and makes a prediction."
    }
  ]
};
