---
title: Shade and Sponge
subtitle: A computational method for choosing street-tree replacements that keep shade and rain interception in Barcelona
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
summary: When a street project must replace trees, which species should go where? A trait-based layout method that picks a species for every position inside Barcelona's tree rules, so that summer shade and storm-water interception improve, or at least do not get worse, compared with what the city actually plants.
tags: [Python, LiDAR, UTCI, Pluvial runoff, Linear programming, Ladybug, Vue, Landscape]
team: [Giovanni Carlo Volpe]
course: MaCAD Thesis
faculty: Angelos Chronis (supervisor)
link: https://giofox96.github.io/shade-and-sponge/
linkLabel: Open the web tool
cover: ./cover.jpg
coverAlt: The Shade and Sponge web tool showing Porta in 3D, with buildings in grey and the street trees coloured by species
workflowTitle: Method
workflow:
  - label: Data and rules
    text: Barcelona's tree inventory, a leaf-on LiDAR flight, terrain, flood hotspots and the city's own rules (species palette, 15% cap per species, sidewalk sizes) feed one indicator set per tree position.
    image: ./step-1.jpg
  - label: Species from LiDAR
    text: Crown size and leaf density measured from the LiDAR for 30 species, at equal trunk size, instead of values from catalogues.
    image: ./step-2.jpg
  - label: Runoff and flow paths
    text: An SCS-CN runoff model with a calibrated canopy interception term, and D8 flow routing to find the positions upstream of the flood hotspots.
    image: ./step-3.jpg
  - label: Priorities
    text: Summer shade as a benefit, winter shade as a cost, runoff as a third weight. An exact linear programme (HiGHS) picks one species per position for every mix of weights.
    image: ./step-4.jpg
  - label: Validation
    text: The fast sun-and-shadow proxy checked against Ladybug and Infrared City UTCI, a back-test on 26 real replacement groups, and transfer tests in Mataró and Florence.
    image: ./step-5.jpg
  - label: Web tool
    text: An open tool (Vue, MapLibre, deck.gl) where a design team draws its project area, sets what to keep, move, replace or add, and compares the result with today and with city practice.
    image: ./step-6.jpg
gallery:
  - image: ./practice-vs-method.jpg
    alt: Two maps of Porta comparing the species the city plants with the species the method chooses for the 832 plane positions
    caption: City practice and the method, 832 plane positions in Porta
    diagram: true
    half: true
  - image: ./tradeoff.jpg
    alt: Scatter chart of summer shade against winter shade for today, city practice, the announced mix, random palettes and the method's weight sweep
    caption: Summer shade against winter shade, all scenarios
    diagram: true
    half: true
  - image: ./city.jpg
    alt: Map of Barcelona's neighbourhoods coloured by the method's gain over city practice, with key numbers
    caption: City-wide, the method beats practice in 68 of 69 neighbourhoods
    diagram: true
  - image: ./backtest.jpg
    alt: Map of 26 real replacement groups in Barcelona coloured by the method's summer shade gain over what the city planted
    caption: Back-test on 26 real replacement groups
    diagram: true
    half: true
  - image: ./gap.jpg
    alt: Diagram of the gap in existing tools, which model both services or pick species, but never species tree by tree inside a city's rules
    caption: The gap in the tools reviewed
    diagram: true
    half: true
  - image: ./tool-expert.jpg
    alt: Expert view of the web tool with the neighbourhood map, 3D view and priority triangle
    caption: Expert view
  - image: ./tool-compare.jpg
    alt: Side-by-side comparison of today, city practice and the optimised layout in the web tool
    caption: Today, city practice and the method side by side
---

Cities replace street trees one at a time, when a tree dies or a street is rebuilt. Barcelona replaced 10,976 between 2018 and 2026, and its largest case is the plane tree, which the city plans to reduce under a 15% cap per species. The city's rules fix how many trees of each species may stand and how large each may be, but no published document estimates what a choice does to a street's shade or storm runoff.

Shade and Sponge is a computational method for that choice, and my MaCAD thesis at IAAC, completed in December 2026. When a street project must replace trees, it chooses the species and position of each one, inside the city's rules, so that pedestrian cooling and storm-water interception improve, or at least do not get worse, compared with the city's own practice and with today.

In Porta, a Barcelona neighbourhood where heat and flooding overlap, replacing the 832 planes at the same species diversity as city practice keeps 102.2% of today's summer shade with the method, against 97.6% with city practice, with less winter shade than today and equal runoff. In a back-test on 26 real replacement groups it gives more summer shade in 23. City-wide it beats practice in 68 of 69 neighbourhoods, and it holds on six of six streets in Mataró and ten of ten sites in Florence. Heat and runoff do not trade off, because both follow crown area and density: the real trade-off is between summer shade and winter sun.

The code, data pipeline and thesis text are open on [GitHub](https://github.com/giofox96/shade-and-sponge).
