---
sample: true
title: The fundamental group of the circle
date: 2026-04-16
topic: Algebraic Topology
art: torus
summary: Lift a loop to the real line and read its winding number from the endpoint.
---
## Unwrapping the circle

View the unit circle as the set of complex numbers of modulus one. Consider the map

$$p:\mathbb R\longrightarrow S^1,\quad t\longmapsto e^{2\pi i t}.$$

The map has period one. A sufficiently short open arc lifts to a disjoint union of open intervals. The restriction to each interval is a homeomorphism onto that arc. This is the local picture of a covering map.

## Path lifting

Given a loop $\gamma$ based at $1$, the path lifting theorem provides a unique path $\widetilde{\gamma}$ starting at $0$ with $p\circ\widetilde{\gamma}=\gamma$.

Since $\gamma(1)=1$, the endpoint of the lift must be an integer. We call this integer the *winding number* of the loop.

> **Example.** The loop $\gamma_n(t)=e^{2\pi int}$ lifts to $t\mapsto nt$. Hence its winding number is $n$. For two turns, the lift starts at zero and ends at two.

## A complete invariant

In a based homotopy of loops the lifted endpoint varies continuously in the discrete set $\mathbb Z$, so it stays constant. Conversely, if the endpoints agree, we can interpolate between the two lifts on the line.

$$H(s,t)=(1-s)\widetilde\gamma_0(t)+s\widetilde\gamma_1(t).$$

Projecting gives a homotopy of the original loops relative to their endpoints. When we concatenate two loops, we translate the second lift by the winding number of the first. The endpoints therefore add, giving

$$\pi_1(S^1,1)\cong\mathbb Z.$$

## From circles to the torus

Paths and homotopies in a product can be described one coordinate at a time. Consequently $\pi_1(S^1\times S^1)\cong\mathbb Z^2$. The two integers count the turns in the two circle directions.

## References

- A. Hatcher, *Algebraic Topology*, §1.1 and §1.3.
