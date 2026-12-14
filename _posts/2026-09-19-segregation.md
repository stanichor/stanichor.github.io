---
layout: post
schema_type: [Article, ScholarlyArticle]
seo_description: "A replication of Massey and Denton’s analysis finds three dimensions of residential segregation in a national sample of US metro areas, down from five."
blurb: "The US federal government is *wrong* about how many dimensions of segregation there are. All because they never bothered to replicate a paper from decades ago. But I did."
title: "Factor Analysis of Segregation Measures: A Replication"
date: 2026-09-19
permalink: /segregation/
category: uncategorized
related:
  - /neighborhood-sorting/
  - /factor-analyses/
  - /ses/
---

While reading [*A Wealth and Status-Based Model of Residential Segregation*](https://www.tandfonline.com/doi/abs/10.1080/00222500601188486), I noticed its discussion of Massey and Denton (1988), who reviewed 20 segregation indices and applied them to 1980 census data from 60 metropolitan statistical areas (MSAs). Using factor analysis, Massey and Denton classified these indices into five underlying dimensions: evenness, exposure, clustering, centralization, and concentration.

However, they appear to have chosen five factors *a priori*, based on their review of the literature, rather than using the data to determine how many factors to retain. So, I decided to replicate their analysis using parallel analysis to determine the number of factors empirically.

I also broadened the analysis in two ways. Instead of restricting the sample to 60 MSAs, I used every contemporary metropolitan area with at least 1,000 members of the focal racial group and at least 1,000 non-Hispanic White-alone residents[^threshold]. And instead of examining only 1980, I repeated the analysis for 1990, 2000, 2010, and 2020 to see how stable the findings are over four decades. The national-sample result is very consistent: parallel analysis retains three factors in every census year. The fixed panel corresponding to the original 60 metropolitan identities produces a more conservative result, as discussed below.

Massey and Denton’s five dimensions describe the different ways in which residential segregation might occur:

- Evenness: How evenly distributed is a group across residential areas?
- Exposure: How much potential contact do members of one group have with members of another group?
- Concentration: How much physical space does a group occupy?
- Centralization: How concentrated is a group in the city center?
- Clustering: To what degree does a group disproportionately live in contiguous areas?

## How many factors are there?

The national sample consistently yields three factors, not five.

<figure>
    <img src="/assets/images/segregation/parallel_analysis_overview__national__r2km__extended22.png" width="1000" alt="Five-panel parallel-analysis chart for the national metropolitan sample in 1980, 1990, 2000, 2010, and 2020 using a 2-kilometer spatial radius. In every year, the first three observed eigenvalues exceed the 95th-percentile null eigenvalues, so three components are retained.">
</figure>

I've shown the findings for when the local-environment radius for the spatial measures is set at 2km, but the same result happens when we use 0.5, 1, or 4 km (see the Appendix).

### Does the result depend on the sample?

As a robustness check, I repeated the analysis using a fixed panel corresponding to Massey and Denton's original 60 metropolitan identities, following the same metro names while using each census year's contemporary boundaries. The number of retained factors is the same at every spatial radius within a given sample and year:

| Sample | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| National sample | 3 | 3 | 3 | 3 | 3 |
| Original-metro panel | 2 | 2 | 2 | 2 | 3 |

The fixed panel has a much smaller weighted effective sample size (between 69 and 92 observations, compared with 230 to 472 in the national sample) so parallel analysis is more conservative. Still, we can see that the data does not support five factors.

## What do the factors measure?

The three factors are Evenness, Isolation, and Concentration. Expand each factor below for its interpretation and loadings.

<style>
  .factor-result {
    margin: 0 !important;
    border-top: 1px solid #d0d7de;
  }

  .factor-result.factor-result-last {
    border-bottom: 1px solid #d0d7de;
  }

  .factor-result summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.8rem 0.25rem;
    cursor: pointer;
    list-style: none;
  }

  .factor-result summary::-webkit-details-marker {
    display: none;
  }

  .factor-result summary h3,
  .factor-result summary h5 {
    margin: 0 !important;
    font-size: 1.25em;
  }

  .factor-result summary::after {
    content: "+";
    margin-left: 1rem;
    color: #57606a;
    font-size: 1.35rem;
    font-weight: 400;
    line-height: 1;
  }

  .factor-result[open] summary::after {
    content: "-";
  }

  .factor-result > :not(summary) {
    margin-right: 1rem;
    margin-left: 1rem;
  }

  .factor-result > :last-child {
    margin-bottom: 1.5rem;
  }
</style>

<!-- factor-loading-tables:2km:start -->

<details class="factor-result" markdown="1">
<summary><h3 id="evenness">Evenness</h3></summary>

