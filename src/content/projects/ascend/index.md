---
title: Ascend
subtitle: Parametric staircase design from web to CAD
year: 2026
category: computational
featured: true
order: 6
type: Web app, Rhino Compute
context: MaCAD, IAAC
summary: Design a staircase in the browser and take it straight to CAD.
keywords: [Parametric design, Design automation, Web development]
tags: [Rhino Compute, Grasshopper, Web]
team: [Giovanni Carlo Volpe]
course: Cloud-based Data Management
faculty: Justyna Szychowska, Chuck Driesler, Sophie Moore
link: https://blog.iaac.net/ascend-democratizing-parametric-staircase-design-from-web-to-cad/
cover: ./images/cover.jpg
coverAlt: The Ascend web app showing a spiral staircase with its parameter panel
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: A steel and wood spiral staircase
videos:
  - src: video/ascend-demo.mp4
    poster: video/ascend-demo.jpg
    caption: Ascend web app demo
story:
  - title: A staircase in one sitting
    text: A client, an interior designer and an architect can work on the same model together. Sliders and menus replace the CAD commands, so a small change no longer needs the architect at the keyboard.
    items:
      - video: video/ascend-demo.mp4
        poster: video/ascend-demo.jpg
        controls: true
        alt: Demo of the Ascend web app
  - title: Every option can be built
    text: Rise, width, thickness, balusters and handrails move within sensible limits. Each change goes to a Rhino Compute server that recalculates the Grasshopper definition, so the result is a real model and not a picture of one. A wall gives the proportions of the room.
    layout: side
    flip: true
    items:
      - image: ./images/controls.jpg
        alt: Parameter sliders for rise, width, thickness, handrails and balusters next to a linear staircase
  - title: Material is part of the choice
    text: Concrete and plaster, wood, zinc, glass. The same staircase changes character without starting again. When it is ready, Export downloads a clean, layered .3dm file for the architect's CAD or BIM model.
    layout: side
    items:
      - image: ./images/u-shape.jpg
        alt: A U-shaped staircase with timber steps and glass panels in the Ascend interface
---

Ascend brings staircase design from CAD software into the browser, where clients and architects work on the same 3D model.

Every slider recalculates a Grasshopper definition through Rhino Compute, so each option is accurate and ready to export as a layered .3dm file.
