---
sample: true
title: The Yoneda lemma
date: 2026-03-04
topic: Category Theory
art: diagram
summary: Why does evaluation at a single identity morphism determine an entire natural transformation?
---
## The question

Let $\mathcal C$ be a small category and let $F:\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ be a presheaf. For a fixed object $A$, put $h_A(X)=\operatorname{Hom}(X,A)$.

To extract an element of a single set from a natural transformation $\eta:h_A\Rightarrow F$, try evaluating at the identity.

$$x=\eta_A(\mathrm{id}_A)\in F(A).$$

## Recovering each component

Any arrow $f:X\to A$ is the composite of the identity on $A$ with $f$. Naturality for this arrow gives

$$\eta_X(f)=F(f)(x).$$

The element $x$ therefore determines every component. Conversely, given any $x\in F(A)$, define the components by the formula above. Functoriality ensures naturality.

## Conclusion

The two constructions are inverse, giving a bijection $\operatorname{Nat}(h_A,F)\cong F(A)$. Taking $F=h_B$ shows that the Yoneda embedding is fully faithful.