This is pretty similar to the original Evenness dimension that Massey and Denton found; it measures how evenly distributed the minority and majority groups are.

**Factor loadings**

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Atkinson, $b = 0.5$ | 1.00 | 0.99 | 0.99 | 1.00 | 0.99 |
| Atkinson, $b = 0.9$ | 1.00 | 0.98 | 0.99 | 1.00 | 0.99 |
| Information theory ($H$) | 0.99 | 0.99 | 0.97 | 1.00 | 0.99 |
| Spatial information theory ($H_s$) | 0.98 | 0.99 | 0.96 | 1.00 | 1.00 |
| Spatial dissimilarity ($D_s$) | 0.96 | 0.97 | 0.99 | 0.99 | 0.99 |
| Gini ($G$) | 0.98 | 0.97 | 0.98 | 0.98 | 0.98 |
| Dissimilarity ($D$) | 0.96 | 0.97 | 0.99 | 0.98 | 0.99 |
| Atkinson, $b = 0.1$ | 0.88 | 0.93 | 0.96 | 0.96 | 0.96 |
| Correlation ratio ($\eta^2$) | 0.94 | 0.95 | 0.90 | 0.94 | 0.94 |
| Spatial proximity ($\mathrm{SP}$) | 0.82 | 0.92 | 0.90 | 0.93 | 0.91 |
| Divergence index ($\mathrm{DIV}$) | 0.81 | 0.81 | 0.77 | 0.85 | 0.86 |
| Relative clustering ($\mathrm{RCL}$) | 0.60 | 0.69 | 0.72 | 0.59 | 0.55 |
| Relative centralization ($\mathrm{RCE}$) | 0.22 | 0.46 | 0.64 | 0.45 | 0.46 |

</details>

<details class="factor-result" markdown="1">
<summary><h3 id="isolation-factor">Isolation</h3></summary>

Broadly speaking, these indices measure how much contact a random member of the focal group is expected to have with other members of the same group.

**Factor loadings**

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Distance-decay isolation ($\mathrm{DP}_{xx}$) | 0.98 | 0.97 | 0.98 | 0.95 | 0.96 |
| Spatial isolation (${}_xP_x^{(s)}$) | 0.89 | 0.90 | 0.94 | 0.92 | 0.93 |
| Isolation (${}_xP_x$) | 0.85 | 0.87 | 0.93 | 0.91 | 0.93 |
| Absolute concentration ($\mathrm{ACO}$) | -0.83 | -0.87 | -0.31 | -0.90 | -0.92 |

</details>

<details class="factor-result factor-result-last" markdown="1">
<summary><h3 id="concentration-factor">Concentration</h3></summary>

This combines indices that measure how concentrated a group is in the city center with indices that measure how concentrated a group is in general.

**Factor loadings**

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Absolute centralization ($\mathrm{ACE}$) | 0.84 | 0.87 | 0.62 | 0.90 | 0.90 |
| Delta ($\mathrm{DEL}$) | 0.84 | 0.82 | 0.68 | 0.83 | 0.86 |
| Proportion central city ($\mathrm{PCC}$) | 0.82 | 0.83 | 0.61 | 0.77 | 0.77 |
| Relative concentration ($\mathrm{RCO}$) | 0.82 | 0.74 | 0.92 | 0.50 | 0.55 |
| Relative centralization ($\mathrm{RCE}$) | 0.69 | 0.46 | 0.28 | 0.40 | 0.39 |

</details>

<!-- factor-loading-tables:2km:end -->

## Why are there fewer than five factors?

So, are there really only three dimensions of segregation? The national sample says three, while the fixed panel generally says two. But neither supports five. I'd argue that there are three *relevant* dimensions, even if the smaller fixed panel does not always distinguish all three empirically.

A problem that immediately jumped out at me when reading about the five dimensions was that the Centralization dimension makes an assumption not about *how* a group is distributed, but about *where* the group is distributed. This assumption makes me uneasy. I don't like my mathematical measures to bake in such messy, *empirical* assumptions. Now, it does make sense that, *given* the fact that minority groups tend to be located near the center of urban areas, we'd expect centralization to be correlated with concentration. But I'd prefer to use concentration measures and then, once we determine that certain groups tend to end up concentrated, ask where those groups are concentrated. If that turns out to be the city center, then great.

What about the two dimensions that don't show up in my factor analysis, Exposure and Clustering? Well, conceptually, clustering seems related to evenness: if a group is all clustered together, then it isn't evenly distributed. As for exposure, that seems related to isolation. If a group is isolated, that is, its members are particularly likely to live near one another, then they're not very exposed to members of other groups.

So, it doesn't actually seem like we needed five dimensions in the first place.

