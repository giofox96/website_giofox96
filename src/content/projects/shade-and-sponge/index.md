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
story:
  - title: Same trees to replace, two choices
    text: Barcelona wants fewer plane trees and caps every species at 15%. Its rules fix how many trees of each species may stand, not what the choice does to a street. Drag the line to compare the two for the 832 planes of Porta, at the same species diversity.
    layout: compare
    legend:
      - {color: '#3c6640', label: '*Celtis australis*'}
      - {color: '#263c66', label: '*Melia azedarach*'}
      - {color: '#683626', label: '*Gleditsia triacanthos*'}
      - {color: '#8b6a22', label: '*Grevillea robusta*'}
      - {color: '#cfc9bb', label: Other species}
    items:
      - image: ./images/species-practice.jpg
        dark: flip
        alt: Map of Porta with the species the city plants, mixed along every street
        caption: City practice
      - image: ./images/species-method.jpg
        dark: flip
        alt: Map of Porta with the species the method chooses, grouped street by street
        caption: The method
  - title: A tool for the street in front of you
    text: The designer draws an area and decides tree by tree what to keep, move, replace or add. An exact optimiser then picks the species for each position, and the tool compares the result with today and with what the city would plant.
    items:
      - image: ./images/tool-expert.jpg
        alt: Expert view of the web tool with the neighbourhood map, 3D view and priority triangle
  - layout: grid
    items:
      - image: ./images/step-6.jpg
        alt: Start screen of the web tool, asking which trees to plant on this street
        caption: Guided start
      - image: ./images/tool-compare.jpg
        alt: Side-by-side comparison of today, city practice and the optimised layout in the web tool
        caption: Three scenarios side by side
  - title: Thirty species, measured
    text: Crown size and leaf density come from the LiDAR of Barcelona's own trees, not from a catalogue. They decide both how much shade a tree gives and how much rain it holds.
    items:
      - board: step-2
  - title: Does it hold beyond Porta?
    text: In a back-test on 26 replacements the city really made, the method gives more summer shade in 23. It also holds on six of six streets in Mataró and ten of ten sites in Florence.
    items:
      - board: city
      - board: backtest
  - title: The real trade-off is with winter sun
    text: Shade and runoff do not compete, because both follow crown area and density. What more summer shade can cost is sun in winter, so the designer sets the balance.
    layout: side
    items:
      - board: tradeoff
  - title: Under the hood
    layout: grid
    items:
      - board: step-1
        caption: Data, rules and the optimiser
      - board: step-3
        caption: Where the rain runs
      - board: step-4
        caption: Weighing shade, sun and runoff
      - board: gap
        caption: What existing tools leave out
  - items:
      - board: step-5
        caption: Checked on thermal comfort
---

Cities replace street trees one at a time, without knowing what each choice does to shade and storm runoff. My MaCAD thesis picks species and position together, inside Barcelona's own rules.

In the Porta neighbourhood, replacing 832 plane trees this way keeps 102.2% of today's summer shade, against 97.6% with city practice, at equal runoff. City-wide, the method wins in 68 of 69 neighbourhoods.

Code and thesis are open on [GitHub](https://github.com/giofox96/shade-and-sponge).
