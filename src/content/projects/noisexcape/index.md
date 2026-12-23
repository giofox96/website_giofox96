---
title: NoiseXcape
subtitle: Can open data help us predict urban noise?
year: 2026
category: computational
featured: true
highlight: true
order: 2
type: Machine learning, urban noise
context: MaCAD, IAAC
location: Barcelona
coords: [41.39, 2.17]
summary: How loud is a street? Open data makes a prediction, five other cities test it.
keywords: [Machine learning, Urban analysis, Geospatial data]
tags: [XGBoost, SHAP, OpenStreetMap, Space syntax]
team: [Elena Corio, Andrea Cutroni, Giovanni Carlo Volpe, Symon Kipkemei]
course: Data Encoding
faculty: Gabriella Rossi, Georgios Bekakos
link: https://blog.iaac.net/noisexcape-can-open-data-help-us-predict-urban-noise/
cover: ./images/cover.jpg
coverDark: keep
coverAlt: Barcelona's street network coloured by betweenness and straightness centrality
card: ./images/card.jpg
cardLight: ./images/card-light.jpg
cardAlt: Barcelona's streets, from violet to yellow or orange by straightness centrality
videos:
  - src: video/noisexcape-deployment.mp4
    poster: video/noisexcape-deployment.jpg
    caption: Deployment on five cities and conclusions
story:
  - title: The city by day and by night
    text: Drag the line. This is Barcelona's open noise map, matched to the streets of OpenStreetMap. It is what the models learn to predict, separately for day, evening and night.
    layout: compare
    legend:
      - {color: '#a02020', label: Over 70 dB}
      - {color: '#e89a7a', label: 60 to 70 dB}
      - {color: '#c9c9c9', label: 50 to 60 dB}
      - {color: '#92a9e6', label: 40 to 50 dB}
      - {color: '#3b48b8', label: Under 40 dB}
    items:
      - image: ./images/noise-day.jpg
        dark: keep
        alt: Barcelona noise map by day, main roads in red
        caption: Day
      - image: ./images/noise-night.jpg
        dark: keep
        alt: Barcelona noise map by night, many streets turned blue
        caption: Night
  - title: A street is loud because of where it is
    text: Every street has 18 variables, from its width to the shops within 50 metres. The ones that count most are about position, how central a street is and how far it is from the main roads. On their own they almost match the full set.
    items:
      - board: step-2
      - board: centralities
  - title: Where the model gets it wrong
    text: The errors are spread all over the city, with no district to blame. The largest single improvement came from removing the tunnels, which behave like nothing else.
    items:
      - board: deployment
      - board: largest-errors
        caption: The six largest errors, feature by feature
  - title: Five other cities
    text: The models then left home, for Viladecans, Zaragoza, Lyon, Berlin and Milan. They still tell a loud artery from a quiet street, but the exact class is often wrong. In Berlin the noise is always overestimated.
    layout: side
    items:
      - board: step-5
  - title: The presentation
    items:
      - video: video/noisexcape-deployment.mp4
        poster: video/noisexcape-deployment.jpg
        controls: true
        alt: Presentation of the deployment on five cities and the conclusions
  - title: Under the hood
    items:
      - board: pipeline
        caption: The whole pipeline
      - board: step-3
        caption: Three models, true against predicted noise
  - layout: grid
    items:
      - board: step-4
        caption: What each feature adds
      - board: pca
        caption: Principal components
  - items:
      - board: street-network
        caption: Road category and total width
      - board: conclusions
---

Noise maps are expensive and age quickly. NoiseXcape asks whether open data alone can estimate the noise of a street.

The models learned from 12,854 street segments in Barcelona. Distance to roads and street centrality raised accuracy from 49% to 70%. Transfer to other cities proved difficult, because density and mobility differ.
