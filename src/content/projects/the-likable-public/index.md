---
title: The Likable Public
subtitle: Civic interiors in the economy of likes
year: 2026
category: computational
order: 2
type: Generative AI, digital essay
context: MaCAD, IAAC
summary: "A tool that makes civic interiors \"Instagrammable\", then counts their likes."
keywords: [Generative AI, Interior design, Image generation]
tags: [ComfyUI, Flux LoRA, LM Studio, Python]
team: [Giovanni Carlo Volpe, Marina Osmolovska, Eva Vasileska]
course: Generative AI
faculty: James McBennett, Aymeric Brouez
link: https://blog.iaac.net/the-likable-public/
cover: ./images/cover.jpg
coverAlt: The essay interface with a generated pharmacy interior and its predicted likes
videos:
  - src: video/likable-public-ui.mp4
    poster: video/likable-public-ui.jpg
    caption: The essay interface
    loop: true
story:
  - title: A clinic starts looking like a café
    text: So does a library, and then a school. The essay starts from Guy Debord's *Society of the Spectacle* and looks at civic interiors that pose for a camera that is not there. It reads as an interactive journal, with the original rooms next to the generated ones.
    items:
      - video: video/likable-public-ui.mp4
        poster: video/likable-public-ui.jpg
        alt: Scrolling through the essay, between two walls of original and generated interiors
  - title: What likable looks like
    text: These are real cafés from Instagram and Pinterest. They trained a custom LoRA on Flux 2 Klein, a small model that has learned only this taste.
    items:
      - image: ./images/dataset.jpg
        dark: cut
        alt: Grid of 30 real café interiors used for training
  - title: The likes dial
    text: Any civic interior can be dropped in and restyled. The strength of the LoRA decides how far the room moves towards the café.
    layout: grid
    items:
      - image: ./images/step-3.jpg
        alt: The pharmacy interior in the essay, restyled with warm timber and plants
        caption: A pharmacy, still a pharmacy
      - image: ./images/step-5.jpg
        alt: A generated interior of a staff kitchen with pink arches and a wavy coloured splashback
        caption: A staff kitchen as an avant-garde boutique
  - title: How many likes is a waiting room worth?
    text: The Likes Calculator blends an aesthetic score with a popularity score, then multiplies the result by a random mood. The chance is deliberate, because real engagement also depends on followers, timing and luck.
    items:
      - board: step-4
  - title: Behind the essay
    layout: grid
    items:
      - board: step-2
        caption: From a building and a style to an image and its score
      - board: step-1
        caption: Training the model
---

What happens to public space when it is designed to be looked at more than lived in? This digital essay tests the question on clinics, libraries and waiting rooms.

A custom LoRA restyles each interior, and a Likes Calculator estimates its success. In one test the computers disappeared from an intake desk: function sacrificed for likability.
