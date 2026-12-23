---
title: inHabit
subtitle: Residential layout search with spatial intelligence
year: 2026
category: computational
featured: true
highlight: true
order: 1
type: AI agent, layout search
context: MaCAD, IAAC
summary: Tell it how you live, and it finds the floor plan that fits.
keywords: [AI in architecture, Housing, Space planning]
tags: [Python, PlanFinder, HDBSCAN, Grasshopper, RGraphLib, LLM agents, Floor plans]
team: [Elena Corio, Marina Osmolovska, Giovanni Carlo Volpe, Andrea Cutroni, Symon Kipkemei]
course: AIA Studio
faculty: João M. Silva, Bao Trinh, Scott Lebow
link: https://blog.iaac.net/inhabit-rethinking-residential-layout-search-with-spatial-intelligence/
cover: ./images/cover.jpg
coverAlt: The inHabit interface with a conversation panel, a selected floor plan and its scores
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: Axonometric of a two-bedroom flat with coloured rooms, and the graph that links them floating above
workflowTitle: Workflow
workflow:
  - label: Dataset
    text: Over 800 furnished layouts from Python scripts and PlanFinder.
    board: step-1
  - label: Furniture recognition
    text: Outlines clustered with HDBSCAN and matched to 29 categories.
    board: step-2
  - label: Semantic descriptions
    text: Rules and a vision language model describe each room.
    board: step-3
  - label: Layout graphs
    text: Rooms as nodes, doors and shared walls as edges.
    board: step-4
  - label: Agent workflow
    text: It reasons, searches, adapts and evaluates, and remembers the brief.
    board: step-5
  - label: Evaluation
    text: Scores, daylight and daily routines for each person.
    board: step-6
videos:
  - src: video/inhabit-daylight.mp4
    poster: video/inhabit-daylight.jpg
    caption: Daylight check on a selected plan
    loop: true
  - src: video/inhabit-routine.mp4
    poster: video/inhabit-routine.jpg
    caption: Selecting a plan and simulating a daily routine
    loop: true
  - src: video/inhabit-furniture-clusters.mp4
    poster: video/inhabit-furniture-clusters.jpg
    caption: HDBSCAN clusters of the furniture catalogue
    loop: true
gallery:
  - board: interface
    alt: The inHabit interface with six numbered areas
    caption: The interface, six things to look at
    diagram: true
  - board: approach
    alt: "The three phases of the tool: understand, explore and evaluate"
    caption: Understand, explore, evaluate
    diagram: true
  - board: feedback
    alt: Agent diagram with user prompt, reason node, clarification and household extraction
    caption: Reasoning and feedback
    diagram: true
  - board: search
    alt: Description space and graph space combined to select a layout
    caption: Semantic and graph search
    diagram: true
  - board: adaptation
    alt: Layouts adapted to new boundaries by deleting or swapping rooms, and a case where adaptation fails
    caption: Layout adaptation
    diagram: true
  - board: benchmark
    alt: Radar charts comparing Qwen3, Gemini 2.5 Flash and Claude Haiku 4.5
    caption: Language model benchmark
    diagram: true
  - board: prompts
    alt: Nine test prompts for three households, each described first by household, then by rooms and layout, then by daily routine
    caption: Test prompts
    diagram: true
---

The same floor plan can suit one household and fail another. inHabit lets people describe how they live, then finds the layout that fits and explains why.

Every apartment is stored as text and as a graph of rooms, and the search combines both. An agent can then adapt the plan to a new boundary and test it with daylight and daily routines.
