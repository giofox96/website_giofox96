---
title: Designing for Encounter
subtitle: How spatial analysis reveals the social potential of circulation spaces
year: 2026
category: computational
order: 1
type: Spatial analysis, graphs
context: MaCAD, IAAC
location: Vienna and Berlin
coords: [48.21, 16.37]
city: Vienna
summary: Three cohousing buildings read through room graphs, space syntax, shortest paths and isovists, to find where circulation can become a place to meet.
tags: [Python, Space syntax, Isovists, Graph ML, Cohousing]
team: [Elena Corio, Andrea Cutroni, Giovanni Carlo Volpe, Symon Kipkemei]
course: Graph Machine Learning
faculty: Wassim Jabi, Olga Poletkina
link: https://blog.iaac.net/designing-for-encounter-how-spatial-analysis-reveals-the-social-potential-of-circulation-spaces/
cover: ./images/cover.jpg
coverAlt: Closeness, betweenness and degree centrality maps of the Wohnprojekt Wien floors
gallery:
  - board: floorplans
    alt: Ground and typical floor plans of Wohnprojekt Wien with room functions
    caption: Wohnprojekt Wien, floor plans
    diagram: true
  - board: syntax-wien
    alt: Closeness, betweenness and degree centrality on the Wohnprojekt Wien floors
    caption: Wohnprojekt Wien, space syntax
    diagram: true
  - board: topology
    alt: Topological graph of the typical floor, rooms as nodes and doors and thresholds as links
    caption: Wohnprojekt Wien, topology
    diagram: true
  - board: visibility-wien
    alt: Shortest paths, isovists and visibility on the Wohnprojekt Wien floors
    caption: Wohnprojekt Wien, visibility and movement
    diagram: true
  - board: syntax-gleis21
    alt: Closeness, betweenness and degree centrality on the Gleis21 floors
    caption: Gleis21, space syntax
    diagram: true
  - board: visibility-gleis21
    alt: Shortest paths, isovists and visibility on the Gleis21 floors
    caption: Gleis21, visibility and movement
    diagram: true
  - board: topology-spreefeld
    alt: Topological graph of a Spreefeld floor
    caption: Spreefeld, topology
    diagram: true
  - board: syntax-spreefeld
    alt: Closeness, betweenness and degree centrality on the Spreefeld floors
    caption: Spreefeld, space syntax
    diagram: true
  - board: visibility-spreefeld
    alt: Shortest paths, isovists and visibility on the Spreefeld floors
    caption: Spreefeld, visibility and movement
    diagram: true
  - board: gnn-prediction
    alt: Node label prediction on a single apartment graph, misclassified nodes ringed in red, with 3 of 10 predictions correct
    caption: Appendix, node label prediction
    diagram: true
  - board: gnn-scoring
    alt: Predicted labels, scoring and ground truth for the apartment graph
    caption: Appendix, prediction against ground truth
    diagram: true
---

Corridors in apartment buildings are usually designed for movement, not for meeting: long, narrow and socially inert. Cohousing projects show that simple moves, such as widening a corridor, opening a view or adding a place to pause, can turn circulation into a social catalyst. These decisions are usually intuitive rather than analytical. The project asks whether spatial analysis can systematically identify opportunities for encounter and inform targeted design interventions.

Three cohousing buildings were studied: Wohnprojekt Wien and Gleis21 in Vienna, and Spreefeld in Berlin. Each was read through its floor plans, a topological graph of rooms and connections, space syntax centralities (closeness, betweenness and degree), shortest paths and isovists.

Across the three buildings, high visibility and strong spatial connectivity are the conditions that enable encounter, and the single-loaded corridor shows the greatest social potential. An appendix tested node label prediction with a model pretrained on Swiss dwellings; it labelled every room as a bedroom, showing how such models struggle with less standard, socially oriented housing.
