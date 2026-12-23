---
title: Hyperbuilding 02
subtitle: Structure and facade of a twin-tower megastructure
year: 2026
category: computational
order: 10
type: Megastructure, structural systems, data workflows
context: MaCAD, IAAC
summary: The structure and facade team of a twin-tower hyperbuilding. Program data parsed into loads, a topology-optimised megastructure, mega-diagrid, belt trusses and cores scored on three structural KPIs, then published through Speckle Automate so other teams get CSVs and heatmaps without opening Rhino.
tags: [Grasshopper, Python, Ameba, Topology optimisation, Speckle, BIM]
team: [Shuai Zhang, Giovanni Carlo Volpe, Hala Lahlou]
course: BIMSC Studio, Collaborative Workflows
faculty: Cristóbal Ignacio Burgos Sanhueza, Pablo Antuña Molina, Hari Krishnan (Studio); Libny Pacheco, Christoph Berkmiller, Vladimir Ondejcik (Collaborative Workflows)
link: https://blog.iaac.net/structure-facade-team/
cover: ./images/cover.jpg
coverAlt: Close-up render of the two diagrid towers and the trussed sky bridge between them, with slabs and cores visible through the steel lattice
workflowTitle: Structural workflow
workflow:
  - label: Data parsing
    text: The program team's master dataset, massing and podium translated in Grasshopper and Python into live, self-weight and superimposed loads per slab typology.
    board: data-parsing
  - label: Topology optimisation
    text: Ameba removes material from the design domain to find the load paths of the megastructure.
    board: topology-optimisation
  - label: Cores
    text: 16 × 16 m concrete cores, spaced 40 to 60 m apart for safe egress distances.
    board: cores
  - label: Belt trusses
    text: Belt trusses tie the towers at the sky bridge and the roof, with precast steel joints.
    board: belt-truss
  - label: Diagrid logic
    text: Mega-diagrid with mega-hoops, a cable secondary layer and welded plate joints, subdivided more where curvature is higher.
    board: diagrid-logic
  - label: KPIs
    text: Three massings compared on column-free area ratio, structural efficiency and material usage intensity.
    board: kpis
  - label: Speckle Automate
    text: Every Grasshopper commit triggers a Python function that tags elements, writes CSV schedules and heatmaps, and opens an issue in the model.
    board: how-it-works
  - label: Shared insight
    text: Structural, data and program teams read the results in the browser, without any local software.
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

Hyperbuilding 02 is a twin-tower megastructure designed by several teams in the BIMSC studio of the MaCAD master. Our team was responsible for structure and facade: turning the program team's data into loads, finding the structural system and measuring it with shared KPIs.

In the Collaborative Workflows course we made those results available to everyone else. A Speckle Automate function runs on every new model version, so the other teams get structured data instead of a raw 3D model. The Revit side of the same tower is in [Megadiagrid](../megadiagrid/). The collaborative workflow is also on the [IAAC Blog](https://blog.iaac.net/digital-tools-for-collaborative-workflows-structure-facade-hb02/).
