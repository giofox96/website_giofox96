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
videos:
  - src: video/inhabit-routine.mp4
    poster: video/inhabit-routine.jpg
    caption: Selecting a plan and simulating a daily routine
    loop: true
  - src: video/inhabit-daylight.mp4
    poster: video/inhabit-daylight.jpg
    caption: Daylight check on a selected plan
    loop: true
  - src: video/inhabit-furniture-clusters.mp4
    poster: video/inhabit-furniture-clusters.jpg
    caption: HDBSCAN clusters of the furniture catalogue
    loop: true
story:
  - title: A day in the plan
    text: You describe your household, habits and preferences in your own words. inHabit turns them into a brief, finds a layout and shows how each person would move through it, hour by hour. Every new detail refines the search instead of restarting it.
    items:
      - video: video/inhabit-routine.mp4
        poster: video/inhabit-routine.jpg
        alt: The inHabit interface, a plan is selected and a daily routine plays out in its rooms
  - title: How the same flat looks to the machine
    text: Search tools filter by square metres and bedrooms. Here every apartment is read three times, so the search can look for a similar way of living and a similar organisation of rooms.
    layout: grid
    cols: 3
    items:
      - image: ./images/labelled-plan.jpg
        dark: keep
        alt: Plan of a flat with every piece of furniture labelled
        caption: As furniture, 29 categories
      - image: ./images/described-plan.jpg
        dark: keep
        alt: The same plan with the living area highlighted
        caption: As words, room by room
      - image: ./images/graph-plan.jpg
        dark: keep
        alt: The same plan with its rooms drawn as a graph
        caption: As a graph, doors in red and shared walls in orange
  - title: Is there enough light?
    text: The chosen plan is tested room by room. A daylight simulation shows which rooms stay dark, next to scores for access, adjacency, size and lifestyle.
    layout: side
    items:
      - video: video/inhabit-daylight.mp4
        poster: video/inhabit-daylight.jpg
        alt: The inHabit interface running a daylight check on the selected plan
  - title: When the walls change
    text: The agent can fit the chosen plan to a new boundary by deleting or swapping rooms. Sometimes it is not possible, and it says so.
    items:
      - board: adaptation
  - title: Under the hood
    layout: grid
    items:
      - board: step-5
        caption: The agent
      - board: step-6
        caption: Evaluation of one layout
      - board: step-1
        caption: The dataset
      - board: benchmark
        caption: Three language models compared
  - items:
      - board: search
        caption: Search by words and by graph
      - board: prompts
        caption: The nine test prompts
---

The same floor plan can suit one household and fail another. inHabit lets people describe how they live, then finds the layout that fits and explains why.

Every apartment is stored as text and as a graph of rooms, and the search combines both. An agent can then adapt the plan to a new boundary and test it with daylight and daily routines.
