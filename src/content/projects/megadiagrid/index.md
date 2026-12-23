---
title: Megadiagrid
subtitle: From parametric structure to BIM
year: 2026
category: computational
order: 9
type: Structural system, Grasshopper to Revit workflow
context: MaCAD, IAAC
summary: A twin-tower diagrid generated in Grasshopper and documented in Revit.
keywords: [Parametric design, Structural design, BIM]
tags: [Grasshopper, Karamba, Rhino.Inside.Revit, Revit, Adaptive families, BIM]
team: [Shuai Zhang, Giovanni Carlo Volpe]
course: Integrative Modeling
faculty: Óscar Herrero, Arnau Pros, Marina Melguizo
link: https://blog.iaac.net/integrating-parametric-design-and-bim-a-workflow-for-megadiagrid-structural-systems/
cover: ./images/cover.jpg
coverDark: flip
coverAlt: Two Revit axonometrics of the twin-tower megadiagrid, the second with its diagrid members coloured by radius from blue at the top to red at the base
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: The twin-tower megadiagrid, members coloured by radius
workflow:
  - label: Parametric megadiagrid
    text: Two iterations, with material use down from 1091 to 863 kg/m².
    board: step-1
  - label: Grasshopper to Revit
    text: Rhino.Inside.Revit keeps the parametric model as the single source.
    board: step-2
  - label: Adaptive nodes
    text: 344 spherical nodes placed automatically at the intersections.
    board: step-3
  - label: Spline pipes
    text: 1022 trusses and diagrid members as adaptive families.
    board: step-4
  - label: Documentation
    text: Sections and schedules come straight out of the model.
    board: step-5
  - label: Data filters
    text: Colour shows the radius of every member, 400 to 1500 mm.
    board: step-6
videos:
  - src: video/megadiagrid-presentation.mp4
    poster: video/megadiagrid-presentation.jpg
    caption: From Grasshopper to Revit, project presentation
gallery:
  - board: context
    alt: The two megadiagrid iterations in red and their three KPIs
    caption: Two iterations and their KPIs
    diagram: true
---

The structure is designed in Grasshopper, then rebuilt in Revit through Rhino.Inside.Revit as a fully scheduled BIM model.
