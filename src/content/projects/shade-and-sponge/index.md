---
title: Shade and Sponge
subtitle: Choosing street trees that keep shade and rain interception in Barcelona
year: 2026
category: computational
featured: true
highlight: true
order: 0
type: Decision-support tool, layout optimisation
context: MaCAD thesis, IAAC
location: Porta, Nou Barris, Barcelona
city: Barcelona
coords: [41.436, 2.177]
summary: "Right tree, right place: more shade without more runoff."
keywords: [Landscape architecture, Climate analysis, Optimisation]
tags: [Python, LiDAR, UTCI, Pluvial runoff, Linear programming, Ladybug, Vue, Landscape]
team: [Giovanni Carlo Volpe]
course: MaCAD Thesis
faculty: Angelos Chronis (supervisor)
link: https://giofox96.github.io/shade-and-sponge/
linkLabel: Open the web tool
cover: ./images/cover.jpg
coverAlt: The Shade and Sponge web tool showing Porta in 3D, with buildings in grey and the street trees coloured by species
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: Porta in Barcelona seen from above, grey buildings and street trees in yellow
workflowTitle: Method
workflow:
  - label: Data and rules
    text: Tree inventory, LiDAR, terrain, flood hotspots and the city's rules.
    board: step-1
  - label: Species from LiDAR
    text: Real crown size and leaf density for 30 species.
    board: step-2
  - label: Runoff and flow paths
    text: A runoff model finds the positions upstream of the floods.
    board: step-3
  - label: Priorities
    text: Summer shade, winter sun and runoff weighed by an exact optimiser.
    board: step-4
  - label: Validation
    text: Checked on UTCI, 26 real projects, Mataró and Florence.
    board: step-5
  - label: Web tool
    text: Draw an area, set the actions, compare the results.
    image: ./images/step-6.jpg
gallery:
  - board: practice-vs-method
    alt: Two maps of Porta comparing the species the city plants with the species the method chooses for the 832 plane positions
    caption: City practice and the method, 832 plane positions in Porta
    diagram: true
  - board: tradeoff
    alt: Scatter chart of summer shade against winter shade for today, city practice, the announced mix, random palettes and the method's weight sweep
    caption: Summer shade against winter shade, all scenarios
    diagram: true
  - board: city
    alt: Map of Barcelona's neighbourhoods coloured by the method's gain over city practice, with key numbers
    caption: City-wide, the method beats practice in 68 of 69 neighbourhoods
    diagram: true
  - board: backtest
    alt: Map of 26 real replacement groups in Barcelona coloured by the method's summer shade gain over what the city planted
    caption: Back-test on 26 real replacement groups
    diagram: true
  - board: gap
    alt: Diagram of the gap in existing tools, which model both services or pick species, but never species tree by tree inside a city's rules
    caption: The gap in the tools reviewed
    diagram: true
  - image: ./images/tool-expert.jpg
    alt: Expert view of the web tool with the neighbourhood map, 3D view and priority triangle
    caption: Expert view
  - image: ./images/tool-compare.jpg
    alt: Side-by-side comparison of today, city practice and the optimised layout in the web tool
    caption: Today, city practice and the method side by side
---

Cities replace street trees one at a time, without knowing what each choice does to shade and storm runoff. My MaCAD thesis picks species and position together, inside Barcelona's own rules.

In the Porta neighbourhood, replacing 832 plane trees this way keeps 102.2% of today's summer shade, against 97.6% with city practice, at equal runoff. City-wide, the method wins in 68 of 69 neighbourhoods.

Code and thesis are open on [GitHub](https://github.com/giofox96/shade-and-sponge).
