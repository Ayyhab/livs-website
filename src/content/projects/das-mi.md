---
title: 'DAS-MI: Class-Conditional CS-QMI for Domain Generalization'
area: core-methods
summary: 'A source-only kernel mutual-information regularizer that aligns representations within each semantic class.'
order: 40
team:
  - ahmad-abdel-qader
status: Completed
statusNote: 'ECCV 2026 Workshops'
---

Full title: Class-Conditional Cauchy-Schwarz Quadratic Mutual Information for Domain Generalization (DAS-MI).

Vision models trained on one set of visual styles often fail when deployed on unseen domains, yet aligning features across domains without accounting for class labels can hurt class separability. This project introduces DAS-MI, a source-only kernel mutual-information regularizer that aligns representations within each semantic class and analyzes how finite-batch coupling behaves in practice. Under a controlled evaluation across five DomainBed benchmarks, DAS-MI isolates the exact contribution of class conditioning and improves average generalization accuracy over both standard training and marginal alignment with zero inference-time overhead.
