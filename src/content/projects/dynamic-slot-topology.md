---
title: 'Dynamic Slot Topology (DST)'
area: core-methods
summary: "Lets the model add, split, merge, and remove object hypotheses during inference so the number of active slots adapts directly to each scene's complexity."
order: 20
team:
  - ahmad-abdel-qader
status: Under review
---

Full title: Dynamic Slot Topology (DST): In-Loop Structural Editing for Variable-Cardinality Object-Centric Learning.

Most object-centric vision models fix the number of object "slots" before seeing an image, which forces multiple objects to merge in crowded scenes or splits a single object across redundant slots in simple ones. Dynamic Slot Topology lets the model add, split, merge, and remove object hypotheses during inference so the number of active slots adapts directly to each scene's complexity. Across image and video benchmarks with Transformer, MLP, and diffusion decoders, DST improves object discovery on challenging real-world scenes while using only the slot capacity each scene actually needs.
