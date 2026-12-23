---
title: Uffizi as a Graph
subtitle: Reading the gallery's first and second floors through spatial graphs
year: 2026
category: computational
order: 3
type: Spatial analysis, graphs
context: MaCAD, IAAC
location: Uffizi Gallery, Florence
coords: [43.768, 11.255]
city: Florence
summary: Two floors of the Uffizi read as a graph, to see how visitors move.
keywords: [Spatial analysis, Cultural heritage, Machine learning]
tags: [Python, TopologicPy, Space syntax, Graph ML, Community detection]
course: Graph Machine Learning
faculty: Wassim Jabi, Olga Poletkina
link: https://github.com/giofox96/Graph_ML-Giovanni_Carlo_Volpe/tree/main/Assignment_02_Giovanni-Carlo-Volpe
linkLabel: Notebooks and report on GitHub
cover: ./images/cover.jpg
coverDark: punch
coverAlt: Closeness and degree centrality maps of the Uffizi first and second floors, warm colours along the long corridors
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: Floor plan of the Uffizi, rooms coloured from blue to yellow by closeness centrality
story:
  - title: Easy to reach, easy to crowd
    text: Drag the line. Closeness shows the spaces that are easiest to reach from everywhere else. Betweenness shows where almost every route has to pass, the two long corridors, and so where a crowd is most likely.
    layout: compare
    items:
      - image: ./images/closeness.jpg
        dark: punch
        alt: Closeness centrality on the first and second floors, highest along the corridors and the short connecting gallery
        caption: Closeness
      - image: ./images/betweenness.jpg
        dark: punch
        alt: Betweenness centrality on the first and second floors, a bright line along the corridors where most routes pass
        caption: Betweenness
  - title: A visitor with a short list
    text: They want to see the *Birth of Venus* or the *Annunciation*, and the study simulates the shortest walk between the works. The raw path (red) snaps to the grid, so it is straightened into a line a person would really walk (blue), still respecting the walls.
    items:
      - image: ./images/shortest-path.jpg
        dark: flip
        alt: Shortest routes between artworks on both floors, the raw grid path in red and the straightened walking path in blue
  - title: The rooms find themselves
    text: Each floor is cut into small cells, with no idea of what a room is. Community detection groups the cells that belong together, and the groups come out as rooms and zones.
    layout: compare
    flip: true
    items:
      - image: ./images/step-1.jpg
        dark: flip
        alt: Both floors sliced into a regular grid of small cells
        caption: Cells
      - image: ./images/step-2.jpg
        dark: punch
        alt: The same floors with the cells coloured by community
        caption: Communities
  - title: Hubs and quiet corners
    text: Once the groups are linked, the museum becomes a graph of rooms. The best-connected ones are gathering points, the others stay on the quiet edge of the visit.
    layout: grid
    items:
      - image: ./images/step-3.jpg
        dark: flip
        alt: The room graph drawn over the outline of both floors
        caption: The room graph
      - image: ./images/step-4.jpg
        dark: punch
        alt: Degree centrality of the rooms on both floors
        caption: Degree centrality
---

The study turns two floors of the Uffizi into spatial graphs, to measure how the rooms are connected, reached and crossed.

Closeness and betweenness show the most accessible spaces and the likely crowds. Simulated routes between the masterpieces show where signage and staff matter most.
