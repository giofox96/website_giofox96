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
workflowTitle: Workflow
workflow:
  - label: Noise data
    text: Barcelona's noise map matched to OpenStreetMap streets.
    board: step-1
  - label: Urban features
    text: 18 variables per street, from centrality to land use.
    board: step-2
  - label: Models
    text: Linear regression, XGBoost and random forest.
    board: step-3
  - label: Explainability
    text: Distance to roads and centrality carry most of the signal.
    board: step-4
  - label: Transfer
    text: Tested in Viladecans, Zaragoza, Lyon, Berlin and Milan.
    board: step-5
videos:
  - src: video/noisexcape-deployment.mp4
    poster: video/noisexcape-deployment.jpg
    caption: Deployment on five cities and conclusions
gallery:
  - board: pipeline
    alt: Pipeline from noise data, street network, points of interest and land use to model training and deployment
    caption: Pipeline
    diagram: true
  - board: centralities
    alt: Barcelona street network coloured by betweenness and straightness centrality
    caption: Network centralities
    diagram: true
  - board: street-network
    alt: Barcelona street network coloured by road category and total width
    caption: Street network features
    diagram: true
  - board: largest-errors
    alt: SHAP values behind the six largest prediction errors
    caption: The six largest errors, feature by feature
    diagram: true
  - board: pca
    alt: Explained variance of the principal components
    caption: Principal component analysis
    diagram: true
  - board: deployment
    alt: Map of Barcelona showing, for each street segment, the difference between the predicted and the true daytime noise class
    caption: Prediction errors, daytime
    diagram: true
  - board: conclusions
    alt: Achievements, limitations and next steps
    caption: Conclusions
    diagram: true
---

Noise maps are expensive and age quickly. NoiseXcape asks whether open data alone can estimate the noise of a street.

The models learned from 12,854 street segments in Barcelona. Distance to roads and street centrality raised accuracy from 49% to 70%. Transfer to other cities proved difficult, because density and mobility differ.
