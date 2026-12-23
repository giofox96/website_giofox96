---
title: Hyperbuilding 02
subtitle: Structure and facade of a twin-tower megastructure
year: 2026
category: computational
order: 10
type: Megastructure, structural systems, data workflows
context: MaCAD, IAAC
summary: Structure and facade of a twin-tower megastructure, with live data for every team.
keywords: [Structural design, Topology optimisation, BIM]
tags: [Grasshopper, Python, Ameba, Topology optimisation, Speckle, BIM]
team: [Shuai Zhang, Giovanni Carlo Volpe, Hala Lahlou]
course: BIMSC Studio, Collaborative Workflows
faculty: Cristóbal Ignacio Burgos Sanhueza, Pablo Antuña Molina, Hari Krishnan (Studio); Libny Pacheco, Christoph Berkmiller, Vladimir Ondejcik (Collaborative Workflows)
link: https://blog.iaac.net/structure-facade-team/
cover: ./images/cover.jpg
coverDark: flip
coverAlt: Close-up render of the two diagrid towers and the trussed sky bridge between them, with slabs and cores visible through the steel lattice
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: The steel diagrid of the tower
workflowTitle: Structural workflow
workflow:
  - label: Data parsing
    text: The program team's data becomes loads for each slab type.
    board: data-parsing
  - label: Topology optimisation
    text: Ameba removes material to find the load paths.
    board: topology-optimisation
  - label: Cores
    text: 16 × 16 m concrete cores, 40 to 60 m apart for safe egress.
    board: cores
  - label: Belt trusses
    text: They tie the towers at the sky bridge and the roof.
    board: belt-truss
  - label: Diagrid logic
    text: A mega-diagrid with cables, denser where curvature is higher.
    board: diagrid-logic
  - label: KPIs
    text: Three massings compared on column-free area, efficiency and material.
    board: kpis
  - label: Speckle Automate
    text: Every commit writes schedules and heatmaps, and opens an issue.
    board: how-it-works
  - label: Shared insight
    text: All teams read the results in the browser.
    board: user-workflow
videos:
  - src: video/hb02-facade-workflow.mp4
    poster: video/hb02-facade-workflow.jpg
    caption: Massing, shrinkwrap and quad remesh, structural analysis, frame and panels
    loop: true
  - src: video/hb02-topology-optimisation.mp4
    poster: video/hb02-topology-optimisation.jpg
    caption: Topology optimisation of the megastructure
    loop: true
  - src: video/hb02-speckle-automate.mp4
    poster: video/hb02-speckle-automate.jpg
    caption: Speckle Automate demo, from a Grasshopper commit to heatmaps and reports in the viewer
gallery:
  - board: structural-system
    alt: Why, how and what of the structural system, from slabs, diagrid and belt trusses to windows, lift cores and the main megastructure
    caption: Structural system
    diagram: true
  - board: kpi-definitions
    alt: Definitions of the three KPIs, column-free area ratio, material usage intensity and structural efficiency rating
    caption: Structural KPIs
    diagram: true
  - board: slab-typology
    alt: Table of four slab typologies with thickness, self-weight, superimposed dead load and live load
    caption: Slab typologies and loads
    diagram: true
    half: true
  - board: problem
    alt: The structural Grasshopper definition, with the data silo, bottleneck and asynchronous friction it caused
    caption: The problem, data trapped in Grasshopper
    diagram: true
    half: true
  - board: users
    alt: Target users, the structural team and the data and program teams
    caption: Target users
    diagram: true
  - board: solution
    alt: Proposed solution, from canvas to cloud, automated deliverables and issue notifications
    caption: Proposed solution
    diagram: true
---

Hyperbuilding 02 is a twin tower designed by several teams of the MaCAD master. Ours was responsible for structure and facade.

A Speckle Automate function shares the results at every new version of the model, so the other teams never have to open Rhino. Read more on the [IAAC Blog](https://blog.iaac.net/digital-tools-for-collaborative-workflows-structure-facade-hb02/), or see the Revit side in [Megadiagrid](../megadiagrid/).
