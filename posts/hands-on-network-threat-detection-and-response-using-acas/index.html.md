---
title: "Hands-On Network Threat Detection and Response Using ACAS"
slug: hands-on-network-threat-detection-and-response-using-acas
canonical_url: https://strongcourage.github.io/posts/hands-on-network-threat-detection-and-response-using-acas/
collection: Posts
published_at: 2025-10-31T00:00:00.000Z
updated_at: 2025-10-31T00:00:00.000Z
tags: []
excerpt: "Hands-on course exercises for AI-based network threat detection and response with ACAS: DPI, feature extraction, rule- and ML-based detection, and XAI (SHAP/LIME) incident analysis."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/hands-on-network-threat-detection-and-response-using-acas/
- You are here: Home > Posts > Posts > Hands-On Network Threat Detection and Response Using ACAS

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

[Overview](#overview)[Hands-On Exercises](#hands-on-exercises)[Hands-on exercise 1: Platform Exploration](#hands-on-exercise-1-platform-exploration)[Hands-on exercise 2: DPI and Feature Extraction](#hands-on-exercise-2-dpi-and-feature-extraction)[DPI & Network Analysis](#dpi-and-network-analysis)[Feature Extraction](#feature-extraction)[Hands-on exercise 3: Exploring Anomaly Detection Techniques](#hands-on-exercise-3-exploring-anomaly-detection-techniques) [Rule-based Detection](#rule-based-detection)[Prebuilt Models Assessment](#prebuilt-models-assessment)[ML-based Detection](#ml-based-detection)[Hands-on exercise 4: XAI Analysis](#hands-on-exercise-4-xai-analysis)[Final Hands-On Assessment (Capstone)](#final-hands-on-assessment-capstone)

## Overview

This document presents a series of hands-on exercises demonstrating how to use the Advanced Cybersecurity Analytics Service (ACAS) for AI-based analysis of network events captured by the Montimage Monitoring Tools (MMT) in the course **Hands-On Network Threat Detection and Response Using ACAS**. Overall, the tool enables security operators to protect network infrastructures using hybrid approaches that detect and respond to network threats and anomalies in (near) real time. It also provides root-cause insights, the ability to perform adversarial attacks, and mechanisms to assess the accountability and resilience of AI models. Additionally, it supports automated responses through integration with Security Orchestration, Automation, and Response (SOAR) platforms. Through the integration of popular Explainable AI (XAI) methods, such as SHAP and LIME, and Large Language Models (LLMs), the tool helps security operators understand raised alerts, identify malicious flows, and receive recommended mitigation actions.

In the hands-on exercises, we focus on several web-based exercises to explore and become familiar with key functionalities, including deep packet inspection (DPI), feature extraction, model evaluation, rule-based detection, threat prediction, and XAI-driven incident analysis. The goal is to assess detection accuracy, usability, and performance under realistic network scenarios, gather participant feedback, and identify areas for improvement. The results will help determine the tool’s readiness for Security Operations Center (SOC) deployment and its potential to enhance analysts’ threat detection and response workflows in small and medium-sized enterprises (SMEs).

💡

It is recommended to log in to the tool using a Google or GitHub account to access all non‑admin features. For each task, logged‑in users are encouraged to experiment with the provided sample PCAP files (captured from normal user activity, collected by our honeypot or attack generation tools) or to upload their own (maximum size: 10 MB).

## Hands-On Exercises

### **Hands-on exercise 1: Platform Exploration**

-   **Tool URL**: [https://ndr.montimage.eu](https://ndr.montimage.eu/)
-   **Video Demo**: [Tool Overview](https://drive.google.com/file/d/1BG1DVjE6xJM97UyN5vWRvpKUH_d9lrSa/view?usp=sharing)
-   **Contact**: Manh Nguyen ([manhdung.nguyen@montimage.eu](mailto:manhdung.nguyen@montimage.eu)), Edgardo Montes de Oca ([edgardo.montesdeoca@montimage.eu](mailto:edgardo.montesdeoca@montimage.eu))

✍️

**Your task**:

1.  Access the platform — Open [https://ndr.montimage.eu](https://ndr.montimage.eu/) in your browser
2.  Register/Login — Create an account or log in
3.  Explore the interface — Navigate through each section to understand the layout
4.  Upload a sample file — Use one of the provided sample PCAP files
5.  View DPI results — Examine the traffic statistics and protocol distribution
6.  Note the features — Observe the extracted features for the uploaded file

  

[![Figure 1. Important APIs.](https://strongcourage.github.io/_astro/image.C6kh5qvm_Z1Q8EeD.webp)](https://strongcourage.github.io/_astro/image.C6kh5qvm_Z1Q8EeD.webp)

**Figure 1. Important APIs.**

[![Figure 2. Landing page (logged in as admin).](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_10.51.17.C4G69lTv_Z1eaNj8.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_10.51.17.C4G69lTv_Z1eaNj8.webp)

**Figure 2. Landing page (logged in as admin).**

  

### **Hands-on exercise 2**: **DPI and Feature Extraction**

✍️

**Your task**:

1.  Upload a PCAP file — Use a sample file from the platform
2.  Examine traffic statistics — Note total packets, duration, and unique IPs
3.  Review protocol hierarchy — Identify the dominant protocols
4.  Explore bidirectional flows — Find the largest and longest flows
5.  View extracted features — Examine at least 10 different features
6.  Compare distributions — If multiple samples are available, compare feature distributions

#### DPI & Network Analysis

In this exercise, participants explore how the Deep Packet Inspection (DPI) and Network Analysis module processes and analyzes network traffic using our [`mmt-dpi`](https://github.com/Montimage/mmt-dpi) & [`mmt-probe`](https://github.com/Montimage/mmt-probe) . The goal is to gain insights into the structure and behavior of network flows captured in PCAP files. Participants can visualize key traffic characteristics such as the protocol timeline, protocol hierarchy, flow statistics, protocol distribution, application protocols, and bidirectional flows on the DPI page. Furthermore, they can examine top active users, geographical distribution, network topology, and top communication links on the Network Analysis page.

[![Figure 3. DPI configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.05.24.C3FLYZ_M_Zo2Mc3.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.05.24.C3FLYZ_M_Zo2Mc3.webp)

**Figure 3. DPI configurations.**

  

[![Figure 4. Visualization of selected DPI analysis results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.05.54.DqUhTYCi_Wrlw6.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.05.54.DqUhTYCi_Wrlw6.webp)

**Figure 4. Visualization of selected DPI analysis results.**

  

[![Figure 5. Network Analysis configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.08.32.yHQT-g4G_Z1vR7ed.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.08.32.yHQT-g4G_Z1vR7ed.webp)

**Figure 5. Network Analysis configurations.**

[![Figure 6. Visualization of selected Network Analysis results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.09.00.DmUQygoB_18zXn.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.09.00.DmUQygoB_18zXn.webp)

**Figure 6. Visualization of selected Network Analysis results.**

  

#### Feature Extraction

In this exercise, participants explore how the Feature Extraction module processes network traffic captured in PCAP files. The goal is to transform low-level network events obtained in the exercise above of the DPI and Network Analysis process into meaningful flow-based features that can be used for machine learning and anomaly detection. These events are preprocessed to aggregate and compute features, including byte counts, packet inter-arrival times, and flow duration statistics. Finally, the processed features are saved in `.pkl` format and converted to CSV, making them ready for subsequent tasks such as model training, evaluation, and XAI-based analysis.

  

[![Figure 7. Feature Extraction configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.15.16.ByN42Cct_ZSsB7l.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.15.16.ByN42Cct_ZSsB7l.webp)

**Figure 7. Feature Extraction configurations.**

  

[![Figure 8. Visualizations of selected Feature Extraction results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.15.45.BMDV_ZG4_wJlPs.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.15.45.BMDV_ZG4_wJlPs.webp)

**Figure 8. Visualizations of selected Feature Extraction results.**

### **Hands-on exercise 3**: Exploring Anomaly Detection Techniques

✍️

**Your task**:

1.  Select a PCAP file
2.  Run rule-based detection
3.  Run ML-based detection
4.  View metrics
5.  Observe detected abnormal flows

#### Rule-based Detection

In this exercise, participants explore how the tool detects anomalies in network traffic using the rule-based approach. The system includes a set of predefined security rules for rule-based anomaly detection using [`mmt-security`](https://github.com/Montimage/mmt-security). For each raised alert or detected malicious flow, the tool provides LLM-based explanations and recommends appropriate mitigation actions, ranging from simple measures, such as blocking suspicious IPs, to more advanced responses through integration with a SOAR platform via the NATS messaging broker.

[![Figure 9. Rule-based Detection configurations and results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.18.03.Dzikkb6O_1P2y4m.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.18.03.Dzikkb6O_1P2y4m.webp)

**Figure 9. Rule-based Detection configurations and results.**

[![Figure 10. Assistant’s explanation of detected alerts.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_13.32.43.CQG1g-z1_aSaFV.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_13.32.43.CQG1g-z1_aSaFV.webp)

**Figure 10. Assistant’s explanation of detected alerts.**

#### Prebuilt Models Assessment

In this exercise, participants explore how prebuilt machine learning models are evaluated using network traffic data. The goal is to assess model performance, understand their configurations, and evaluate accountability metrics for different attack scenarios. A set of prebuilt models trained on the open-source [CSE-CIC IDS2018](https://www.unb.ca/cic/datasets/ids-2018.html) dataset is provided, covering attack types such as botnets, DDoS, and internal network infiltration. Participants can view each model’s build configuration, examine its dataset visualizations through various plots, perform model comparisons, and assess model accountability metrics to better understand strengths and limitations.

[![Figure 11. List of all prebuilt models.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.37.03.AbmRRdEr_1qcXIH.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.37.03.AbmRRdEr_1qcXIH.webp)

**Figure 11. List of all prebuilt models.**

[![Figure 12. Visualizations of selected Dataset results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.37.24.BtH2_r_P_Z1GCyjz.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.37.24.BtH2_r_P_Z1GCyjz.webp)

**Figure 12. Visualizations of selected Dataset results.**

[![Figure 13. Models Comparision configurations and selected results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.38.20.CAU-emKo_Z1lM1vk.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.38.20.CAU-emKo_Z1lM1vk.webp)

**Figure 13. Models Comparision configurations and selected results.**

[![Figure 14. Accountability Metrics configurations and selected results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.43.42.DU_yGLWD_Z1Ox1fv.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_11.43.42.DU_yGLWD_Z1Ox1fv.webp)

**Figure 14. Accountability Metrics configurations and selected results.**

### ML-based Detection

In this exercise, participants explore how the tool predicts anomalies in network traffic using the ML-based approach using prebuilt models. Participants can analyze network flows to identify suspicious behaviors, compare the outputs of rule-based and AI-driven detections, and understand how each approach contributes to uncovering potential threats. For each raised alert or detected malicious flow, the tool provides LLM-based explanations and recommends appropriate mitigation actions, ranging from simple measures, such as blocking suspicious IPs, to more advanced responses through integration with a SOAR platform via the NATS messaging broker.

[![Figure 15. Anomaly Prediction configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.01.12.D5uIA7TB_Z27HHbB.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.01.12.D5uIA7TB_Z27HHbB.webp)

**Figure 15. Anomaly Prediction configurations.**

[![Figure 16. Visualizations of Anomaly Prediction results.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.01.30.DbPwq-_w_a2K6P.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.01.30.DbPwq-_w_a2K6P.webp)

**Figure 16. Visualizations of Anomaly Prediction results.**

### **Hands-on exercise 4**: XAI Analysis

In this exercise, participants explore how XAI methods provide insights into model predictions. The goal is to help users understand why specific network flows or alerts are flagged as suspicious by AI models and which features contribute most to these predictions. Participants apply popular XAI techniques, such as SHAP and LIME, to analyze the contribution of individual features to model decisions. By interpreting these explanations, enhanced with LLM-based summaries, users can identify the most influential features, validate the model’s behavior, and make informed decisions on mitigation actions.

[![Figure 17. XAI LIME configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.04.56.Ci3dGE2O_ZjmeVB.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.04.56.Ci3dGE2O_ZjmeVB.webp)

**Figure 17. XAI LIME configurations.**

  

[![Figure 18. XAI LIME explanations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.05.41.BFwzRPgs_Z1H4oVI.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_12.05.41.BFwzRPgs_Z1H4oVI.webp)

**Figure 18. XAI LIME explanations.**

[![Figure 19. XAI SHAP configurations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_14.33.54.CUJqdlx5_2m04Ih.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_14.33.54.CUJqdlx5_2m04Ih.webp)

**Figure 19. XAI SHAP configurations.**

  

[![Figure 20. XAI SHAP explanations.](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_14.34.24.Bw9Z3xzT_Z1Bfi1y.webp)](https://strongcourage.github.io/_astro/Screenshot_2025-10-27_at_14.34.24.Bw9Z3xzT_Z1Bfi1y.webp)

**Figure 20. XAI SHAP explanations.**

### Final Hands-On Assessment (Capstone)

This capstone assessment evaluates your ability to perform an end-to-end network threat analysis using the ACAS platform. You will apply all the skills learned throughout the course: deep packet inspection, feature extraction, anomaly detection, and explainable AI analysis.

**Scenario**

You are a SOC analyst at a mid-sized company. Your network monitoring system has captured traffic during a suspected security incident. Management needs a clear report explaining:

1\. What threats (if any) are present in the traffic

2\. How you detected and identified them

3\. Why the traffic is considered malicious (with evidence)

4\. What actions should be taken to respond

✍️

**Your task is to analyze the provided PCAP file and produce a comprehensive analysis.**

**Step 0**: Capture a small PCAP file containing attacks, such as brute-force attempts or DDoS traffic.

**Step 1**: Initial analysis and DPI.

**Step 2**: Feature extraction analysis.

**Step 3**: Detection analysis using both rule-based and ML-based approaches.

**Step 4**: Explainability analysis using both LIME and SHAP methods.

**Step 5**: Final report on all findings and observations.