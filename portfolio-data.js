/**
 * ============================================================================
 * ATHARAV BALOTRA — PORTFOLIO CONTENT DATA SOURCE
 * ============================================================================
 * Maintainable content module for Atharav Balotra's developer portfolio.
 * Aligned with the Warm Editorial Beige & Tactile Glassmorphism aesthetic.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  about: {
    name: "Atharav Balotra",
    subtitle: "First-Year B.Tech CS & AI/ML · Newton School of Technology (ADYPU) · Pune, India",
    bio: "I am a first-year B.Tech student in Computer Science and Artificial Intelligence at Newton School of Technology, Ajeenkya DY Patil University. My core technical foundation spans Python, C programming, professional networking, Git/GitHub version control, and automated AI n8n workflows. Alongside contributing verified pull requests to the S&AI-Projects open-source repository, I combine structured prompt engineering with modern AI tooling to ship functional full-stack web applications. I am seeking software engineering and automation internships where I can build reliable backend workflows and developer tools.",
    subtitle: "Core technical foundations across systems programming, version control, networking, and AI automation workflows.",
    target: "Software engineering and automation internships",
    institution: "Newton School of Technology, Ajeenkya DY Patil University (Pune, India)"
  },

  skills: {
    coreSystems: [
      {
        name: "Python",
        synopsis: "Scripting, algorithmic problem solving, data structures, and automation logic."
      },
      {
        name: "C Programming",
        synopsis: "Procedural programming, memory management, pointers, and low-level logic."
      }
    ],
    collaborationNetworking: [
      {
        name: "Git & GitHub",
        synopsis: "Branching, atomic commits, fork synchronization, and pull request workflows.",
        url: "https://github.com/S-AI-Projects/bash/pulls?q=is%3Apr+author%3Aavbalotra",
        label: "10 PRs ↗"
      },
      {
        name: "Professional Networking & Outreach",
        synopsis: "Building founder & engineer connections on LinkedIn, cold outreach, community collaboration, and early-stage startup networking.",
        url: "https://www.linkedin.com/in/atharav-balotra",
        label: "LinkedIn ↗"
      }
    ],
    appliedAiAutomation: [
      {
        name: "Prompt Engineering",
        synopsis: "Structured system prompts, constraint design, few-shot formatting, and iterative AI prototyping."
      },
      {
        name: "AI & n8n Workflows",
        synopsis: "Multi-step webhook triggers, API integrations, and automated workflow orchestration."
      }
    ]
  },

  contributions: {
    repository: "S-AI-Projects/bash",
    repoUrl: "https://github.com/S-AI-Projects/bash",
    authorHandle: "@avbalotra",
    authorPrsUrl: "https://github.com/S-AI-Projects/bash/pulls?q=is%3Apr+author%3Aavbalotra",
    pullRequests: [
      {
        taskId: "R05-T040",
        prNumber: 104,
        title: "Add high-scores practice exercise (#104)",
        url: "https://github.com/S-AI-Projects/bash/pull/104",
        modifications: "Added high-scores to config.json and created high_scores.sh, .meta/example.sh, .meta/config.json, .meta/tests.toml (all 12 canonical UUIDs), .meta/template.j2, generated high_scores.bats, and CLI usage docs in .docs/instructions.append.md.",
        rationale: "Implements latest, personalBest, personalTopThree, scores, and After variants cleanly in POSIX-safe Bash, passing bin/validate_one_exercise, bin/configlet lint, and shellcheck with zero warnings."
      },
      {
        taskId: "R05-T039",
        prNumber: 103,
        title: "Make validate_exercises report all failures (#103)",
        url: "https://github.com/S-AI-Projects/bash/pull/103",
        modifications: "Updated bin/validate_exercises to iterate through every exercise instead of aborting on the first failure, tracking pass/fail counts and printing an N passed, M failed summary with failing exercise names.",
        rationale: "Prevents early exit on set -e pipelines so CI runs surface every broken exercise in a single pass while still returning exit status 1 when M > 0 and passing shellcheck -o all."
      },
      {
        taskId: "R05-T038",
        prNumber: 82,
        title: "Add topics and metadata for resistor-color in config.json (#82)",
        url: "https://github.com/S-AI-Projects/bash/pull/82",
        modifications: "Populated \"topics\": [\"arrays\"] for the resistor-color exercise in config.json and logged jq difficulty-2 comparisons and validation evidence in work/R05-T038/.",
        rationale: "Aligns exercise discovery metadata with its array-index lookup implementation (example.sh) and passes bin/configlet lint and bats resistor_color.bats."
      },
      {
        taskId: "R05-T037",
        prNumber: 81,
        title: "Add Bash instructions.append.md for isbn-verifier (#81)",
        url: "https://github.com/S-AI-Projects/bash/pull/81",
        modifications: "Authored Bash-specific learner hints in exercises/practice/isbn-verifier/.docs/instructions.append.md covering hyphen stripping (${var//-/}), input length validation, and 'X' check-digit handling.",
        rationale: "Prevents partial-match regex bugs on oversized inputs without spoiling the solution, backed by verified GNU Bash manual references and 21/21 passing Bats tests."
      },
      {
        taskId: "R05-T036",
        prNumber: 80,
        title: "Add string concatenation and associative-array approaches for raindrops (#80)",
        url: "https://github.com/S-AI-Projects/bash/pull/80",
        modifications: "Created .approaches/ documentation (config.json, introduction.md, content.md, and runnable snippet.txt files) comparing sequential string concatenation and declare -A associative-array lookup.",
        rationale: "Documents idiomatic Bash trade-offs between subshell-free string appending and associative map traversal, validated across 18/18 Bats tests and shellcheck -o all."
      },
      {
        taskId: "R05-T035",
        prNumber: 79,
        title: "Speed up sieve reference solution with indexed array marking (#79)",
        url: "https://github.com/S-AI-Projects/bash/pull/79",
        modifications: "Refactored exercises/practice/sieve/.meta/example.sh to replace the hot composite-marking loop with an indexed array (local -a) sieve and recorded Hyperfine benchmarks in work/R05-T035/.",
        rationale: "Eliminates redundant loop iterations and subshell overhead while enforcing set -o errexit, set -o nounset, Google Shell Style Guide conventions, and shellcheck -o all."
      },
      {
        taskId: "R05-T034",
        prNumber: 78,
        title: "Bring satellite example.sh up to Google Shell Style Guide (#78)",
        url: "https://github.com/S-AI-Projects/bash/pull/78",
        modifications: "Refactored exercises/practice/satellite/.meta/example.sh with strict local variable scoping across recursive buildTree calls, standardized parameter bracing, and main entrypoint structure.",
        rationale: "Eliminates global state leakage during recursive tree traversal and resolves all shellcheck -o all findings cleanly without # shellcheck disable= overrides."
      },
      {
        taskId: "R05-T033",
        prNumber: 77,
        title: "Add track-specific test closing yacht test gap (#77)",
        url: "https://github.com/S-AI-Projects/bash/pull/77",
        modifications: "Built mutation-testing scripts (make_mutants.sh, run_mutants.sh) across 7 mutants and appended a track-specific @test block in exercises/practice/yacht/.meta/template.j2 to regenerate a 30-test yacht.bats suite.",
        rationale: "Closes an uncovered full-house vs. four-of-a-kind edge case discovered via mutation testing, increasing mutant kill rate from 5/7 to 7/7 while passing 30/30 Bats tests."
      },
      {
        taskId: "R05-T032",
        prNumber: 76,
        title: "Add Jinja2 test generator template for simple-cipher (#76)",
        url: "https://github.com/S-AI-Projects/bash/pull/76",
        modifications: "Implemented exercises/practice/simple-cipher/.meta/template.j2 and regenerated simple_cipher.bats across all 16 canonical test cases with proper $BATS_RUN_SKIPPED skip guards.",
        rationale: "Automates test suite synchronization from canonical problem specifications while preserving random-key cipher tests and Bash-specific input validation with zero regressions."
      },
      {
        taskId: "R05-T031",
        prNumber: 63,
        title: "Document excluded phone-number canonical tests (#63)",
        url: "https://github.com/S-AI-Projects/bash/pull/63",
        modifications: "Audited four excluded canonical test cases in exercises/practice/phone-number/.meta/tests.toml, added explanatory comments referencing superseding canonical UUIDs, and archived scratch verification code in work/R05-T031/.",
        rationale: "Ensures full traceability for excluded upstream test cases and passes bin/validate_one_exercise phone-number and git diff --check."
      }
    ]
  },

  projects: {
    featured: [
      {
        title: "Project Suraag — AI Criminal Intelligence & Knowledge-Graph Platform",
        liveUrl: "https://suraagai.vercel.app/",
        githubUrl: "https://github.com/suraagsyndicateix-ux/SURAAG-SIH",
        techStack: "AI / NLP Entity Extraction · Knowledge Graphs · Full-Stack Web · Vercel",
        problemStatement: "Investigative case records and unstructured intelligence reports are fragmented across disconnected documents, making multi-entity pattern discovery slow and error-prone.",
        solutionArchitecture: "End-to-end AI/NLP intelligence pipeline (built for Smart India Hackathon 2026 Problem Statement 189) that ingests unstructured reports, extracts entities and relationships, and maps them into an interactive visual knowledge graph for rapid investigative cross-referencing.",
        individualContribution: "Co-architected the AI/NLP intelligence and knowledge-graph workflow, structured the system presentation/architecture, and deployed the interactive web application on Vercel."
      },
      {
        title: "LLM Perplexity Explorer",
        liveUrl: "https://llm3-explorer.vercel.app",
        githubUrl: "https://github.com/avbalotra/LLM-explorer",
        techStack: "Transformers.js · DistilGPT-2 · JavaScript · Vercel",
        problemStatement: "Next-token probability distributions and sequence perplexity in autoregressive language models are difficult to inspect without local Python/GPU setups.",
        solutionArchitecture: "Single-file client-side NLP visualization engine running quantized Xenova/distilgpt2 directly in the browser to compute real-time token probabilities and perplexity scores.",
        individualContribution: "Designed the interactive interface, structured the client-side inference workflow, and deployed the production app to Vercel."
      },
      {
        title: "Mini Google 1998 — PageRank Search Engine",
        liveUrl: "https://mini-1-rosy.vercel.app",
        githubUrl: "https://github.com/avbalotra/mini-google",
        techStack: "PageRank Algorithm · Graph Ranking · JavaScript · Vercel",
        problemStatement: "Pure keyword-frequency ranking is vulnerable to term stuffing and fails to measure link authority across connected web documents.",
        solutionArchitecture: "Interactive information-retrieval lab comparing 1997 keyword-frequency ranking side-by-side against the 1998 Random Surfer PageRank algorithm (d = 0.85) with live graph inspection.",
        individualContribution: "Implemented the ranking comparison interface, link-graph test cases, documentation, and Vercel deployment."
      }
    ],
    additionalDeployments: [
      {
        name: "Pitstop AI",
        url: "https://pitstop-pulse-car-care.lovable.app",
        description: "Vehicle diagnostics & maintenance tracker."
      },
      {
        name: "CinAI Studios",
        url: "https://cinaistudios.lovable.app",
        description: "Automated video clip sequencing & short-form video creator."
      },
      {
        name: "PennyWise Finance",
        url: "https://pennywise-finances.lovable.app",
        description: "Personal expense & budget tracking web app."
      },
      {
        name: "Matrix Aesthetics",
        url: "https://matrix-aesthetics.lovable.app",
        description: "Workout & fitness progress tracker."
      }
    ]
  },

  education: {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Artificial Intelligence",
    institution: "Newton School of Technology, Ajeenkya DY Patil University (Pune, India)",
    graduation: "2030 (2026 – 2030)",
    focus: "Focusing on systems programming (Python, C), algorithmic complexity, professional networking, and applied AI workflows.",
    achievements: [
      {
        role: "Founding Intern — Kixar",
        period: "2026 – Present",
        status: "Active Internship · Startup Founding Team",
        description: "Contributing as a Founding Intern at Kixar, building product workflows, rapid prototypes, and early-stage engineering operations."
      },
      {
        role: "Smart India Hackathon (SIH) 2026 — Project Suraag (Cleared 3 Evaluation Rounds · Final Results Awaited)",
        period: "2026 · Finalist Track (Awaiting Final Results)",
        link: "https://suraagai.vercel.app/",
        linkLabel: "Suraag AI Live Deployment ↗",
        description: "Participated in Smart India Hackathon 2026 with Suraag AI, successfully advancing through three evaluation levels with our AI/NLP criminal intelligence and knowledge-graph link analysis platform; currently awaiting final national results."
      },
      {
        role: "Open-Source Contributor — S&AI-Projects (bash track)",
        period: "November 2026",
        link: "https://github.com/S-AI-Projects/bash/pulls?q=is%3Apr+author%3Aavbalotra",
        linkLabel: "10 Verified PRs ↗",
        description: "Authored 10 tested pull requests (R05-T031 to R05-T040) covering Bash exercises, mutation testing, and Jinja2 test generation."
      },
      {
        role: "Research Consultant — WorldQuant BRAIN Program",
        period: "November 27, 2026 · Consultant Portal Access Granted",
        link: "https://www.linkedin.com/in/atharav-balotra",
        linkLabel: "Verify on LinkedIn ↗",
        description: "Admitted to the WorldQuant BRAIN Research Consultant Program (India) with Consultant Portal access to design, backtest, and submit statistical quantitative alpha expressions."
      }
    ]
  },

  contact: {
    email: "atharavbalotra08@gmail.com",
    github: "https://github.com/avbalotra",
    githubHandle: "@avbalotra",
    linkedin: "https://www.linkedin.com/in/atharav-balotra"
  }
};

if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