## Which measures should we use?

Which measures should be used for each factor? For the Evenness factor, there are seven indices with consistently near-perfect loadings, so really, we could choose any of them and we'd be fine. But the dissimilarity index ($D$) seems to be the most popular, so we'll go with that.

For the Isolation factor, the three highest-loading indices are, well, isolation indices. Of these three, distance-decay isolation and spatial isolation seem the most conceptually appropriate: we should expect neighboring tracts to matter when determining isolation. Of these, distance-decay isolation consistently loads higher, so let's go with that.

For the Concentration factor, I'd prefer to avoid any measures that explicitly refer to or rely on the idea of a city center, which leaves delta ($\text{DEL}$) as our best option.

So, if you want to measure segregation, I would distinguish three dimensions: evenness, isolation, and concentration. If you're interested in evenness, use the dissimilarity index. If you're interested in isolation, use distance-decay isolation. If you're interested in concentration, use the delta index.

## Appendix

### Measures of Segregation

The analysis uses 22 nonredundant indices: 18 from the original Massey-Denton battery and four later extensions. Expand any measure below for its interpretation and formula.

Population and area notation:

- $x_i$ and $y_i$ are the focal-group and non-Hispanic-White populations of tract $i$.
- $t_i=x_i+y_i$ is the tract's two-group population.
- $X$, $Y$, and $T$ are the corresponding metropolitan totals.
- $p_i=x_i/t_i$ is the focal-group share of tract $i$, and $P=X/T$ is the focal-group share of the metropolitan population.
- $a_i$ is tract land area (in square miles).

For the original proximity measures:

- $d_{ij}$ is the distance in miles between the representative points of tracts $i$ and $j$.
- $z_{ij}=e^{-d_{ij}}$ is the distance-decay weight.
- Within a tract, self-distance is approximated as $d_{ii}=\sqrt{0.6\,a_i}$. This is to avoid treating every resident of a tract as if they're in the exact same place.

For the added local-environment measures:

- $r_{ij}$ is the distance in kilometers between tracts $i$ and $j$.
- $h$ is the local-environment radius.

Nearby tracts are weighted using the biweight kernel:

$$
w_{ij}(h)=
\begin{cases}
[1-(r_{ij}/h)^2]^2, & r_{ij}<h,\\
0, & r_{ij}\ge h.
\end{cases}
$$

The resulting focal-group share of tract $i$'s local environment is:

$$
q_i=\frac{\sum_j w_{ij}(h)x_j}{\sum_j w_{ij}(h)t_j}.
$$

**Indices of Segregation**

<!-- measure-sections:start -->

