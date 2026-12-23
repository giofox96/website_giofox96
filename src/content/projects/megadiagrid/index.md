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
videos:
  - src: video/megadiagrid-presentation.mp4
    poster: video/megadiagrid-presentation.jpg
    caption: From Grasshopper to Revit, project presentation
story:
  - title: A drawing that knows its sizes
    text: Drag the line. In Revit every member carries its own data, so a view filter is enough to show the radius, from 400 mm at the top to 1500 mm at the base.
    layout: compare
    legend:
      - {color: '#0b5fe8', label: 400–600 mm}
      - {color: '#12c06a', label: 600–850 mm}
      - {color: '#ffc400', label: 850–1100 mm}
      - {color: '#ff8400', label: 1100–1350 mm}
      - {color: '#e02a0a', label: 1350–1500 mm}
    items:
      - image: ./images/axo.jpg
        dark: keep
        alt: The megadiagrid as a grey Revit model
        caption: Model
      - image: ./images/axo-radius.jpg
        dark: keep
        alt: The same model with every member coloured by radius
        caption: Data
  - title: The joint
    text: Where the members meet there is a sphere, an adaptive family with 3, 4 or 6 points. Grasshopper finds the intersections and places all 344 of them.
    layout: side
    items:
      - board: step-3
  - title: The belts
    text: Belt trusses tie the two towers at the sky bridge and at the roof. With the diagrid they add up to 1022 members, all adaptive families.
    layout: side
    flip: true
    items:
      - board: step-4
  - title: Lighter, and freer inside
    text: The second iteration takes the structure from 1091 to 863 kg/m² and leaves more of the floor without columns.
    items:
      - board: step-1
  - title: One model, two programs
    text: Grasshopper stays the source. Rhino.Inside.Revit carries the geometry across, and sections and schedules come straight out of the model.
    layout: grid
    items:
      - board: step-2
        caption: Rhino.Inside.Revit
      - board: step-5
        caption: Section and schedules
  - title: The presentation
    items:
      - video: video/megadiagrid-presentation.mp4
        poster: video/megadiagrid-presentation.jpg
        controls: true
        alt: Presentation of the workflow from Grasshopper to Revit
---

The structure is designed in Grasshopper, then rebuilt in Revit through Rhino.Inside.Revit as a fully scheduled BIM model.
