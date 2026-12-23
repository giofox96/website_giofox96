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
story:
  - title: One frame, five systems
    text: Slabs, diagrid, belt trusses, windows and cores work as a single structure. It has to cross large spans with few columns, so that the floors stay free for the other teams.
    items:
      - board: structural-system
  - title: Denser where it curves
    text: The mega-diagrid carries the towers, and a second layer of cables ties it together. Where the surface curves more, the grid splits into smaller members, up to four times.
    items:
      - board: diagrid-logic
  - title: Letting the material leave
    text: Ameba starts from a solid block and removes what does no work. What stays is the load path, a tree that branches between the two towers.
    layout: side
    items:
      - video: video/hb02-topology-optimisation.mp4
        poster: video/hb02-topology-optimisation.jpg
        alt: Topology optimisation of the megastructure, material disappearing from the block
  - layout: grid
    items:
      - board: belt-truss
        caption: Belt trusses at the sky bridge and the roof
      - board: cores
        caption: Cores, spaced for safe egress
  - title: The facade
    text: From the rough massing to a clean mesh, then to frame and panels.
    layout: side
    flip: true
    items:
      - video: video/hb02-facade-workflow.mp4
        poster: video/hb02-facade-workflow.jpg
        alt: Massing, shrinkwrap and quad remesh, structural analysis, frame and panels
  - title: Three massings, same three numbers
    text: Shared KPIs made the versions comparable. The final massing keeps 98.6% of the floor free of structure, and pays for it with more material.
    items:
      - board: kpis
  - title: Nobody has to open Rhino
    text: The results used to be locked in our Grasshopper file. Now every new version starts a Speckle function that writes the schedules, colours the model and opens an issue, so the other teams read it all in the browser.
    items:
      - video: video/hb02-speckle-automate.mp4
        poster: video/hb02-speckle-automate.jpg
        controls: true
        alt: Speckle Automate demo, from a Grasshopper commit to heatmaps and reports in the viewer
      - board: problem
        caption: Before, data trapped in Grasshopper
  - title: Under the hood
    layout: grid
    items:
      - board: how-it-works
        caption: What the Speckle function writes
      - board: data-parsing
        caption: From the programme to the loads
  - items:
      - board: slab-typology
        caption: Slab types and loads
      - board: kpi-definitions
        caption: How the KPIs are measured
---

Hyperbuilding 02 is a twin tower designed by several teams of the MaCAD master. Ours was responsible for structure and facade.

A Speckle Automate function shares the results at every new version of the model, so the other teams never have to open Rhino. Read more on the [IAAC Blog](https://blog.iaac.net/digital-tools-for-collaborative-workflows-structure-facade-hb02/), or see the Revit side in [Megadiagrid](../megadiagrid/).
