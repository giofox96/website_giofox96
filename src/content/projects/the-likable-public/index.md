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
workflowTitle: Workflow
workflow:
  - label: Dataset and LoRA
    text: Café interiors from Instagram and Pinterest train the model.
    board: step-1
  - label: Text to text
    text: A building becomes prompts in six architectural styles.
    board: step-2
  - label: Image generation
    text: "The strength of the LoRA works as a \"likes dial\"."
    image: ./images/step-3.jpg
  - label: Likes Calculator
    text: An aesthetic score and a popularity score become a like count.
    board: step-4
  - label: Interface
    text: An interactive journal with original and generated interiors.
    image: ./images/step-5.jpg
videos:
  - src: video/likable-public-ui.mp4
    poster: video/likable-public-ui.jpg
    caption: The essay interface
    loop: true
gallery:
  - board: question
    alt: "The essay's question: what happens to public space when it is designed for the economy of likes, as clinics, libraries and schools start to look like cafés"
    caption: The question
    diagram: true
---

What happens to public space when it is designed to be looked at more than lived in? This digital essay tests the question on clinics, libraries and waiting rooms.

A custom LoRA restyles each interior, and a Likes Calculator estimates its success. In one test the computers disappeared from an intake desk: function sacrificed for likability.
