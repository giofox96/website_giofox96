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
workflowTitle: Workflow
workflow:
  - label: Plan to grid
    text: Each plan is sliced into small cells with TopologicPy.
    image: ./images/step-1.jpg
    dark: flip
  - label: Communities
    text: Louvain detection finds clusters that read as rooms.
    image: ./images/step-2.jpg
    dark: punch
  - label: Room graph
    text: The clusters become a room-to-room graph.
    image: ./images/step-3.jpg
    dark: flip
  - label: Degree centrality
    text: It separates busy hubs from quiet rooms.
    image: ./images/step-4.jpg
    dark: punch
gallery:
  - image: ./images/closeness.jpg
    dark: punch
    alt: Closeness centrality on the first and second floors, highest along the corridors and the short connecting gallery
    caption: Closeness centrality, first and second floor
    diagram: true
    half: true
  - image: ./images/betweenness.jpg
    dark: punch
    alt: Betweenness centrality on the first and second floors, a bright line along the corridors where most routes pass
    caption: Betweenness centrality, square-root colour scale
    diagram: true
    half: true
  - image: ./images/shortest-path.jpg
    dark: flip
    alt: Shortest routes between artworks on both floors, the raw grid path in red and the straightened walking path in blue
    caption: Shortest path between points of interest, raw (red) and straightened (blue)
    diagram: true
---

The study turns two floors of the Uffizi into spatial graphs, to measure how the rooms are connected, reached and crossed.

Closeness and betweenness show the most accessible spaces and the likely crowds. Simulated routes between the masterpieces show where signage and staff matter most.
