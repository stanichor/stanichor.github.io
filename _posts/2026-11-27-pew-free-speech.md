---
layout: post
schema_type: Article
seo_description: "Pew survey data show how countries differ in support for free speech in principle and in willingness to allow speech people find offensive."
blurb: "Lots of countries claim to like free speech as much as Americans do. They stop once the free speech gets offensive."
title: "A Pew Survey of Free Speech and Its Limits"
date: 2026-11-27
permalink: /pew-free-speech/
category: measurement
related:
  - /g20-cultures/
  - /values-im/
  - /look-at-items/
---

> The trouble with fighting for human freedom is that one spends most of one's time defending scoundrels.

— H.L. Mencken

There's a [2015 Pew Research report](https://www.pewresearch.org/global/2015/11/18/global-support-for-principle-of-free-expression-but-opposition-to-some-forms-of-speech/) on global support for free expression and other democratic principles. The results are interesting, but it would be nice to have a single score by which we could rank countries rather than having to look at 14 different items. The natural way to do this is to construct an index (which [Pew does](https://www.pewresearch.org/global/2015/11/18/appendix-a-3/) using eight of the items). But I [don't much like indices](/ses/), so I turn to one of my favorite tools: factor analysis. Parallel analysis suggests that there isn't a single factor underlying the items, but two:

<figure style="margin: 1.5rem 0; text-align: center;">
  <a href="/assets/images/pew-free-speech/factor_structure.svg"><img src="/assets/images/pew-free-speech/factor_structure.svg" alt="Support for democratic freedoms and tolerance of controversial expression correlate 0.45. Offensive speech loads most strongly on tolerance. Religious freedom is excluded." style="display: block; max-width: 100%; height: auto; margin: 0 auto;" loading="lazy"></a>
</figure>

It's actually a very interesting decomposition. *Support for Democratic Freedoms* captures support for broad democratic principles (e.g., free speech, a free press, equal rights for women), but *Tolerance of Controversial Expressions* is arguably the better measure of support for free speech. Rather than asking people to endorse [applause lights](https://www.lesswrong.com/posts/dLbkrPu5STNCBLRjr/applause-lights), it asks whether people are willing to extend the principle to speech they might find offensive, objectionable, or dangerous (e.g., speech offensive to minorities or one's religion, sexually explicit speech, calls for violent protests). It looks at cases where there's a tradeoff to be made, rather than cases where [everybody knows](https://www.lesswrong.com/posts/BNfL58ijGawgpkh9b/everybody-knows) that the principle is Good.

When we plot each country's scores on the two factors, some interesting patterns emerge.

<figure style="margin: 1.5rem 0; text-align: center;">
  <a href="/assets/images/pew-free-speech/factor_scores_cartesian.png"><img src="/assets/images/pew-free-speech/factor_scores_cartesian.png" alt="Scatterplot of 37 countries by support for democratic freedoms and tolerance of controversial expressions. The United States is highest on tolerance, while Lebanon scores high on democratic freedoms and lowest on tolerance." style="display: block; max-width: 100%; height: auto; margin: 0 auto;" loading="lazy"></a>
</figure>

While the United States scores near the top on *Support for Democratic Freedoms* (along with Spain, Argentina, Chile, Germany, and Lebanon), it's the clear leader on *Tolerance of Controversial Expressions*. For Americans, free speech is more than just a platitude.

We also have an interesting outlier in Lebanon. Despite scoring very highly on *Support for Democratic Freedoms*, it has the lowest score on *Tolerance of Controversial Expressions*. And this in a country where 86% of respondents consider religious freedom very important. What gives? A clue lies in the specific items on which Lebanon scores particularly low:

- Speech offensive to minority groups: 1% support
- Speech offensive to one's religion or beliefs: 1% support
- Calls for violent protests: 6% support

Fun fact: Did you know that the last time Lebanon conducted a census was in 1932? There hasn't been another census since, very much on purpose. The results of that census formed the basis of a system in which political power is distributed among religious communities. That system persists to this day. Under the [National Pact](https://en.wikipedia.org/wiki/National_Pact) of 1943, certain government positions are reserved for members of particular religious communities: the president must be a Maronite Christian, the prime minister a Sunni Muslim, and the speaker of parliament a Shia Muslim.

[Lebanon's civil war](https://en.wikipedia.org/wiki/Lebanese_Civil_War) ended in 1990 following the signing of the [Taif Agreement](https://en.wikipedia.org/wiki/Taif_Agreement) in 1989, which, among other things, changed the ratio of Christians to Muslims in parliament from 6:5 to 1:1 and weakened the powers of the president.

All of this is to say that religion is a particularly touchy subject in Lebanon. When Pew conducted its survey, the civil war had ended only 25 years earlier, and many of the respondents would have lived through it. Given this history, it's not hard to see why Lebanese respondents might support free speech in the abstract while objecting to forms of speech they see as threatening the peace between religious communities.

This interpretation gains some plausibility when we look at the other items. While only 1% of Lebanese respondents would allow speech offensive to their religious beliefs, 34% would allow sexually explicit speech (which also loads on *Tolerance of Controversial Expressions*), and a remarkable 98% would allow people to publicly criticize government policies. The Lebanese are not uniformly intolerant of controversial speech; rather, they're particularly intolerant of certain kinds of it.

And this is what makes the two-factor solution so informative. Had we summarized all 14 items using a single factor, Lebanon would have looked considerably less remarkable.

<figure style="margin: 1.5rem 0; text-align: center;">
  <a href="/assets/images/pew-free-speech/one_factor_country_scores.png"><img src="/assets/images/pew-free-speech/one_factor_country_scores.png" alt="One-factor scores for 37 countries, ranked from Spain at the top to Burkina Faso at the bottom; Lebanon ranks sixth." style="display: block; max-width: 100%; height: auto; margin: 0 auto;" loading="lazy"></a>
</figure>

In fact, Lebanon scores quite highly on the single factor. But the single-factor solution obscures much of the variation that the two-factor solution reveals.

Beyond the particular case of Lebanon, the two-factor solution highlights an important point: when investigating how much people support a principle, we shouldn't just ask whether they endorse it. We should also ask what they're willing to tolerate in the name of that principle.