<details>

  <summary id="dissimilarity">Dissimilarity ($D$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

Suppose we wanted each tract to have the same two-group composition as the metropolitan area as a whole. What proportion of either group would have to move to a different tract? This is what the index of dissimilarity measures. If the two groups have identical distributions across tracts, $D=0$; if the two groups live in entirely different tracts, $D=1$.

$$D=\frac{1}{2}\sum_i\left|\frac{x_i}{X}-\frac{y_i}{Y}\right|$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="gini">Gini ($G$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

Rather than comparing the composition of each tract to that of the metropolitan area (as we effectively do when calculating dissimilarity), we can compare the composition of each tract to that of every other tract. The Gini index does this, weighting each pair of tracts by the product of their populations. As with dissimilarity, a value of 0 corresponds to identical distributions and a value of 1 to complete segregation.

$$G=\frac{\sum_i\sum_j t_i t_j|p_i-p_j|}{2T^2P(1-P)}$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="information-theory">Information Theory ($H$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

How much less uncertain are we about someone's racial/ethnic group if we know which tract they live in? The information-theory index measures the proportion of the metropolitan area's entropy that can be accounted for by knowing someone's tract. If every tract has the same composition, we learn nothing ($H=0$); if every tract is homogeneous, we learn everything ($H=1$).

Let $E(q)=-q\log q-(1-q)\log(1-q)$ be the entropy of a Bernoulli distribution with parameter $q$. Then

$$H=1-\frac{\sum_i t_iE(p_i)}{TE(P)}$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="atkinson-01">Atkinson, $b = 0.1$</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

The Atkinson index is actually a family of indices, parameterized by $b$. Different values of $b$ give different weights to deviations from the metropolitan area's composition. I'm including three values of $b$ to see whether the choice of parameter makes much of a difference. This is the first ($b=0.1$). In each case, higher values correspond to greater unevenness.

$$A_b=1-\frac{P}{1-P}\left[\frac{\sum_i t_i p_i^b(1-p_i)^{1-b}}{PT}\right]^{1/(1-b)},\qquad b=0.1$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="atkinson-05">Atkinson, $b = 0.5$</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

This is the Atkinson index with $b=0.5$. Of the three variants, this is the one that treats the two groups symmetrically.

$$A_b=1-\frac{P}{1-P}\left[\frac{\sum_i t_i p_i^b(1-p_i)^{1-b}}{PT}\right]^{1/(1-b)},\qquad b=0.5$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="atkinson-09">Atkinson, $b = 0.9$</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Evenness

And, finally, the Atkinson index with $b=0.9$. This weights deviations in tract composition differently from the $b=0.1$ variant. Again, I'm interested in whether these differences matter empirically.

$$A_b=1-\frac{P}{1-P}\left[\frac{\sum_i t_i p_i^b(1-p_i)^{1-b}}{PT}\right]^{1/(1-b)},\qquad b=0.9$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="divergence">Divergence Index ($\mathrm{DIV}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Not included in their review

For each tract, we can calculate the Kullback-Leibler divergence between its racial/ethnic composition and that of the metropolitan area as a whole. The divergence index is simply the population-weighted average of these divergences. A value of 0 indicates that every tract has the metropolitan area's composition. Unlike most of the evenness indices, the divergence index isn't normalized to have a maximum of 1.

$$\mathrm{DIV}=\sum_i\frac{t_i}{T}\left[p_i\log\frac{p_i}{P}+(1-p_i)\log\frac{1-p_i}{1-P}\right]$$

Formula source: [Roberto (2015), *The Divergence Index*](https://arxiv.org/abs/1508.01167).

</div>

</details>

<details>

  <summary id="spatial-information-theory">Spatial Information Theory ($H_s$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Not included in their review

One limitation of $H$ is that we treat tract boundaries as if they were particularly meaningful. Two people living across the street from one another might live in different tracts. Here I use the composition of a tract's spatial surroundings in lieu of the composition of the tract itself (using a biweight kernel to determine how much weight to give nearby tracts).

Let $q_i$ be the focal-group proportion in the local environment of tract $i$. Then

$$H_s=1-\frac{\sum_i t_iE(q_i)}{TE(P)}$$

Formula framework: [Reardon and O'Sullivan (2004), *Measures of Spatial Segregation*](https://doi.org/10.1111/j.0081-1750.2004.00150.x).

</div>

</details>

<details>

  <summary id="spatial-dissimilarity">Spatial Dissimilarity ($D_s$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Not included in their review

We can do much the same thing with dissimilarity. Instead of asking how much the composition of a tract differs from that of the metropolitan area, we ask how much the composition of its local environment differs from that of the metropolitan area.

$$D_s=\frac{\sum_i t_i|q_i-P|}{2TP(1-P)}$$

Formula framework: [Reardon and O'Sullivan (2004), *Measures of Spatial Segregation*](https://doi.org/10.1111/j.0081-1750.2004.00150.x). The displayed equation is the tract-centroid, biweight-kernel implementation used in this analysis.

</div>

</details>

<details>

  <summary id="isolation">Isolation (${}_xP_x$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Exposure

If we randomly select a member of the focal group, what proportion of the people living in their tract belong to that group? The isolation index is the expected value of this quantity. Note that this conflates two things: how segregated the group is and how common the group is in the first place. Even in a perfectly integrated metropolitan area, a group that constitutes 60% of the population would have an isolation index of 0.6.

$$xP_x=\sum_i\frac{x_i}{X}p_i$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="correlation-ratio">Correlation Ratio ($\eta^2$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Exposure

We can account for the aforementioned issue with isolation by subtracting the focal group's proportion of the metropolitan population and dividing by the maximum possible difference. The resulting index has a nice interpretation: it's the proportion of the variance in group membership accounted for by tract membership. A value of 0 corresponds to perfect integration and a value of 1 to complete separation.

$$\eta^2=\frac{xP_x-P}{1-P}$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="distance-decay-isolation">Distance-Decay Isolation ($\mathrm{DP}_{xx}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Clustering

The isolation index implicitly treats everyone in a person's tract as equally proximate to that person and everyone outside their tract as infinitely far away. Distance-decay isolation instead weights tracts as a function of how far away they are (the weights decay exponentially with distance). The distance of a tract from itself is approximated using its area. Higher values indicate that members of the focal group tend to have more members of that group in their spatial surroundings.

$$\mathrm{DP}_{xx}=\sum_i\frac{x_i}{X}\left(\frac{\sum_j z_{ij}x_j}{\sum_j z_{ij}t_j}\right)$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="spatial-isolation">Spatial Isolation (${}_xP_x^{(s)}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Not included in their review

As with distance-decay isolation, we're interested in the proportion of a focal-group member's spatial surroundings that's composed of other members of that group. The difference is in how we define those surroundings: I use a biweight kernel, so tracts beyond a certain distance receive no weight at all.

$$xP_x^{(s)}=\sum_i\frac{x_i}{X}q_i$$

Formula framework: [Reardon and O'Sullivan (2004), *Measures of Spatial Segregation*](https://doi.org/10.1111/j.0081-1750.2004.00150.x). The displayed equation is the tract-centroid, biweight-kernel implementation used in this analysis.

</div>

</details>

<details>

  <summary id="delta">Delta ($\mathrm{DEL}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Concentration

Delta is rather like the dissimilarity index, except that we're comparing the distribution of a group across tracts to the distribution of land area across tracts. What proportion of the focal group would have to move to another tract for the group to be distributed uniformly (in terms of people per unit of land area) across tracts?

Let $a_i$ be the land area of tract $i$ and $A=\sum_i a_i$ be the total land area. Then

$$\mathrm{DEL}=\frac{1}{2}\sum_i\left|\frac{x_i}{X}-\frac{a_i}{A}\right|$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="absolute-concentration">Absolute Concentration ($\mathrm{ACO}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Concentration

We first calculate the mean tract area experienced by a member of the focal group, $\bar a_x=\sum_i x_i a_i/X$. We can also calculate two counterfactual means: $\bar a_{\min}$, obtained by filling tracts from smallest to largest until we've accommodated $X$ people, and $\bar a_{\max}$, obtained by doing the reverse (in each case using the observed two-group population of a tract as its capacity). We then measure where the observed mean falls relative to these two extremes:

$$\mathrm{ACO}=1-\frac{\bar a_x-\bar a_{\min}}{\bar a_{\max}-\bar a_{\min}}.$$

The smaller the tracts in which members of the focal group tend to live, the higher $\mathrm{ACO}$ is. Somewhat inconveniently, the published normalization can yield values outside its nominal range in metropolitan areas where the focal group constitutes the overwhelming majority of the two groups. I leave these values as is rather than clipping them.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="relative-concentration">Relative Concentration ($\mathrm{RCO}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Concentration

Rather than looking at the tract areas experienced by the focal group in isolation, we can compare them to those experienced by the reference group. Let $\bar a_x=\sum_i x_i a_i/X$ and $\bar a_y=\sum_i y_i a_i/Y$ be the respective population-weighted mean tract areas. Using the same $\bar a_{\min}$ and $\bar a_{\max}$ as before,

$$\mathrm{RCO}=\frac{\bar a_x/\bar a_y-1}{\bar a_{\min}/\bar a_{\max}-1}.$$

Positive values indicate that the focal group tends to live in smaller tracts than the reference group, negative values indicate the reverse, and 0 indicates equal mean tract areas.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="proportion-central-city">Proportion Central City ($\mathrm{PCC}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Centralization

This is perhaps the simplest of the centralization indices: what proportion of the focal group lives in the central city (rather than elsewhere in the metropolitan area)? I use the official central/principal city designations for the year in question. If a metropolitan area has multiple such cities, I include all of them.

$$\mathrm{PCC}=\frac{\sum_{i\in\text{central city}}x_i}{X}$$

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="absolute-centralization">Absolute Centralization ($\mathrm{ACE}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Centralization

Order the tracts by their distance from the metropolitan center. Let $C_i^x=\sum_{j\le i}x_j/X$ be the cumulative proportion of the focal population and $C_i^a=\sum_{j\le i}a_j/\sum_j a_j$ the cumulative proportion of land area. We're essentially interested in how quickly the former accumulates relative to the latter:

$$\mathrm{ACE}=\sum_{i=1}^{n-1}\left(C_i^xC_{i+1}^a-C_{i+1}^xC_i^a\right).$$

Positive values indicate that the group is disproportionately concentrated towards the center of the metropolitan area, relative to land area; negative values indicate that it's disproportionately concentrated towards the periphery. A value of 0 indicates no net centralization.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="relative-centralization">Relative Centralization ($\mathrm{RCE}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Centralization

As with absolute centralization, order the tracts by their distance from the metropolitan center. Instead of comparing the cumulative population of the focal group to cumulative land area, though, we compare it to the cumulative population of the reference group. Let $C_i^x=\sum_{j\le i}x_j/X$ and $C_i^y=\sum_{j\le i}y_j/Y$. Then

$$\mathrm{RCE}=\sum_{i=1}^{n-1}\left(C_i^xC_{i+1}^y-C_{i+1}^xC_i^y\right).$$

Positive values indicate that the focal group is more centralized than non-Hispanic Whites, and negative values indicate that it's less centralized.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="absolute-clustering">Absolute Clustering ($\mathrm{ACL}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Clustering

How proximate are members of the focal group to one another, relative to how proximate we'd expect them to be if they were uniformly distributed across tracts? Absolute clustering measures this excess proximity, normalized relative to the proximity of focal-group members to the total two-group population. Let

$$C_x=\sum_i\frac{x_i}{X}\sum_jz_{ij}x_j,\qquad C_t=\sum_i\frac{x_i}{X}\sum_jz_{ij}t_j,\qquad U=\frac{X}{n^2}\sum_i\sum_jz_{ij}.$$

Then

$$\mathrm{ACL}=\frac{C_x-U}{C_t-U}.$$

The greater the extent to which members of the focal group live near one another, relative to this baseline, the higher the index.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="spatial-proximity">Spatial Proximity ($\mathrm{SP}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Clustering

We first calculate three quantities: the average proximity of two members of the focal group, the average proximity of two members of the reference group, and the average proximity of two members of the total two-group population, respectively:

$$P_{xx}=\frac{\sum_i\sum_jx_ix_jz_{ij}}{X^2},\qquad P_{yy}=\frac{\sum_i\sum_jy_iy_jz_{ij}}{Y^2},\qquad P_{tt}=\frac{\sum_i\sum_jt_it_jz_{ij}}{T^2}.$$

We then take a weighted average of the two within-group proximities and divide by the overall proximity:

$$\mathrm{SP}=\frac{XP_{xx}+YP_{yy}}{TP_{tt}}.$$

A value of 1 indicates that same-group pairs are, on average, no more proximate than pairs drawn from the total population. Values greater than 1 indicate excess within-group proximity.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<details>

  <summary id="relative-clustering">Relative Clustering ($\mathrm{RCL}$)</summary>

<div style="margin-left: 15px; border: 1px solid #ccc; padding: 10px; background-color: #f9f9f9;" markdown="1">

**Massey and Denton (1988) dimension:** Clustering

Using the within-group proximities we calculated for the spatial proximity index,

$$\mathrm{RCL}=\frac{P_{xx}}{P_{yy}}-1.$$

Whereas the spatial proximity index accounts for the clustering of both groups, relative clustering tells us which of the two groups is more clustered. Positive values indicate that the focal group is more clustered, negative values indicate that the reference group is more clustered, and a value of 0 indicates equal clustering.

Formula sources: [Massey and Denton (1988)](https://doi.org/10.1093/sf/67.2.281) and [U.S. Census Bureau, *Housing Patterns: Appendix B*](https://www.census.gov/topics/housing/housing-patterns/guidance/appendix-b.html).

</div>

</details>

<!-- measure-sections:end -->

### Parallel Analysis for Other Distances

<figure>

    <img src="/assets/images/segregation/parallel_analysis_overview__national__r0.5km__extended22.png" width="1000" alt="Five-panel parallel-analysis chart for the national metropolitan sample from 1980 through 2020 using a 0.5-kilometer spatial radius. Three components are retained in every year.">

    <figcaption>National-sample parallel analysis using a 0.5-km spatial radius. Three components are retained in every census year.</figcaption>

</figure>

<figure>

    <img src="/assets/images/segregation/parallel_analysis_overview__national__r1km__extended22.png" width="1000" alt="Five-panel parallel-analysis chart for the national metropolitan sample from 1980 through 2020 using a 1-kilometer spatial radius. Three components are retained in every year.">

    <figcaption>National-sample parallel analysis using a 1-km spatial radius. Three components are retained in every census year.</figcaption>

</figure>

<figure>

    <img src="/assets/images/segregation/parallel_analysis_overview__national__r4km__extended22.png" width="1000" alt="Five-panel parallel-analysis chart for the national metropolitan sample from 1980 through 2020 using a 4-kilometer spatial radius. Three components are retained in every year.">

    <figcaption>National-sample parallel analysis using a 4-km spatial radius. Three components are retained in every census year.</figcaption>

</figure>

<!-- factor-loading-tables:other-radii:start -->

### Factor Loadings at Other Distances

For each radius, I match the factors (and their signs) to those of the corresponding 1980 solution. As with the 2-km radius, I only include indices whose mean absolute loading on the factor across the five censuses is at least .40, and I order them by this mean.

#### 0.5-km radius

<details class="factor-result" markdown="1">

<summary><h5 id="r05-evenness">Factor 1: Evenness</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Atkinson, $b = 0.5$ | 1.01 | 0.99 | 0.99 | 1.00 | 1.00 |
| Atkinson, $b = 0.9$ | 1.00 | 0.98 | 0.99 | 1.00 | 1.00 |
| Spatial information theory ($H_s$) | 0.99 | 0.99 | 0.97 | 1.00 | 1.00 |
| Information theory ($H$) | 0.99 | 0.99 | 0.97 | 1.00 | 1.00 |
| Gini ($G$) | 0.98 | 0.97 | 0.99 | 0.98 | 0.98 |
| Dissimilarity ($D$) | 0.96 | 0.97 | 0.99 | 0.98 | 0.99 |
| Spatial dissimilarity ($D_s$) | 0.96 | 0.97 | 0.99 | 0.98 | 0.99 |
| Atkinson, $b = 0.1$ | 0.89 | 0.93 | 0.96 | 0.97 | 0.96 |
| Correlation ratio ($\eta^2$) | 0.94 | 0.95 | 0.90 | 0.94 | 0.94 |
| Spatial proximity ($\mathrm{SP}$) | 0.82 | 0.92 | 0.90 | 0.93 | 0.91 |
| Divergence index ($\mathrm{DIV}$) | 0.81 | 0.81 | 0.77 | 0.85 | 0.87 |
| Relative clustering ($\mathrm{RCL}$) | 0.60 | 0.69 | 0.72 | 0.59 | 0.55 |
| Relative centralization ($\mathrm{RCE}$) | 0.22 | 0.46 | 0.64 | 0.45 | 0.46 |

</details>

<details class="factor-result" markdown="1">

<summary><h5 id="r05-isolation">Factor 2: Isolation</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Distance-decay isolation ($\mathrm{DP}_{xx}$) | 0.99 | 0.97 | 0.98 | 0.95 | 0.96 |
| Spatial isolation (${}_xP_x^{(s)}$) | 0.85 | 0.88 | 0.93 | 0.91 | 0.92 |
| Isolation (${}_xP_x$) | 0.85 | 0.88 | 0.93 | 0.91 | 0.92 |
| Absolute concentration ($\mathrm{ACO}$) | -0.83 | -0.87 | -0.30 | -0.90 | -0.92 |

</details>

<details class="factor-result factor-result-last" markdown="1">

<summary><h5 id="r05-concentration">Factor 3: Concentration</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Absolute centralization ($\mathrm{ACE}$) | 0.85 | 0.87 | 0.62 | 0.90 | 0.90 |
| Delta ($\mathrm{DEL}$) | 0.84 | 0.82 | 0.68 | 0.83 | 0.86 |
| Proportion central city ($\mathrm{PCC}$) | 0.81 | 0.83 | 0.61 | 0.77 | 0.77 |
| Relative concentration ($\mathrm{RCO}$) | 0.82 | 0.73 | 0.92 | 0.50 | 0.54 |
| Relative centralization ($\mathrm{RCE}$) | 0.68 | 0.45 | 0.28 | 0.40 | 0.39 |

</details>

#### 1-km radius

<details class="factor-result" markdown="1">

<summary><h5 id="r1-evenness">Factor 1: Evenness</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Atkinson, $b = 0.5$ | 1.00 | 0.99 | 0.99 | 1.00 | 1.00 |
| Atkinson, $b = 0.9$ | 1.00 | 0.98 | 0.99 | 1.00 | 1.00 |
| Spatial information theory ($H_s$) | 0.99 | 0.99 | 0.97 | 1.00 | 1.00 |
| Information theory ($H$) | 0.99 | 0.99 | 0.97 | 1.00 | 1.00 |
| Gini ($G$) | 0.98 | 0.97 | 0.99 | 0.98 | 0.98 |
| Spatial dissimilarity ($D_s$) | 0.96 | 0.97 | 0.99 | 0.98 | 0.99 |
| Dissimilarity ($D$) | 0.96 | 0.97 | 0.99 | 0.98 | 0.99 |
| Atkinson, $b = 0.1$ | 0.89 | 0.93 | 0.96 | 0.97 | 0.96 |
| Correlation ratio ($\eta^2$) | 0.94 | 0.95 | 0.90 | 0.94 | 0.94 |
| Spatial proximity ($\mathrm{SP}$) | 0.82 | 0.92 | 0.90 | 0.93 | 0.91 |
| Divergence index ($\mathrm{DIV}$) | 0.80 | 0.81 | 0.77 | 0.85 | 0.86 |
| Relative clustering ($\mathrm{RCL}$) | 0.60 | 0.69 | 0.72 | 0.59 | 0.55 |
| Relative centralization ($\mathrm{RCE}$) | 0.22 | 0.46 | 0.64 | 0.45 | 0.46 |

</details>

<details class="factor-result" markdown="1">

<summary><h5 id="r1-isolation">Factor 2: Isolation</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Distance-decay isolation ($\mathrm{DP}_{xx}$) | 0.98 | 0.97 | 0.98 | 0.95 | 0.96 |
| Spatial isolation (${}_xP_x^{(s)}$) | 0.86 | 0.88 | 0.93 | 0.91 | 0.93 |
| Isolation (${}_xP_x$) | 0.85 | 0.88 | 0.93 | 0.91 | 0.92 |
| Absolute concentration ($\mathrm{ACO}$) | -0.83 | -0.87 | -0.31 | -0.90 | -0.92 |

</details>

<details class="factor-result factor-result-last" markdown="1">

<summary><h5 id="r1-concentration">Factor 3: Concentration</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Absolute centralization ($\mathrm{ACE}$) | 0.85 | 0.87 | 0.62 | 0.90 | 0.90 |
| Delta ($\mathrm{DEL}$) | 0.84 | 0.82 | 0.68 | 0.83 | 0.86 |
| Proportion central city ($\mathrm{PCC}$) | 0.81 | 0.83 | 0.61 | 0.77 | 0.77 |
| Relative concentration ($\mathrm{RCO}$) | 0.82 | 0.73 | 0.92 | 0.50 | 0.54 |
| Relative centralization ($\mathrm{RCE}$) | 0.68 | 0.46 | 0.28 | 0.40 | 0.39 |

</details>

#### 4-km radius

<details class="factor-result" markdown="1">

<summary><h5 id="r4-evenness">Factor 1: Evenness</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Atkinson, $b = 0.5$ | 1.00 | 0.99 | 0.99 | 1.00 | 0.99 |
| Atkinson, $b = 0.9$ | 0.99 | 0.98 | 0.98 | 0.99 | 0.99 |
| Spatial dissimilarity ($D_s$) | 0.98 | 0.99 | 0.99 | 0.99 | 0.99 |
| Information theory ($H$) | 0.99 | 0.99 | 0.97 | 1.00 | 0.99 |
| Gini ($G$) | 0.98 | 0.96 | 0.98 | 0.98 | 0.98 |
| Dissimilarity ($D$) | 0.95 | 0.97 | 0.98 | 0.98 | 0.98 |
| Spatial information theory ($H_s$) | 0.92 | 0.95 | 0.93 | 0.97 | 0.97 |
| Atkinson, $b = 0.1$ | 0.87 | 0.93 | 0.95 | 0.96 | 0.95 |
| Correlation ratio ($\eta^2$) | 0.94 | 0.95 | 0.90 | 0.94 | 0.94 |
| Spatial proximity ($\mathrm{SP}$) | 0.84 | 0.92 | 0.90 | 0.93 | 0.92 |
| Divergence index ($\mathrm{DIV}$) | 0.81 | 0.81 | 0.78 | 0.85 | 0.86 |
| Relative clustering ($\mathrm{RCL}$) | 0.61 | 0.69 | 0.72 | 0.60 | 0.56 |
| Relative centralization ($\mathrm{RCE}$) | 0.22 | 0.46 | 0.63 | 0.46 | 0.46 |

</details>

<details class="factor-result" markdown="1">

<summary><h5 id="r4-isolation">Factor 2: Isolation</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Distance-decay isolation ($\mathrm{DP}_{xx}$) | 0.98 | 0.97 | 0.98 | 0.95 | 0.96 |
| Spatial isolation (${}_xP_x^{(s)}$) | 0.94 | 0.94 | 0.96 | 0.93 | 0.95 |
| Isolation (${}_xP_x$) | 0.84 | 0.87 | 0.92 | 0.91 | 0.92 |
| Absolute concentration ($\mathrm{ACO}$) | -0.82 | -0.86 | -0.31 | -0.90 | -0.92 |

</details>

<details class="factor-result factor-result-last" markdown="1">

<summary><h5 id="r4-concentration">Factor 3: Concentration</h5></summary>

| Index | 1980 | 1990 | 2000 | 2010 | 2020 |
|---|---:|---:|---:|---:|---:|
| Absolute centralization ($\mathrm{ACE}$) | 0.84 | 0.87 | 0.62 | 0.90 | 0.90 |
| Delta ($\mathrm{DEL}$) | 0.84 | 0.81 | 0.68 | 0.83 | 0.86 |
| Proportion central city ($\mathrm{PCC}$) | 0.83 | 0.83 | 0.61 | 0.77 | 0.77 |
| Relative concentration ($\mathrm{RCO}$) | 0.82 | 0.74 | 0.92 | 0.50 | 0.55 |
| Relative centralization ($\mathrm{RCE}$) | 0.68 | 0.46 | 0.28 | 0.39 | 0.39 |

</details>

<!-- factor-loading-tables:other-radii:end -->


[^threshold]: The threshold is applied separately for each racial group and census year.
