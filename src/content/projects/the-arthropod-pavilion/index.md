---
title: The Arthropod Pavilion
subtitle: Biomimetic lattice shell
year: 2025
category: computational
featured: true
order: 3
type: Pavilion, structural optimisation
context: MaCAD, IAAC
summary: A horseshoe crab's shell, turned into a lattice pavilion.
keywords: [Form-finding, Structural optimisation, Biomimicry]
tags: [Kangaroo, Alpaca4d, Lilypad, Crystallon]
team: [Shuai Zhang, Giovanni Carlo Volpe]
course: Structural Optimization
faculty: Aaron Porterfield, Marco Pellegrino, Matea Pinjusic
link: https://blog.iaac.net/the-arthropod-pavillion/
cover: ./images/cover.jpg
coverAlt: The white lattice pavilion standing on curved legs in a park, people relaxing on the grass around it
card: ./images/card.jpg
cardAlt: The white lattice pavilion standing on its legs in Piazza della Signoria, Florence
dot: cover
videos:
  - src: video/arthropod-optimisation.mp4
    poster: video/arthropod-optimisation.jpg
    caption: Lattice optimisation running in Grasshopper
    loop: true
story:
  - title: The first version bent too much
    text: Its long cantilevers moved by 400 mm. We shortened them, added supports so the loads had a more direct path to the ground, and took away the outer loop where the stress was concentrating. The second version is lighter and moves almost five times less.
    layout: grid
    items:
      - board: step-4
        caption: First version
      - board: step-5
        caption: Second version
  - items:
      - image: ./images/park.jpg
        alt: The pavilion in a sunlit park, its arched lattice legs seen from the side, with children playing on the lawn
  - title: Lines of force
    text: A shell works when it follows its loads. The principal stress lines show how the loads want to travel, and the mesh is redrawn to follow them.
    items:
      - board: stress-lines
  - title: From skin to lattice
    text: A relaxed mesh gives the shape. A body-centred cubic lattice then fills its thickness, so form and structure are the same thing.
    layout: side
    flip: true
    items:
      - video: video/arthropod-optimisation.mp4
        poster: video/arthropod-optimisation.jpg
        alt: Lattice optimisation running in Grasshopper
  - layout: grid
    cols: 3
    items:
      - image: ./images/step-1.jpg
        dark: cut
        alt: The relaxed mesh of the pavilion in grey
        caption: Mesh
      - image: ./images/step-2.jpg
        dark: flip
        alt: Principal stress lines in pink and green on the mesh
        caption: Stress lines
      - image: ./images/step-3.jpg
        dark: flip
        alt: The shell filled with lattice cells
        caption: Lattice
  - title: In Florence
    layout: grid
    items:
      - image: ./images/florence-1.jpg
        alt: Visualisation of the pavilion in a Florentine square, with people around it
      - image: ./images/florence-2.jpg
        alt: Visualisation of the pavilion in front of Palazzo Vecchio, Florence
  - title: Under the hood
    items:
      - board: lattice-data
        caption: The structural model
      - board: workflow-revised
        caption: The Grasshopper workflow, second version
---

Form-finding gives the pavilion its shape, stress lines guide the structure, and a cubic lattice fills the shell.

After a first analysis we shortened the cantilevers, added supports and removed the outer loop. Maximum displacement dropped to 83 mm, with 6 overutilised beams out of about 45,500.
