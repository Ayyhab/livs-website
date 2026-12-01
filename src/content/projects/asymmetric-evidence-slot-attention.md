---
title: 'Asymmetric Evidence Slot Attention (ASEA)'
area: core-methods
summary: 'A drop-in replacement for Slot Attention that consistently improves object segmentation and downstream object detection and classification.'
order: 30
team:
  - ahmad-abdel-qader
status: Under review
---

Full title: Asymmetric Evidence Slot Attention (ASEA): Tversky Routing with Abstention for Object-Centric Binding.

Standard Slot Attention compares image patches to object slots using a single symmetric dot-product score and forces every patch, including background clutter and ambiguous edges, into some slot. Asymmetric Evidence Slot Attention instead represents patches and slots over a learned vocabulary of visual feature atoms, penalizes contradictory evidence more heavily than missing partial views via a Tversky score, and gives unexplainable patches an explicit option to abstain. Acting as a drop-in replacement across image and video object-centric models (DINOSAUR, SLATE, SlotDiffusion, and VideoSAUR), ASEA consistently improves object segmentation and downstream object detection and classification.
