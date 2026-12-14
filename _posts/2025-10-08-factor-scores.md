---
layout: post
schema_type: [Article, TechArticle]
seo_description: "Why give every survey item the same weight? A Python example shows how to calculate factor scores that give more weight to better indicators."
blurb: "Some questions on a questionnaire measure the thing you’re interested in much better than others. It would be nice if this fact factored into how we scored the questionnaire."
title: "Use Factor Scores, Not Sum Scores"
date: 2025-10-08
last_modified_at: 2026-06-07
permalink: /factor-scores/
category: measurement
related:
  - /mediation/
  - /ses/
  - /psychometrics/
---

When researchers design a scale (a set of questions intended to measure some latent construct, such as anxiety, political ideology, or social trust), the simplest way to score it is to add up the answers[^1] (or take their average). This is the standard approach in psychology and most other social sciences. Yet, it treats every item as if it were equally informative about the underlying construct[^2].

Items rarely measure a construct equally well, even approximately. In reality, items often vary considerably in how strongly they correlate with the underlying construct. By giving them equal weight, we can make our measurements less accurate.

We can improve the measurement of latent constructs using factor analysis. We assume that each individual has some unobserved level of one or more latent constructs that we want to measure. Each item response is influenced by one or more of these constructs, with the strength of each relationship quantified by its *loading*. In a standardized single-factor model, the loading is simply the correlation between the latent construct and the item response. We also assume that once we've accounted for the latent constructs, the remaining variation in each item is independent of that in other items[^3].

Factor analysis estimates how strongly each item loads on a construct and uses these estimates, along with estimates of item-specific variance, to estimate each individual's *factor score*. If one item tracks the construct closely and another only faintly, the model will reflect that. This does two things: it can produce a score that better represents the underlying construct, and it reveals how coherent our scale is. If, for example, an item has a standardized loading below 0.3 in absolute value, then it's a weak indicator of the construct, and we might want to eliminate it. (Conveniently, in our simple model, even if we *don't* remove it, it will typically have little influence on the factor score.)

This is a simple model, but we can extend it in various ways. We can use factor analysis to test whether the scale measures *only* one latent construct, or whether the items are related to one another only through the latent constructs. We can even model hierarchical factors or use related techniques such as item response theory. But even our simple model can improve on sum scoring.

A practical approximation to single-factor scoring is to use the first principal component of the standardized items. While principal component analysis (PCA) and factor analysis have different assumptions and goals, the scores they produce tend to agree in practice, particularly when the scale has a strong general factor. Here's a Python function[^bartlett] that computes factor scores (for a single factor) from data (each observation is a row, each question a column):

{% highlight python %}
import numpy as np

def compute_factor_scores(data: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """
    Compute factor scores and loadings from the given dataset using
    principal factor analysis.

    Parameters
    ----------
    data : np.ndarray
        A 2D array of shape (n_samples, n_features) representing the dataset.
        Each row corresponds to an observation, and each column corresponds
        to a variable.

    Returns
    -------
    factor_scores : np.ndarray
        Array of shape (n_samples,) containing the computed factor scores
        for each observation.
    loadings : np.ndarray
        Array of shape (n_features,) representing the factor loadings
        for the extracted factor.

    Notes
    -----
    - This implementation extracts only the first principal factor.
    """
    # Matrix inverse shortcut
    inv = np.linalg.inv  

    # Number of features
    k = data.shape[1]

    # Standardize the dataset (zero mean, unit variance)
    mean = np.mean(data, axis=0)
    std = np.std(data, axis=0, ddof=1)
    standardized_data = (data - mean) / std

    # Compute the correlation matrix
    corr = np.corrcoef(standardized_data, rowvar=False)

    # Eigen decomposition of the correlation matrix
    eig_vals, eig_vecs = np.linalg.eigh(corr)

    # Sort eigenvalues and eigenvectors in descending order
    idx = np.argsort(eig_vals)[::-1]
    eig_vals, eig_vecs = eig_vals[idx], eig_vecs[:, idx]
    
    # Compute loadings for the first factor
    Lambda = eig_vecs[:, 0].reshape(-1, 1) * np.sqrt(eig_vals[0])
    loadings = Lambda.T

    # Ensure sign consistency (so that sum of squares is positive)
    sum_of_squares = np.sum((Lambda ** 2) * np.where(Lambda >= 0, 1, -1))
    if sum_of_squares < 0:
        Lambda *= -1  

    # Compute uniqueness matrix (Theta)
    Theta = np.diag(1 - (Lambda.flatten() ** 2))

    # Compute factor scores using the Bartlett method
    factor_scores = (
        inv(Lambda.T @ inv(Theta) @ Lambda)
        @ Lambda.T
        @ inv(Theta)
        @ standardized_data.T
    ).T 

    return factor_scores, loadings
{% endhighlight %}

[^1]: In a typical Likert scale, the response options might be: “Strongly Disagree” (1), “Disagree” (2), “Neither agree nor disagree” (3), “Agree” (4), and “Strongly Agree” (5).

[^2]: McNeish, D., Wolf, M.G. *Thinking twice about sum scores.* Behav Res 52, 2287–2305 (2020). https://doi.org/10.3758/s13428-020-01398-0

[^3]: In more complex models, we can allow the residual variation between items to correlate (for instance, when items share similar wording).

[^bartlett]: The Python function uses Bartlett's method of computing factor scores. You can think of Bartlett's method as a weighted linear regression in which the design matrix ($X$) is the loading matrix ($\Lambda$), the response vector ($y$) is the standardized item response vector (z_i), and the weight matrix ($W$) is the inverse of the unique matrix ($\Theta^{-1}$). Specifically, we assume that $z_i = \Lambda f_i + \epsilon_i$, where $\epsilon_i \sim N(0, \Theta)$, $z_i$ is the person's standardized response vector, $\Lambda$ is the loading matrix, and $f_i$ is the (unknown) factor score. Using the inverse uniqueness matrix as the weight matrix means that items with smaller uniquenesses (and thus, larger loadings) receive more weight when estimating the factor score.
