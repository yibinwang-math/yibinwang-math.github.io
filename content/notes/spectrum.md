---
sample: true
title: Basic open sets in a prime spectrum
date: 2026-03-28
topic: Algebraic Geometry
art: surface
summary: The defining property of a prime ideal explains why basic open sets are closed under finite intersections.
---
## From a ring to a space

Let $A$ be a commutative ring with identity. Write $X=\operatorname{Spec} A$ for its set of prime ideals. For an ideal $I$, let $V(I)$ consist of all prime ideals containing $I$. The sets of this form are the closed sets of the Zariski topology.

## Basic open sets

For $f\in A$, put $D(f)=X\setminus V((f))$. A prime ideal $\mathfrak p$ belongs to $D(f)$ precisely when $f\notin\mathfrak p$. The defining property of prime ideals gives

$$D(f)\cap D(g)=D(fg).$$

Every open set $X\setminus V(I)$ is the union $\bigcup_{f\in I}D(f)$. The sets $D(f)$ therefore form a basis.

## Example

In the spectrum of the integers, $D(6)$ omits exactly the points $(2)$ and $(3)$. It contains the zero ideal. In general, localization $A\to A_f$ makes $f$ invertible, and the image of the induced map on spectra is exactly $D(f)$.
