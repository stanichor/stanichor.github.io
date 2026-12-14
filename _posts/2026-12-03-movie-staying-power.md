---
layout: post
schema_type: [Article, ScholarlyArticle]
seo_description: "Google Trends data for box office hits from 2004 to 2024 suggest that initial hype lasts longer while long-term interest fades faster."
blurb: "The hype surrounding a movie lasts about twice as long as it did 20 years ago. But the forgetting is happening more quickly."
title: "Are Movies Losing Their Staying Power?"
date: 2026-12-03
last_modified_at: 2026-12-08
permalink: /movie-staying-power/
category: media-taste
related:
  - /have-movies-gotten-worse/
  - /recent-media/
  - /predicting-movie-ratings/
---

In a conversation with a [friend](https://whybyfire.net/), he mentioned that TV shows seem to have less staying power than they used to. That is, they remain relevant for less time, we move on from them more quickly, and they don't seem to have the same cultural impact they once did. This is an interesting hypothesis and fits with a broader sense that culture has accelerated in modern times, both in the pace of everyday life and in how quickly we cycle through, e.g., trends.

[![Ted Gioia’s progression from traditional to modern to dopamine culture includes playing a sport, watching it, then betting on it, and moving from films to short video reels.]({{ '/assets/images/movie-staying-power/rise_of_dopamine_culture.png' | relative_url }})](https://www.honest-broker.com/p/the-state-of-the-culture-2024)

But the thing about interesting hypotheses is that they're seldom investigated and oftentimes wrong. We should do better. We should actually try to find out whether this one is correct. So, let's do that.

Unfortunately, this is difficult to investigate with TV shows[^tv-shows], so I've decided to look at movies instead. We'll use Google Trends[^google-trends] data as a proxy for public interest in movies. For each year from 2004 to 2024, we'll look at the ten movies[^well-actually] with the highest domestic theatrical box-office grosses, using data from Box Office Mojo.

The model we'll use to describe how interest in movies decays is adapted from the paper [A two-phase model of collective memory decay with a dynamical switching point](https://www.nature.com/articles/s41598-022-25840-9), which draws on Jan and Aleida Assmann's distinction between communicative and cultural memory[^memory].

This motivates us to model attention as the sum of two components: *transient attention*, modeled by an exponential function, which we can think of as a movie's hype, and *sustained attention*, modeled by a power law, which we can think of as a movie's lingering presence in the public consciousness.

The equation of interest in our case[^model-differences] is

$$
S(t) = w \times e^{-\lambda t} + (1 - w) \times (1 + t)^{-k}
$$

where $t$ is the elapsed time in weeks, $w$ determines the initial weight of each component, and the two parameters we're interested in are $\lambda$, the exponential decay rate, which describes how quickly transient attention dies down, and $k$, the power-law exponent, which describes how quickly sustained attention diminishes over longer periods of time.[^fitting-procedure]

<link rel="stylesheet" href="{{ '/assets/css/movie-staying-power.css' | relative_url }}?v=4">

<details class="movie-math" markdown="1">
<summary>An Explanation of the Math</summary>
<div class="movie-math-body" markdown="1">

The equation is just the sum of two curves, one representing transient attention and the other representing sustained attention:

$$
S(t) =
\underbrace{we^{-\lambda t}}_{\text{Transient attention}}
+
\underbrace{(1-w)(1+t)^{-k}}_{\text{Sustained attention}}
$$

The main thing to understand is how exponential decay differs from power-law decay.

With exponential decay, interest diminishes by some constant *proportion* every week. Suppose a movie loses half of the attention it's receiving every week. After one week, it'll have 50% of its initial attention, after two weeks 25%, after three weeks 12.5%, and so on. The larger $\lambda$ is, the greater the proportion of attention lost each week.

With power-law decay, the proportion of attention lost each week decreases as time goes on. For example, if $k = 1$, it takes one week for attention to halve, another two weeks for it to halve again, another four weeks for it to halve again, and so on. The larger $k$ is, the more quickly attention diminishes.

To make the difference more concrete, consider an exponential decay curve and a power-law decay curve that both lose half their initial value in the first week ($\lambda = \ln 2$ and $k = 1$, respectively).

![Illustrative exponential and power-law decay over 15 weeks. Both retain 50% after one week; at week 15, the exponential retains about 0.003% and the power law retains 6.25%.]({{ '/assets/images/movie-staying-power/exponential_vs_power_law.png' | relative_url }})

Despite the two curves having the same initial value and the same initial half-life, after 15 weeks the power-law curve retains 2,048 times as much of its initial value as the exponential curve.

The intuition behind modeling attention as a sum of these two curves is that some proportion of the initial interest in a movie is attributable to the fact that it just came out, while the remainder is attributable to things that are more enduring. The parameter $w$ determines what proportion of the initial attention we attribute to the former, and $1-w$ determines what proportion we attribute to the latter.

To get an intuition for how each of the three parameters affects the shape of the resulting curve, play around with the values of $w$, $\lambda$, and $k$ below.

<div class="movie-decay-demo" data-decay-demo>
  <p class="movie-demo-note" data-demo="status">Enable JavaScript to adjust the parameters.</p>
  <div class="movie-demo-legend" aria-label="Show or hide curves">
    <button type="button" data-demo-series="transient" aria-pressed="true" style="--demo-color: #216b94" hidden><i aria-hidden="true"></i>Transient</button>
    <button type="button" data-demo-series="sustained" aria-pressed="true" style="--demo-color: #b85f25" hidden><i aria-hidden="true"></i>Sustained</button>
    <button type="button" data-demo-series="total" aria-pressed="true" style="--demo-color: #168176" hidden><i aria-hidden="true"></i>Total interest</button>
  </div>
  <div class="movie-demo-chart" data-demo="chart"></div>
  <div class="movie-demo-options">
    <label for="decay-demo-weeks">Weeks shown <select id="decay-demo-weeks" data-demo="weeks" disabled><option value="13">13</option><option value="26">26</option><option value="52" selected>52</option><option value="104">104</option></select></label>
    <button type="button" data-demo="reset" disabled>Reset</button>
  </div>
  <div class="movie-demo-controls">
    <div class="movie-demo-control">
      <label for="decay-demo-weight"><span>Initial proportion of transient attention (w)</span><output for="decay-demo-weight" data-demo="weight-value">30%</output></label>
      <input id="decay-demo-weight" data-demo="weight" type="range" min="0" max="1" step="0.01" value="0.30" disabled>
    </div>
    <div class="movie-demo-control">
      <label for="decay-demo-rate"><span>Exponential decay rate (λ)</span><output for="decay-demo-rate" data-demo="rate-value">1.45</output></label>
      <input id="decay-demo-rate" data-demo="rate" type="range" min="0.01" max="2" step="0.01" value="1.45" disabled>
    </div>
    <div class="movie-demo-control">
      <label for="decay-demo-exponent"><span>Power-law exponent (k)</span><output for="decay-demo-exponent" data-demo="exponent-value">0.80</output></label>
      <input id="decay-demo-exponent" data-demo="exponent" type="range" min="0.05" max="2" step="0.01" value="0.80" disabled>
    </div>
  </div>
  <p class="movie-demo-note">Illustrative values, not estimates for a particular movie.</p>
</div>
<script src="{{ '/assets/js/chart-data.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/movie-decay-demo.js' | relative_url }}?v=1" defer></script>

What's nice about this model is that it allows us to distinguish between two senses in which a movie might have staying power. A movie might be unusually successful at remaining a topic of conversation in the days following its release, yet be unremarkable in the extent to which people remember it a decade later (low $\lambda$, high $k$), or vice versa.

</div>
</details>

When investigating the staying power of a movie, then, we might care about both of these parameters: how quickly the initial hype dies down and how quickly the movie fades from public consciousness. First, let's look at how $\lambda$ has changed over time.

![The fitted initial decay rate falls from 0.56 in 2004 to 0.30 in 2024, indicating slower loss of attention just after the peak.]({{ '/assets/images/movie-staying-power/lambda_by_year.png' | relative_url }})

So, there's *very* strong evidence of a negative slope in $\lambda$ over time. Looking at the line of best fit, we go from a value of 0.558 in 2004 to a value of 0.301 in 2024. That corresponds to a half-life for transient attention of about 1.24 weeks in 2004 and 2.30 weeks in 2024. That is, a movie's hype is now more spread out over time.

Now, let's look at how $k$ has changed over time.

![The fitted power-law exponent rises from 0.62 in 2004 to 0.80 in 2024, indicating faster long-term decay.]({{ '/assets/images/movie-staying-power/k_by_year.png' | relative_url }})

So, there's *very* strong evidence of a positive slope in $k$ over time. Looking at the line of best fit, we go from a value of 0.62 in 2004 to a value of 0.80 in 2024. That means that, over longer timescales, in 2004 we'd expect a doubling of elapsed time to result in a 35% decrease in sustained attention; in 2024, we'd expect that same doubling to result in a 43% decrease. While a movie's initial hype may last longer nowadays, its sustained attention fades more quickly.

There's something we're missing, though. While we've looked at how quickly interest in a movie decays, we haven't looked at how high interest peaks in the first place. What does that look like?

![Peak interest varies more than a hundredfold across 206 films, from Despicable Me 3 to Avengers: Endgame. The median is about four doublings above the minimum.]({{ '/assets/images/movie-staying-power/log_peak_histogram.png' | relative_url }})

Note that the horizontal axis of this histogram is on a logarithmic scale, with each unit corresponding to a doubling of interest. The movie with the highest peak (*Avengers: Endgame* (2019)) received 106 times as much relative search interest at its peak as the movie with the lowest peak (*Despicable Me 3* (2017)) did at its peak[^calibration].

Peak interest is positively correlated with the power-law exponent (meaning that movies with higher peaks also tend to lose sustained attention more rapidly), but it isn't appreciably correlated with the exponential decay rate.

![Films with higher peak interest tend to lose sustained attention faster. The estimated correlation is about 0.30.]({{ '/assets/images/movie-staying-power/log_peak_by_k.png' | relative_url }})

![Peak interest has little relationship to the initial decay rate. The estimated correlation is 0.04 and its interval includes zero.]({{ '/assets/images/movie-staying-power/log_peak_by_lambda.png' | relative_url }})

At the same time, more recent movies tend to have higher peaks. We might wonder, then, whether the relationship between release year and the power-law exponent can be partly explained by the height of these peaks.

![Release year and peak interest each have over 97% inclusion probability for long-term decay. Initial decay has little support.]({{ '/assets/images/movie-staying-power/k_bma_overview.png' | relative_url }})

The effect of release year ends up being slightly weaker, but release year and log peak still end up being about as important as each other in predicting $k$[^bma]. In other words, more recent movies and movies with higher peaks tend to lose sustained attention more rapidly, even after accounting for the relationship between the two. The exponential decay rate—how quickly the initial hype dies down—doesn't seem to tell us much about how quickly sustained attention fades.

Of course, there's another big potential factor we're missing: how much people like the movie. We might expect movies that people dislike to fade from public consciousness quickly, while movies that people like continue to be discussed, rewatched, referenced, and so on. So, let's see if IMDb ratings (adjusted for recency bias[^recency-bias]) predict anything.

Another thing that might matter is a movie's budget[^budgets]. Movies with bigger budgets tend to have more money behind their promotion. We might expect this to affect how long the initial hype lasts while having little to no effect on how quickly sustained attention fades (except, perhaps, insofar as a bigger budget makes for a better movie). Let's also look at which factors predict the exponential decay rate while we're at it.

![Higher IMDb ratings predict slower long-term decay. Later release years predict slower initial decay but faster long-term decay.]({{ '/assets/images/movie-staying-power/k_and_lambda_bma.png' | relative_url }})

And so, now we have some idea of what predicts how quickly a movie's hype dies down and what predicts its staying power. If you want to make a movie with long-lasting hype, make a recent, cheap movie that doesn't attract too much attention at its peak. You don't even need to worry much about whether it's actually *good*.

On the other hand, if you're in it for the long haul, if you want to make a movie that fades as slowly as possible from public consciousness, then a big budget and long-lasting hype aren't what you should be aiming for. What you need to do is grab a time machine and make an old movie that's well-liked but didn't get all that much attention when it came out. In other words, a cult classic.

## Appendix

### Explore the movie curves

Select a movie to see its fitted curve and its exponential and power-law components, or compare it with another movie. You can also show the weekly data alongside the fit.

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
  <p class="movie-explorer-note" data-role="note" hidden>Click legend items to hide/show them. Lines show posterior medians. Hover, tap, or use arrow keys to inspect a week.</p>
  <div class="movie-explorer-parameters" data-role="parameters" hidden></div>
  <div class="movie-explorer-fallback" data-role="fallback">
    <img src="{{ '/assets/images/movie-staying-power/frozen-explorer.png' | relative_url }}?v=2" alt="Frozen’s fitted attention drops sharply in the first few weeks. The exponential component fades toward zero while the power-law component sustains a long tail.">
  </div>
</div>
<script src="{{ '/assets/js/movie-staying-power.js' | relative_url }}?v=2" defer></script>

### Are Movies Losing Their Staying Power? 2: Electric Boogaloo

After looking at many charts and numbers, I've come to suspect that sequels have higher-than-average $k$ values. That is, their sustained attention fades more quickly. But sequels are also released later than their originals (shockingly), and more recent movies tend to have higher $k$ values. Does that explain the difference? No.

![After adjustment, sequels lose initial attention more slowly on average but sustained attention faster. The sustained decay difference is positive for 24 of 25 pairs.]({{ '/assets/images/movie-staying-power/original_sequel_pairs.png' | relative_url }})

After adjusting for release year, peak interest, IMDb rating, and movie budget, sequels tend to have lower $\lambda$ values and higher $k$ values than their originals. If the original movie had median $\lambda$ and $k$ values, we'd expect its sequel to have a $\lambda$ value in the 24th percentile and a $k$ value in the 96th percentile. That corresponds to an increase in the half-life of transient attention from 1.7 weeks to 3.1 weeks. On the other hand, if both movies started off with equal amounts of sustained attention, after three months the sequel would have about half as much sustained attention remaining as the original. After a year, only a third as much.

I can kind of see why studios like producing sequels so much. Presumably, sequels are more of an 'event': the buzz around them lasts longer, and I'd guess that this translates into ticket sales. Producing sequels is a relatively safe bet. But something is lost in the process. Sequels don't have the staying power of their originals, which is worrying given the trend towards producing more and more sequels.

I worry that movie culture will be TikTok-ified. You can spend hours and hours on TikTok, and when someone asks you to recall any of the videos you watched, your mind is blank. I worry something similar will happen with movies. A movie will come out, we'll spend a few weeks talking about it, and then we'll forget about it. And we'll repeat the cycle. We'll spend more and more time talking about each movie when it comes out, but when someone asks us a decade later to recall a movie that we really enjoyed or that had an impact on us, our minds will be blank.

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
