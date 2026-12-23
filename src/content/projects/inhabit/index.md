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
summary: A conversational copilot that finds the floor plan that fits the way a household lives, using semantic descriptions, room graphs and an agent that explains its choices.
tags: [Python, PlanFinder, HDBSCAN, Grasshopper, RGraphLib, LLM agents, Floor plans]
team: [Elena Corio, Marina Osmolovska, Giovanni Carlo Volpe, Andrea Cutroni, Symon Kipkemei]
course: AIA Studio
faculty: João M. Silva, Bao Trinh, Scott Lebow
link: https://blog.iaac.net/inhabit-rethinking-residential-layout-search-with-spatial-intelligence/
cover: ./images/cover.jpg
coverAlt: The inHabit interface with a conversation panel, a selected floor plan and its scores
workflowTitle: Workflow
workflow:
  - label: Dataset
    text: Over 800 furnished layouts generated with custom Python scripts and PlanFinder.
    board: step-1
  - label: Furniture recognition
    text: Furniture outlines clustered with HDBSCAN, then classified with a catalogue of 29 furniture categories and eight architectural features.
    board: step-2
  - label: Semantic descriptions
    text: Room relationships computed as rules, then written in plain language by a vision language model.
    board: step-3
  - label: Layout graphs
    text: Rooms as nodes, doors and shared walls as edges, with area, shape and compactness.
    board: step-4
  - label: Agent workflow
    text: Reason, search, adapt with Grasshopper and RGraphLib, evaluate, and keep the brief across the conversation.
    board: step-5
  - label: Evaluation
    text: Scores, daylight and daily routines for each person in the household.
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
  - src: video/inhabit-adapt.mp4
    poster: video/inhabit-adapt.jpg
    caption: The adaptation tool reshaping a layout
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

Finding the right home is not only about square metres or the number of bedrooms. The same floor plan can suit one household and fail another: parents with young children, remote workers, retirees or pet owners all experience the same space differently. Search tools still rely on simple filters that miss this.

inHabit is a spatial intelligence copilot. People describe their household, habits and preferences in natural language; the system turns the brief into structured information, searches a database of residential layouts and returns the best match with an explanation. Each new detail refines the search instead of restarting it.

Every apartment is described twice: as text, generated from geometric rules and a vision language model, and as a graph of rooms and their connections. The search combines both, so it looks for similar ways of living and similar spatial organisations. When needed, a stateful agent adapts the chosen plan to a new boundary, then evaluates it with daylight simulation and daily routines for each member of the household.
