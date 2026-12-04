---
layout: post
title: "Are Movies Losing Their Staying Power?"
date: 2026-12-03
permalink: /movie-staying-power/
category: media-taste
related:
  - /have-movies-gotten-worse/
  - /recent-media/
  - /predicting-movie-ratings/
---

In a conversation with a [friend](https://whybyfire.net/), he mentioned that TV shows seem to have less staying power than they used to. That is, they remain relevant for less time, we move on from them more quickly, and they don't seem to have the same cultural impact they once did. This is an interesting hypothesis and fits with a broader sense that culture has accelerated in modern times, both in the pace of everyday life and in how quickly we cycle through, e.g., trends.

[![The Rise of Dopamine Culture, a chart by Ted Gioia comparing traditional, modern, and dopamine culture]({{ '/assets/images/movie-staying-power/rise_of_dopamine_culture.png' | relative_url }})](https://www.honest-broker.com/p/the-state-of-the-culture-2024)

But the thing about interesting hypotheses is that they're seldom investigated and oftentimes wrong. We should do better. We should actually try to find out whether this one is correct. So, let's do that.

Unfortunately, this is difficult to investigate with TV shows[^tv-shows], so I've decided to look at movies instead. We'll use Google Trends[^google-trends] data as a proxy for public interest in movies. For each year from 2004 to 2024, we'll look at the ten movies[^well-actually] with the highest domestic theatrical box-office grosses, using data from Box Office Mojo.

The model we'll use to describe how interest in movies decays is adapted from the paper [A two-phase model of collective memory decay with a dynamical switching point](https://www.nature.com/articles/s41598-022-25840-9), which draws on Jan and Aleida Assmann's distinction between communicative and cultural memory[^memory].

This motivates us to model attention as the sum of two components: *transient attention*, modeled by an exponential function, which we can think of as a movie's hype, and *sustained attention*, modeled by a power law, which we can think of as a movie's lingering presence in the public consciousness.

The equation of interest in our case[^model-differences] is

$$
S(t) = w \times e^{-\lambda t} + (1 - w) \times (1 + t)^{-k}
$$

where $t$ is the elapsed time in weeks, $w$ determines the initial weight of each component, and the two parameters we're interested in are $\lambda$, the exponential decay rate, which describes how quickly transient attention dies down, and $k$, the power-law exponent, which describes how quickly sustained attention diminishes over longer periods of time.[^fitting-procedure]

When investigating the staying power of a movie, then, we might care about both of these parameters: how quickly the initial hype dies down and how quickly the movie fades from public consciousness. First, let's look at how $\lambda$ has changed over time.

![Exponential decay rate lambda by release year, with a fitted regression line and 90% confidence interval]({{ '/assets/images/movie-staying-power/lambda_by_year.png' | relative_url }})

So, there's *very* strong evidence of a negative slope in $\lambda$ over time. Looking at the line of best fit, we go from a value of 0.558 in 2004 to a value of 0.301 in 2024. That corresponds to a half-life for transient attention of about 1.24 weeks in 2004 and 2.30 weeks in 2024. That is, a movie's hype is now more spread out over time.

Now, let's look at how $k$ has changed over time.

![Power-law exponent k by release year, with a fitted regression line and 90% confidence interval]({{ '/assets/images/movie-staying-power/k_by_year.png' | relative_url }})

So, there's *very* strong evidence of a positive slope in $k$ over time. Looking at the line of best fit, we go from a value of 0.62 in 2004 to a value of 0.80 in 2024. That means that, over longer timescales, in 2004 we'd expect a doubling of elapsed time to result in a 35% decrease in sustained attention; in 2024, we'd expect that same doubling to result in a 43% decrease. While a movie's initial hype may last longer nowadays, its sustained attention fades more quickly.

There's something we're missing, though. While we've looked at how quickly interest in a movie decays, we haven't looked at how high interest peaks in the first place. What does that look like?

![Distribution of log2 peak interest, with zero set to the lowest movie peak]({{ '/assets/images/movie-staying-power/log_peak_histogram.png' | relative_url }})

Note that the horizontal axis of this histogram is on a logarithmic scale, with each unit corresponding to a doubling of interest. The movie with the highest peak (*Avengers: Endgame* (2019)) received 106 times as much relative search interest at its peak as the movie with the lowest peak (*Despicable Me 3* (2017)) did at its peak[^calibration].

Peak interest is positively correlated with the power-law exponent (meaning that movies with higher peaks also tend to lose sustained attention more rapidly), but it isn't appreciably correlated with the exponential decay rate.

![Log2 peak interest versus power-law exponent k, with a linear trendline, 90% confidence band, and the correlation with its 90% credible interval]({{ '/assets/images/movie-staying-power/log_peak_by_k.png' | relative_url }})

![Log2 peak interest versus exponential decay rate lambda, with a linear trendline, 90% confidence band, and the correlation with its 90% credible interval]({{ '/assets/images/movie-staying-power/log_peak_by_lambda.png' | relative_url }})

At the same time, more recent movies tend to have higher peaks. We might wonder, then, whether the relationship between release year and the power-law exponent can be partly explained by the height of these peaks.

![Bayesian model averaging predicting k from lambda, log peak interest, and release year]({{ '/assets/images/movie-staying-power/k_bma_overview.png' | relative_url }})

The effect of release year ends up being slightly weaker, but release year and log peak still end up being about as important as each other in predicting $k$[^bma]. In other words, more recent movies and movies with higher peaks tend to lose sustained attention more rapidly, even after accounting for the relationship between the two. The exponential decay rate—how quickly the initial hype dies down—doesn't seem to tell us much about how quickly sustained attention fades.

Of course, there's another big potential factor we're missing: how much people like the movie. We might expect movies that people dislike to fade from public consciousness quickly, while movies that people like continue to be discussed, rewatched, referenced, and so on. So, let's see if IMDb ratings (adjusted for recency bias[^recency-bias]) predict anything.

Another thing that might matter is a movie's budget[^budgets]. Movies with bigger budgets tend to have more money behind their promotion. We might expect this to affect how long the initial hype lasts while having little to no effect on how quickly sustained attention fades (except, perhaps, insofar as a bigger budget makes for a better movie). Let's also look at which factors predict the exponential decay rate while we're at it.

![Bayesian model averaging for k and lambda, showing effects, 90% credible intervals, and inclusion probabilities for log peak, release year, adjusted IMDb rating, and inflation-adjusted budget]({{ '/assets/images/movie-staying-power/k_and_lambda_bma.png' | relative_url }})

And so, now we have some idea of what predicts how quickly a movie's hype dies down and what predicts its staying power. If you want to make a movie with long-lasting hype, make a recent, cheap movie that doesn't attract too much attention at its peak. You don't even need to worry much about whether it's actually *good*.

On the other hand, if you're in it for the long haul, if you want to make a movie that fades as slowly as possible from public consciousness, then a big budget and long-lasting hype aren't what you should be aiming for. What you need to do is grab a time machine and make an old movie that's well-liked but didn't get all that much attention when it came out. In other words, a cult classic.

## Appendix

### Explore the movie curves

Select a movie to see its fitted curve and its exponential and power-law components, or compare it with another movie. You can also show the weekly data alongside the fit.

<link rel="stylesheet" href="{{ '/assets/css/movie-staying-power.css' | relative_url }}?v=2">
<div class="movie-explorer" data-movie-explorer data-src="{{ '/assets/data/movie-staying-power/catalog.json' | relative_url }}?v=2">
  <p class="movie-explorer-status" data-role="status" role="status">Enable JavaScript to select and compare movies.</p>
  <button type="button" data-role="retry" hidden>Try again</button>
  <div class="movie-explorer-controls" data-role="controls" hidden>
    <div class="movie-explorer-movies">
      <label>Movie<select data-role="movie" aria-label="Movie"></select></label>
      <label>Compare with<select data-role="compare" aria-label="Compare with"></select></label>
    </div>
    <div class="movie-explorer-settings">
      <label>View<select data-role="scale"><option value="linear">Linear</option><option value="log">Logarithmic</option></select></label>
      <label>Interest scale<select data-role="units"><option value="own">Own peak = 100</option><option value="shared">Shared scale (Frozen peak = 100)</option></select></label>
    </div>
  </div>
  <div class="movie-explorer-legend" data-role="legend" hidden></div>
  <div class="movie-explorer-chart" data-role="chart" hidden>
    <div class="movie-explorer-tooltip" data-role="tooltip" role="tooltip" hidden></div>
  </div>
  <output class="movie-explorer-readout" data-role="readout" aria-live="polite"></output>
  <p class="movie-explorer-note" data-role="note" hidden>Click legend items to hide or show them. Lines show posterior medians; component medians need not sum to the total. The optional band is a pointwise 90% credible interval for the baseline. Hover, tap, or use arrow keys to inspect a week.</p>
  <div class="movie-explorer-parameters" data-role="parameters" hidden></div>
  <div class="movie-explorer-fallback" data-role="fallback">
    <img src="{{ '/assets/images/movie-staying-power/frozen-explorer.png' | relative_url }}?v=2" alt="Frozen (2013): posterior median fitted total, exponential component, and power-law component, on a linear scale.">
  </div>
</div>
<script src="{{ '/assets/js/movie-staying-power.js' | relative_url }}?v=2" defer></script>

[^memory]: Communicative memory, in the Assmanns' taxonomy, is memory grounded in lived experience and maintained through everyday social interactions, while cultural memory is preserved over longer periods through texts, rituals, monuments, and institutional practices. The correspondence between these two forms of memory and our two components of attention is a loose analogy. Communicative memory, as originally conceived, can span several generations, rather than merely the weeks or months we're concerned with here.

[^recency-bias]: IMDb ratings tend to be temporarily inflated for recently released movies, possibly because people predisposed to liking a movie tend to see and rate it before other people do. Emil Kirkegaard investigates this phenomenon using longitudinal IMDb data [here](https://emilkirkegaard.dk/en/2026/03/recency-bias-in-imdb-ratings/). I've adjusted the ratings to account for this effect. For movies less than eight years old, I subtracted the estimated rating inflation for their age, leaving older movies’ ratings unchanged.

[^tv-shows]: TV shows are messier to deal with than movies for the purposes of this analysis. They often run for several years, with renewed peaks in interest whenever a new season is released. Movies, on the other hand, typically have a single major release, making them better suited to this kind of analysis.

[^well-actually]: Well, actually, four films were excluded: The Polar Express (2004) and The Grinch (2018), because their recurring Christmas spikes in interest would require separate seasonal modeling; Beauty and the Beast (2017), because its Google Trends topic anomalously returned zeros around its theatrical release, with interest peaking before release; and Sherlock Holmes: A Game of Shadows (2011), because its topic returned only zeros throughout the observation window, leaving no usable data for modeling decay.

[^google-trends]: Weekly U.S. Web Search data (all categories) were collected from Google Trends on November 30–December 1, 2026, using film-specific topics disambiguated by title and release year, with overlapping exports linked to a common scale. Zero, “<1,” and missing readings were treated as unobserved weeks in the model; time was measured in weeks since each film’s recorded peak search interest, with pre-release observations excluded.

[^model-differences]: Our parameterization differs slightly from that of Igarashi et al. We've constrained the two components' initial weights to sum to one and shifted the power-law term by one unit so that it is defined at $t=0$. This gives us $S(0)=1$, allowing us to interpret $S(t)$ as attention relative to its initial level. The curve's overall level is estimated freely; it isn't forced through the observed peak.

[^fitting-procedure]: The curves were fitted jointly using a Bayesian hierarchical model, with Student-t errors in log interest and an AR(1) process allowing fluctuations in neighboring weeks to be correlated. That last part is actually very important because [temporal analysis is a minefield](https://secondhandcartography.com/2021/12/04/spatial-analysis-is-a-minefield/).

[^calibration]: Because Google Trends rescales each request, I used overlapping comparisons to put the movies on a common scale.

[^bma]: Inclusion probability is the combined posterior probability of models containing that predictor. Coefficients and intervals are conditional on its inclusion.

[^budgets]: Budgets are reported production budgets, adjusted to 2024 dollars and entered on a logarithmic scale. They don't directly measure marketing expenditure.
