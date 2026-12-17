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
research:
  repository: https://github.com/stanichor/movie-staying-power
  revision: 5b9a488b56b2f04389f86c66c59d6851307ce24c
  data: data
  results: results
related:
  - /have-movies-gotten-worse/
  - /recent-media/
  - /predicting-movie-ratings/
---

In a conversation with a [friend](https://whybyfire.net/), he mentioned that TV shows seem to have less staying power than they used to. That is, they remain relevant for less time, we move on from them more quickly, and they don't seem to have the same cultural impact they once did. This is an interesting hypothesis and fits with a broader sense that culture has accelerated in modern times, both in the pace of everyday life and in how quickly we cycle through, e.g., trends.

[![Ted Gioia’s progression from traditional to modern to dopamine culture includes playing a sport, watching it, then betting on it, and moving from films to short video reels.]({{ '/assets/images/movie-staying-power/rise_of_dopamine_culture.png' | relative_url }})](https://www.honest-broker.com/p/the-state-of-the-culture-2024)

But the thing about interesting hypotheses is that they're seldom investigated and oftentimes wrong. We should do better. We should actually try to find out whether this one is correct. Let's investigate.

Unfortunately, this is difficult to investigate with TV shows[^tv-shows], so I've decided to look at movies instead. We'll use Google Trends[^google-trends] data as a proxy for public interest in movies. For each year from 2004 to 2024, we'll look at the ten movies[^well-actually] with the highest domestic theatrical box-office grosses, using data from Box Office Mojo.

The model we'll use to describe how interest in movies decays is adapted from the paper [A two-phase model of collective memory decay with a dynamical switching point](https://www.nature.com/articles/s41598-022-25840-9), which draws on Jan and Aleida Assmann's distinction between communicative and cultural memory[^memory].

This motivates us to model attention as the sum of two components: *transient attention*, modeled by an exponential function, which we can think of as a movie's hype, and *sustained attention*, modeled by a power law, which we can think of as a movie's lingering presence in the public consciousness.

The equation of interest in our case[^model-differences] is

$$
S(t) = w \times e^{-\lambda t} + (1 - w) \times (1 + t)^{-k}
$$

where $t$ is the elapsed time in weeks, $w$ determines the initial weight of each component, and the two parameters we're interested in are $\lambda$, the exponential decay rate, which describes how quickly transient attention dies down, and $k$, the power-law exponent, which describes how quickly sustained attention diminishes over longer periods of time.[^fitting-procedure]

<link rel="stylesheet" href="{{ '/assets/css/movie-staying-power.css' | relative_url }}?v=7">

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

[![Exponential and power-law decay both leave 50% after one week. At week 15 the exponential leaves about 0.003% and the power law leaves 6.25%.]({{ '/assets/images/movie-staying-power/decay_comparison_linear.png' | relative_url }})]({{ '/assets/images/movie-staying-power/decay_comparison_linear.png' | relative_url }})

Despite the two curves having the same initial value and the same initial half-life, after 15 weeks the power-law curve retains 2,048 times as much of its initial value as the exponential curve.

The intuition behind modeling attention as a sum of these two curves is that some proportion of the initial interest in a movie is attributable to the fact that it just came out, while the remainder is attributable to things that are more enduring. The parameter $w$ determines what proportion of the initial attention we attribute to the former, and $1-w$ determines what proportion we attribute to the latter.

To get an intuition for how each of the three parameters affects the shape of the resulting curve, play around with the values of $w$, $\lambda$, and $k$ below.

[![Transient attention plus sustained attention equals total interest. In this example, after one week 7.04% of initial interest is transient and 40.20% is sustained, adding up to 47.24%.]({{ '/assets/images/movie-staying-power/decay_components.png' | relative_url }})]({{ '/assets/images/movie-staying-power/decay_components.png' | relative_url }})

<div class="decay-figure decay-model" data-decay-demo hidden>
  <div class="relevance-title">Two kinds of attention, one curve</div>
  <div class="relevance-note">Move through the weeks to see how much each component contributes to the total.</div>
  <div class="decay-tools">
    <strong>Share of initial attention</strong>
    <label>Weeks shown <select data-demo="weeks"><option selected>13</option><option>26</option><option>52</option><option>104</option></select></label>
    <button type="button" data-demo="reset">Reset</button>
  </div>
  <div class="decay-panels" data-demo="chart"></div>
  <label class="decay-time">Weeks since peak <input type="range" data-demo="time" min="0" max="13" value="1"><output data-demo="time-value"></output></label>
  <div class="decay-parameters">
    <label for="decay-demo-weight">Initial transient share (w)<output for="decay-demo-weight" data-demo="weight-value"></output>
      <input id="decay-demo-weight" type="range" data-demo="weight" min="0" max="1" step="0.01" value="0.30">
      <small></small>
    </label>
    <label for="decay-demo-rate">Exponential rate (λ)<output for="decay-demo-rate" data-demo="rate-value"></output>
      <input id="decay-demo-rate" type="range" data-demo="rate" min="0.01" max="2" step="0.01" value="1.45">
      <small></small>
    </label>
    <label for="decay-demo-exponent">Power-law exponent (k)<output for="decay-demo-exponent" data-demo="exponent-value"></output>
      <input id="decay-demo-exponent" type="range" data-demo="exponent" min="0.05" max="2" step="0.01" value="0.80">
      <small></small>
    </label>
  </div>
  <span class="figure-credit"><span>Illustrative decay model</span><strong>stanichor.net · Dec 2026</strong></span>
</div>
<script src="{{ '/assets/js/chart-data.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/movie-decay-demo.js' | relative_url }}?v=3" defer></script>

What's nice about this model is that it allows us to distinguish between two senses in which a movie might have staying power. A movie might be unusually successful at remaining a topic of conversation in the days following its release, yet be unremarkable in the extent to which people remember it a decade later (low $\lambda$, high $k$), or vice versa.

</div>
</details>

When investigating the staying power of a movie, then, we might care about both of these parameters: how quickly the initial hype dies down and how quickly the movie fades from public consciousness. First, let's look at how $\lambda$ has changed over time.

<link rel="stylesheet" href="{{ '/assets/css/country-relevance.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/movie-decay-by-year.css' | relative_url }}">
<script type="application/json" id="movie-decay-by-year">{{ site.data.movie_decay_by_year | jsonify }}</script>
<script defer src="{{ '/assets/js/movie-decay-by-year.js' | relative_url }}"></script>

[![Across 206 movies, the fitted decay rate falls from 0.558 in 2004 to 0.301 in 2024. At those rates, half the initial hype remains after 1.24 weeks and 2.30 weeks, respectively.]({{ '/assets/images/movie-staying-power/lambda_by_year.png' | relative_url }})]({{ '/assets/images/movie-staying-power/lambda_by_year.png' | relative_url }})

So, there's *very* strong evidence of a negative slope in $\lambda$ over time. Looking at the line of best fit, we go from a value of 0.558 in 2004 to a value of 0.301 in 2024. That corresponds to a half-life for transient attention of about 1.24 weeks in 2004 and 2.30 weeks in 2024. That is, a movie's hype is now more spread out over time.

Now, let's look at how $k$ has changed over time.

[![The fitted power-law exponent rises from 0.618 in 2004 to 0.796 in 2024. Sustained attention falls to 25% of its initial level after 8.43 weeks for the 2004 curve and 4.71 weeks for the 2024 curve.]({{ '/assets/images/movie-staying-power/k_by_year.png' | relative_url }})]({{ '/assets/images/movie-staying-power/k_by_year.png' | relative_url }})

So, there's *very* strong evidence of a positive slope in $k$ over time. Looking at the line of best fit, we go from a value of 0.62 in 2004 to a value of 0.80 in 2024. In 2004, it took about 8.43 weeks for sustained attention to fall to a quarter of its initial level. In 2024, it took just 4.71 weeks. While a movie's initial hype may last longer nowadays, its sustained attention fades more quickly.

There's something we're missing, though. While we've looked at how quickly interest in a movie decays, we haven't looked at how high interest peaks in the first place. What does that look like?

<link rel="stylesheet" href="{{ '/assets/css/movie-peak-rank.css' | relative_url }}">
<script type="application/json" id="movie-peak-rank" data-log="{{ '/assets/images/movie-staying-power/peak_rank_log.png' | relative_url }}">{{ site.data.movie_peak_rank | jsonify }}</script>
<script defer src="{{ '/assets/js/movie-peak-rank.js' | relative_url }}"></script>

[![206 movies ranked by peak weekly search interest, from Despicable Me 3 at 1× to Avengers: Endgame at 106.4×. Toy Story 3 sits near the middle at 16×.]({{ '/assets/images/movie-staying-power/peak_rank_linear.png' | relative_url }})]({{ '/assets/images/movie-staying-power/peak_rank_linear.png' | relative_url }})

The movie with the highest peak (*Avengers: Endgame* (2019)) received 106 times as much relative search interest at its peak as the movie with the lowest peak (*Despicable Me 3* (2017)) did at its peak[^calibration].

Peak interest is positively correlated with the power-law exponent (meaning that movies with higher peaks also tend to lose sustained attention more rapidly), but it isn't appreciably correlated with the exponential decay rate.

<script type="application/json" id="movie-peak-decay">{{ site.data.movie_peak_decay | jsonify }}</script>
<script defer src="{{ '/assets/js/movie-peak-decay.js' | relative_url }}"></script>

[![Among 206 movies, log peak interest correlates with faster decay of sustained attention (posterior r = 0.30, 90% credible interval 0.25 to 0.35) and has little relationship with hype decay (r = 0.04, interval −0.05 to 0.12).]({{ '/assets/images/movie-staying-power/peak_decay.png' | relative_url }})]({{ '/assets/images/movie-staying-power/peak_decay.png' | relative_url }})

At the same time, more recent movies tend to have higher peaks. We might wonder, then, whether the relationship between release year and the power-law exponent can be partly explained by the height of these peaks.

To investigate this, let's use Bayesian model averaging[^bma] to see how well release year, peak interest, and the exponential decay rate predict $k$.

<link rel="stylesheet" href="{{ '/assets/css/movie-bma.css' | relative_url }}">
<script type="application/json" id="movie-bma">{{ site.data.movie_bma | jsonify }}</script>
<script defer src="{{ '/assets/js/movie-bma.js' | relative_url }}"></script>

[![Release year and peak interest have inclusion probabilities of 98.5% and 97.9% for sustained attention decay. The model with those two predictors alone has 92.07% posterior probability.]({{ '/assets/images/movie-staying-power/k_bma_overview.png' | relative_url }})]({{ '/assets/images/movie-staying-power/k_bma_overview.png' | relative_url }})

The effect of release year ends up being slightly weaker, but release year and log peak still end up being about as important as each other in predicting $k$. In other words, more recent movies and movies with higher peaks tend to lose sustained attention more rapidly, even after accounting for the relationship between the two. The exponential decay rate—how quickly the initial hype dies down—doesn't seem to tell us much about how quickly sustained attention fades.

Of course, there's another big potential factor we're missing: how much people like the movie. We might expect movies that people dislike to fade from public consciousness quickly, while movies that people like continue to be discussed, rewatched, referenced, and so on. So, let's see if IMDb ratings (adjusted for recency bias[^recency-bias]) predict anything.

Another thing that might matter is a movie's budget[^budgets]. Movies with bigger budgets tend to have more money behind their promotion. We might expect this to affect how long the initial hype lasts while having little to no effect on how quickly sustained attention fades (except, perhaps, insofar as a bigger budget makes for a better movie). Let's also look at which factors predict the exponential decay rate while we're at it.

[![Higher IMDb ratings predict slower long-term decay. Later releases predict slower hype decay and faster long-term decay. Budget has 82.8% inclusion probability for hype decay and 9.2% for long-term decay.]({{ '/assets/images/movie-staying-power/k_and_lambda_bma.png' | relative_url }})]({{ '/assets/images/movie-staying-power/k_and_lambda_bma.png' | relative_url }})

And so, now we have some idea of what predicts how quickly a movie's hype dies down and what predicts its staying power. If you want to make a movie with long-lasting hype, make a recent, cheap movie that doesn't attract too much attention at its peak. You don't even need to worry much about whether it's actually *good*.

On the other hand, if you're in it for the long haul, if you want to make a movie that fades as slowly as possible from public consciousness, then a big budget and long-lasting hype aren't what you should be aiming for. What you need to do is grab a time machine and make an old movie that's well-liked but didn't get all that much attention when it came out. In other words, a cult classic.

## Appendix

### Explore the movie curves

Here you can compare the fitted curves of any two movies in the sample. Switch to *By component* to see how much of each movie's staying power is attributable to transient and sustained attention. You can also display the weekly Google Trends data alongside the fitted curves.

<div class="curve-explorer" data-movie-explorer data-src="{{ '/assets/data/movie-staying-power/catalog.json' | relative_url }}?v=2">
  <div data-role="controls" hidden>
    <div class="curve-heading">
      <strong data-role="title">How quickly does attention fade?</strong>
      <div class="curve-switch" role="group" aria-label="Chart layout" data-role="layout">
        <button type="button" value="combined" aria-pressed="true">Combined</button>
        <button type="button" value="components" aria-pressed="false">By component</button>
      </div>
    </div>
    <div class="curve-note" data-role="note"></div>
    <div class="curve-movies">
      <div><button type="button" class="curve-film" aria-pressed="true" aria-label="Show first movie"></button><select data-role="movie" aria-label="Movie"></select></div>
      <div><button type="button" class="curve-film" aria-pressed="true" aria-label="Show comparison movie"></button><select data-role="compare" aria-label="Compare with"></select></div>
    </div>
    <div class="curve-tools">
      <div class="curve-switch" role="group" aria-label="Vertical scale" data-role="scale">
        <button type="button" value="linear" aria-pressed="true">Linear</button>
        <button type="button" value="log" aria-pressed="false">Logarithmic</button>
      </div>
      <div class="curve-switch" role="group" aria-label="Peak normalization" data-role="units">
        <button type="button" value="own" aria-pressed="true">Own peak</button>
        <button type="button" value="shared" aria-pressed="false">Shared scale</button>
      </div>
      <label>Weeks shown <select data-role="limit"><option>13</option><option>26</option><option>52</option><option selected>104</option><option>208</option><option value="all">All</option></select></label>
    </div>
  </div>
  <div class="curve-note" data-role="status" role="status">Enable JavaScript to select and compare movies.</div>
  <button type="button" data-role="retry" hidden>Try again</button>
  <div data-role="results" hidden>
    <div class="curve-legend" data-role="legend" role="group" aria-label="Visible series"></div>
    <div class="curve-plots" data-role="chart"></div>
    <label class="curve-time">Weeks since peak <input type="range" aria-label="Weeks since peak" data-role="time" min="0" max="104" value="26"><output data-role="week"></output></label>
    <details class="curve-stats" data-role="stats" open>
      <summary>Model parameters and 90% credible intervals</summary>
      <div data-role="parameters"></div>
    </details>
    <div class="curve-source"><span>Google Trends · U.S. web searches · Posterior medians</span><strong>stanichor.net · Dec 2026</strong></div>
  </div>
  <div data-role="fallback">
    <img src="{{ '/assets/images/movie-staying-power/frozen-explorer.png' | relative_url }}?v=2" alt="Frozen’s fitted attention drops sharply in the first few weeks. The exponential component fades toward zero while the power-law component sustains a long tail.">
  </div>
</div>
<script src="{{ '/assets/js/movie-staying-power.js' | relative_url }}?v=3" defer></script>

### Are Movies Losing Their Staying Power? 2: Electric Boogaloo

After looking at many charts and numbers, I've come to suspect that sequels have higher-than-average $k$ values. That is, their sustained attention fades more quickly. But sequels are also released later than their originals (shockingly), and more recent movies tend to have higher $k$ values. Does that explain the difference? No.

<link rel="stylesheet" href="{{ '/assets/css/movie-sequels.css' | relative_url }}">
<script type="application/json" id="movie-sequels" data-unadjusted="{{ '/assets/images/movie-staying-power/original_sequel_pairs_unadjusted.png' | relative_url }}">{{ site.data.movie_sequels | jsonify }}</script>
<script defer src="{{ '/assets/js/movie-sequels.js' | relative_url }}"></script>

[![After adjustment, 19 of 25 first sequels have longer-lasting hype and faster loss of sustained attention than their originals. Both components fade faster in five sequels. Only The Dark Knight has shorter-lived hype and slower loss of sustained attention.]({{ '/assets/images/movie-staying-power/original_sequel_pairs.png' | relative_url }})]({{ '/assets/images/movie-staying-power/original_sequel_pairs.png' | relative_url }})

After adjusting for release year, peak interest, IMDb rating, and movie budget, sequels tend to have lower $\lambda$ values and higher $k$ values than their originals. If the original movie had median $\lambda$ and $k$ values, we'd expect its sequel to have a $\lambda$ value in the 24th percentile and a $k$ value in the 96th percentile. That corresponds to an increase in the half-life of transient attention from 1.7 weeks to 3.1 weeks. On the other hand, if both movies started off with equal amounts of sustained attention, after three months the sequel would have about half as much sustained attention remaining as the original. After a year, only a third as much.

[![For an original with median decay rates, the adjusted sequel estimate increases the half-life of hype from 1.7 to 3.1 weeks. Sustained attention falls to 15.1% for the original and 7.5% for the sequel after 13 weeks, then 5.8% and 2.0% after 52 weeks.]({{ '/assets/images/movie-staying-power/original_sequel_curves.png' | relative_url }})]({{ '/assets/images/movie-staying-power/original_sequel_curves.png' | relative_url }})

I can kind of see why studios like producing sequels so much. Presumably, sequels are more of an 'event': the buzz around them lasts longer, and I'd guess that this translates into ticket sales. Producing sequels is a relatively safe bet. But something is lost in the process. Sequels don't have the staying power of their originals, which is worrying given the trend towards producing more and more sequels.

I worry that movie culture will be TikTok-ified. You can spend hours and hours on TikTok, and when someone asks you to recall any of the videos you watched, your mind is blank. I worry something similar will happen with movies. A movie will come out, we'll spend a few weeks talking about it, and then we'll forget about it. And we'll repeat the cycle. We'll spend more and more time talking about each movie when it comes out, but when someone asks us a decade later to recall a movie that we really enjoyed or that had an impact on us, our minds will be blank.

[^memory]: Communicative memory, in the Assmanns' taxonomy, is memory grounded in lived experience and maintained through everyday social interactions, while cultural memory is preserved over longer periods through texts, rituals, monuments, and institutional practices. The correspondence between these two forms of memory and our two components of attention is a loose analogy. Communicative memory, as originally conceived, can span several generations, rather than merely the weeks or months we're concerned with here.

[^recency-bias]: IMDb ratings tend to be temporarily inflated for recently released movies, possibly because people predisposed to liking a movie tend to see and rate it before other people do. Emil Kirkegaard investigates this phenomenon using longitudinal IMDb data [here](https://emilkirkegaard.dk/en/2026/03/recency-bias-in-imdb-ratings/). I've adjusted the ratings to account for this effect. For movies less than eight years old, I subtracted the estimated rating inflation for their age, leaving older movies’ ratings unchanged.

[^tv-shows]: TV shows are messier to deal with than movies for the purposes of this analysis. They often run for several years, with renewed peaks in interest whenever a new season is released. Movies, on the other hand, typically have a single major release, making them better suited to this kind of analysis.

[^well-actually]: Well, actually, four films were excluded: The Polar Express (2004) and The Grinch (2018), because their recurring Christmas spikes in interest would require separate seasonal modeling; Beauty and the Beast (2017), because its Google Trends topic anomalously returned zeros around its theatrical release, with interest peaking before release; and Sherlock Holmes: A Game of Shadows (2011), because its topic returned only zeros throughout the observation window, leaving no usable data for modeling decay.

[^google-trends]: Weekly U.S. Web Search data (all categories) were collected from Google Trends on November 30–December 1, 2026, using film-specific topics disambiguated by title and release year, with overlapping exports linked to a common scale. Weeks with "0", "<1", or missing readings were treated as unobserved. Time was measured in weeks since each film’s recorded peak search interest (pre-release observations were excluded).

[^model-differences]: Our parameterization differs slightly from that of Igarashi et al. We've constrained the two components' initial weights to sum to one and shifted the power-law term by one unit so that it is defined at $t=0$. This gives us $S(0)=1$, allowing us to interpret $S(t)$ as attention relative to its initial level. The curve's overall level is estimated freely; it isn't forced through the observed peak.

[^fitting-procedure]: The curves were fitted jointly using a Bayesian hierarchical model, with Student-t errors in log interest and an AR(1) process allowing fluctuations in neighboring weeks to be correlated. That last part is actually very important because [temporal analysis is a minefield](https://secondhandcartography.com/2021/12/04/spatial-analysis-is-a-minefield/).

[^calibration]: Because Google Trends rescales each request, I used overlapping comparisons to put the movies on a common scale.

[^bma]: Bayesian model averaging involves averaging over competing regression models, weighting each by its posterior probability. A predictor's inclusion probability is the sum of the posterior probabilities of the models containing it. Coefficients and intervals are conditional on inclusion.

[^budgets]: Budgets are reported production budgets, adjusted to 2024 dollars and entered on a logarithmic scale. They don't directly measure marketing expenditure.
