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
summary: Street-level noise in Barcelona predicted from OpenStreetMap and space syntax metrics, with accuracy raised from 49% to 70% and models tested in five other European cities.
tags: [XGBoost, SHAP, OpenStreetMap, Space syntax]
team: [Elena Corio, Andrea Cutroni, Giovanni Carlo Volpe, Symon Kipkemei]
course: Data Encoding
faculty: Gabriella Rossi, Georgios Bekakos
link: https://blog.iaac.net/noisexcape-can-open-data-help-us-predict-urban-noise/
cover: ./images/cover.jpg
coverAlt: Barcelona's street network coloured by betweenness and straightness centrality
workflowTitle: Workflow
workflow:
  - label: Noise data
    text: Barcelona's open noise map for day, evening and night, matched to the OpenStreetMap street network.
    board: step-1
  - label: Urban features
    text: 18 variables per street segment, from space syntax centralities to land use and points of interest within 50 m.
    board: step-2
  - label: Models
    text: Linear regression, XGBoost and random forest, trained separately for day, evening and night.
    board: step-3
  - label: Explainability
    text: Ablation studies and SHAP values show that distances to roads and network centrality carry most of the signal.
    board: step-4
  - label: Transfer
    text: "Models trained on Barcelona, then deployed to five other European cities: Viladecans, Zaragoza, Lyon, Berlin and Milan."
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

Noise is one of the most pervasive stressors in cities, yet detailed noise maps are expensive to produce and quickly go out of date. The project asks whether street-level noise can be estimated from openly available spatial data alone.

Barcelona's open noise map provided the target values; OpenStreetMap provided street networks, land use, public transport, traffic signals and points of interest. After matching the two networks and cleaning the data, the dataset held 12,854 street segments, each also described through space syntax metrics such as betweenness and closeness centrality.

Tree-based models clearly outperformed linear regression: for daytime noise, random forest reached a test R² of 0.70 and XGBoost 0.67, against 0.44 for linear regression. Removing tunnel segments, which behaved as acoustic outliers, gave the largest single improvement. Ablation studies showed that distance and network centrality features alone almost match the full feature set.

Adding distance to roads and street centrality raised prediction accuracy in Barcelona from 49% to 70%. Four models were compared, SHAP values showed which features mattered most, and the models were tested in five other European cities, where differences in population density and mobility patterns, not just street geometry, made transfer difficult.
