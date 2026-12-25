---
sample: true
title: From presheaves to sheaves
date: 2026-05-18
topic: Algebraic Geometry
art: surface
summary: Use continuous functions to see when local sections fit together.
---
## A gluing problem

Cover the real line by $U=(-\infty,1)$ and $V=(-1,\infty)$. Suppose someone hands us a continuous function $f_U$ on $U$ and another continuous function $f_V$ on $V$. Can we find a continuous function $f:\mathbb R\to\mathbb R$ that agrees with both?

On the interval $(-1,1)$ we have two prescriptions for the same value. They must agree, so a necessary condition is

$$
f_U|_{U\cap V}=f_V|_{U\cap V}.
$$

This condition is also sufficient. At each point, pick one of the open sets containing it and use the function defined there. The equality on the overlap makes the choice irrelevant. Every point has a neighborhood where the resulting function agrees with a continuous function, so it is continuous everywhere.

Two features of this example will guide us. We can **restrict** a function to a smaller open set, and we can **glue** compatible functions to obtain a unique function on the union. The first feature gives us a presheaf. The second is the sheaf condition.

## Presheaves and restrictions

### Why the arrows reverse

Let $X$ be a topological space. Write $\mathrm{Open}(X)$ for the category whose objects are open subsets of $X$ and whose morphisms are inclusions. A presheaf of sets is a contravariant functor

$$
\mathcal F:\mathrm{Open}(X)^{\mathrm{op}}\longrightarrow\mathbf{Set}.
$$

> **Definition.** An element of $\mathcal F(U)$ is a *section over* $U$. An inclusion $V\subseteq U$ induces a restriction map $\rho^U_V:\mathcal F(U)\to\mathcal F(V)$. We write $s|_V$ for the restriction of a section $s$.

An inclusion goes from the smaller set to the larger one. Restriction goes the other way. Given three nested open sets $W\subseteq V\subseteq U$, we can restrict a section to $W$ in one step or two. Functoriality says that both routes agree.

$$
\rho^U_U=\mathrm{id},\qquad
\rho^V_W\circ \rho^U_V=\rho^U_W.
$$

### Two examples

Fix a space $X$. For every open set $U$ consider the following sets.

- $\mathcal C(U)$ consists of all continuous functions from $U$ to $\mathbb R$.
- $\mathcal B(U)$ consists of the bounded continuous functions from $U$ to $\mathbb R$.

In both cases the maps are ordinary restriction of functions. A bounded function stays bounded on every subset of its domain, so $\mathcal B$ is indeed a presheaf. What happens when we go in the opposite direction? If a function is bounded on every member of a cover, must it be bounded on the union?

## The sheaf condition

Take an open cover $U=\bigcup_{i\in I}U_i$. A family of sections $s_i\in\mathcal F(U_i)$ is *compatible* if, for each pair of indices,

$$
s_i|_{U_i\cap U_j}=s_j|_{U_i\cap U_j}.
$$

> **Definition.** A presheaf $\mathcal F$ is a *sheaf* if every compatible family on every open cover of every open set $U$ is the family of restrictions of a unique section $s\in\mathcal F(U)$.

### Uniqueness

Suppose two sections restrict to the same section over each member of a cover. Uniqueness says that the original sections must be equal. A presheaf satisfying this part of the condition is called *separated*. For our two examples, equality can be checked point by point.

### A failure of existence

Let $X=\mathbb R$ and use the cover $U_n=(-n,n)$ for positive integers $n$. Take $s_n(x)=x$. Each $s_n$ is bounded on its domain and the family is compatible.

If the family had a gluing in $\mathcal B$, its value at any real number $x$ would have to be $x$. To see this, just choose $n>|x|$ and use the restriction to $U_n$. The only possible gluing is the identity function on the real line, which is unbounded. Thus $\mathcal B$ fails the existence axiom.

A finite cover would have concealed the problem. Finitely many bounds have a maximum. The sequence of bounds in our example grows without limit.

## An equalizer formulation

To record all local sections and all overlap data, form two products

$$
P=\prod_i\mathcal F(U_i),\qquad
Q=\prod_{i,j}\mathcal F(U_i\cap U_j).
$$

There are two natural maps from $P$ to $Q$. One restricts the section on $U_i$ and the other restricts the section on $U_j$.

$$
\begin{aligned}
d_0((s_i))_{ij}&=s_i|_{U_i\cap U_j},\\
d_1((s_i))_{ij}&=s_j|_{U_i\cap U_j}.
\end{aligned}
$$

The compatible families are precisely the elements of the equalizer of these two maps. The sheaf condition says that the natural restriction map

$$
\mathcal F(U)\longrightarrow\operatorname{Eq}(d_0,d_1)
$$

is a bijection. Injectivity gives uniqueness and surjectivity gives existence. This formulation translates directly to sheaves of groups or rings by taking products and equalizers in the appropriate category.

## Exercises

1. Let $X$ be discrete. Cover an open set by singletons to show that every sheaf of sets satisfies $\mathcal F(U)\cong\prod_{x\in U}\mathcal F(\{x\})$.
2. Replace boundedness by local boundedness in the second example. Which step of the counterexample breaks down?
3. Allow the empty cover of the empty set. Show that a sheaf of sets has exactly one section over the empty set.

## References

- R. Hartshorne, *Algebraic Geometry*, Chapter II, §1.
- G. E. Bredon, *Sheaf Theory*, Chapter I.
