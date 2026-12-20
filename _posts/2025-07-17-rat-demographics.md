---
layout: post
schema_type: Article
seo_description: "Compare gender, race, religion, education and politics across surveys of LessWrong readers, SSC and ACX readers, and effective altruists."
blurb: "How do LessWrong readers, SSC/ACX readers, and effective altruists differ demographically? I plot the survey results going back as far as I could find them."
title: "Rationalist(-Adjacent) Demographics"
date: 2025-07-17
last_modified_at: 2026-12-20
permalink: /rat-demographics/
redirect_from:
  - /rat-demos/
category: rationalism-ea
research:
  repository: https://github.com/stanichor/rat-demographics
  revision: 5c7c4d21ffc3e574aadf724c5cdcabb34cd1fed0
  data: _data
  results: results
related:
  - /ea-left-wing/
  - /rat-personality/
  - /rat-iq/
---

<link rel="stylesheet" href="{{ '/assets/css/rat-demographics.css' | relative_url }}">

I’m using “LessWrong”, “SSC/ACX”, and “EA” as shorthand for the people who took their respective surveys. How much of the variation from year to year is due to changes in who takes the survey is anyone’s guess.

<nav class="survey-index" id="table-of-contents" aria-label="Table of contents">
{% assign topics = "Gender,Race,Religion,Education,Politics" | split: "," %}
{% for topic in topics %}
  <div>
    <a href="#{{ topic | downcase }}">{{ topic }}</a>
    <a href="#summary{% unless forloop.first %}-{{ forloop.index0 }}{% endunless %}" aria-label="{{ topic }} summary">Summary <span aria-hidden="true">↘</span></a>
  </div>
{% endfor %}
</nav>

## Gender

<script defer src="{{ '/assets/js/chart-data.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/rat-demographics.js' | relative_url }}"></script>

<div id="gender-surveys" markdown="1">

### LessWrong

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/lesswrong-gender.png" class="survey-fallback" alt="Cis men account for roughly three-quarters to nearly nine-tenths of LessWrong respondents, with the highest shares in the earliest surveys.">
    </figure>
</div>

### Slate Star Codex / Astral Codex Ten

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ssc-acx-gender.png" class="survey-fallback" alt="From 2017 to 2026, about 85% of SSC/ACX respondents were cis men and 9–11% were cis women.">
    </figure>
</div>

### Effective Altruism

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ea-gender.png" class="survey-fallback" alt="Men make up about 70% to 75% of EA respondents. The share of women rises toward 30% before dipping in the last survey.">
    </figure>
</div>

{% include rat-survey-sources.html topic="gender" %}
</div>

### Summary

Roughly 80% of LessWrong survey respondents are cis men, 7–10% cis women, 5% trans women, and 1% trans men. The proportion of trans women has roughly quadrupled since 2012, when there were more than six cis women for every trans woman.

The gender composition of SSC/ACX has barely changed since 2017. Roughly 85% of respondents are cis men, 10% cis women, 2% trans women, and 0.5% trans men.

In recent EA surveys, ~70% of respondents have been men and ~27% women. The proportion of women is up slightly from 23.5% in 2014.

All three communities are overwhelmingly male, though women are more than twice as well represented in EA as in either LessWrong or SSC/ACX. In 2024, women made up almost exactly the same proportion of LessWrong and ACX survey respondents (11.7% and 12.4%, respectively). But of those women, 44% on LessWrong were trans, compared with 16% on ACX.


## Race

<div id="race-surveys" markdown="1">

### LessWrong

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/lesswrong-race.png" class="survey-fallback" alt="The share of LessWrong respondents identifying as white falls from over 90% to just under 80%. The Asian share rises.">
    </figure>
</div>

### Slate Star Codex / Astral Codex Ten

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ssc-acx-race.png" class="survey-fallback" alt="From 2017 to 2026 about 87% of SSC/ACX respondents were White and 6% Asian. The separate 2014 sample excluded LessWrong readers.">
    </figure>
</div>

### Effective Altruism

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ea-race.png" class="survey-fallback" alt="The White share of EA respondents fell from 87% in 2017 to 78% in 2018 and rebounded to 87% in 2019. Since 2020, 75–76% have selected White alone.">
    </figure>
</div>

{% include rat-survey-sources.html topic="race" %}
</div>

### Summary

In 2009, 94% of LessWrong survey respondents were White. That figure fell to 85.5% in 2012 and 79% in 2024. Over the same 15 years, the Asian share more than doubled, from 4% to 8.5%.[^cs-phd] In 2024, ~4% of respondents were Hispanic, 2.6% Middle Eastern, and 1.5% Black.

The racial composition of SSC/ACX has barely budged since 2017. Roughly 87% of respondents are White, 6% Asian (split fairly evenly between East Asians and Indians), 2% Hispanic, 1% Middle Eastern, and 0.5% Black.

In the 2024 EA survey, 75% of respondents were White, 10% Asian, 5% multiracial, 3.5% Hispanic, and 2.5% Black. Much of the apparent drop in the White share between 2019 and 2020 is a result of how multiracial respondents were counted. In 2020, ~83% selected White, but only 76% selected White *and nothing else*.

All three communities are predominantly White, with Asians constituting the largest racial minority in each. In most surveys, less than 1% of respondents were Black. The highest proportion recorded in any of the three communities was 2.5%, in the 2024 EA survey. SSC/ACX has the highest proportion of White respondents and EA the lowest, though the surveys differ in how they count people who identify with more than one group.


## Religion

<div id="religion-surveys" markdown="1">

### LessWrong
{: #lesswrong-2}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/lesswrong-religion.png" class="survey-fallback" alt="The share of LessWrong respondents who are atheist and not spiritual falls from about 82% to 64%.">
    </figure>
</div>

### Slate Star Codex / Astral Codex Ten
{: #slate-star-codex--astral-codex-ten-2}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ssc-acx-religion.png" class="survey-fallback" alt="From 2017 to 2026, the share of nonspiritual atheists fell from 56% to 49% and the agnostic share rose from 16% to 20%.">
    </figure>
</div>

### Effective Altruism
{: #effective-altruism-2}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ea-religion.png" class="survey-fallback" alt="Around four in five EA respondents identify as atheist, agnostic or nonreligious. The 2019 survey allowed multiple affiliations.">
    </figure>
</div>

{% include rat-survey-sources.html topic="religion" %}
</div>

### Summary

LessWrong is ~75–80% atheist, ~10–15% agnostic, and ~5–10% theist. While LessWrong has gotten somewhat less atheist since 2009, the more striking change is how many of its atheists consider themselves spiritual. In 2009, only 4% did. In 2024, 17% did.

Roughly 60% of SSC/ACX respondents are atheists, 20% agnostics, and 20% theists. The proportion of atheists has declined slightly, from 64% in 2017 to 58% in 2026.

In 2022, 80% of EA survey respondents were nonreligious, down from 87% in 2015. Of the remaining 20%, roughly half were Christian. Buddhism and Judaism were the next most common religions, each accounting for ~3% of respondents.

All three communities are overwhelmingly irreligious. Even on SSC/ACX, the most religious of the three, atheists outnumber theists roughly three to one. The proportion of LessWrong respondents who identify as *atheist* is about as high as the proportion of EAs who identify as *nonreligious*.


## Education

<div id="education-surveys" markdown="1">

### LessWrong
{: #lesswrong-3}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/lesswrong-education.png" class="survey-fallback" alt="The share of LessWrong respondents without a bachelor’s degree falls from about 39% to 30%. Doctoral or professional degrees rise from about 8% to 12%.">
    </figure>
</div>

### Slate Star Codex / Astral Codex Ten
{: #slate-star-codex--astral-codex-ten-3}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ssc-acx-education.png" class="survey-fallback" alt="From 2014 to 2026, the share of SSC/ACX respondents with a master’s rose from 19% to 28% and the share with a PhD or professional degree from 14% to 23%.">
    </figure>
</div>

{% include rat-survey-sources.html topic="education" %}
</div>

### Summary

Roughly 70% of LessWrong survey respondents have at least a bachelor's degree, 30% have a graduate or professional degree, and 12% have a PhD or professional degree. In 2011, those figures were 61%, 24%, and 8%, respectively.

Among ACX respondents, the corresponding figures in 2026 were 87%, 51%, and 23%. The proportion with a graduate or professional degree has risen in every survey since 2017, when it was 38%. There are now more ACX survey respondents with PhDs than without bachelor's degrees.

I couldn't find enough comparable data on educational attainment for EA.

Both LessWrong and SSC/ACX are highly educated, though the difference between the two is substantial. In 2024, LessWrong respondents were twice as likely as ACX respondents to lack a bachelor's degree. ACX respondents were nearly twice as likely to have a PhD or professional degree. I'd be interested in seeing how much of that difference survives controlling for age.


## Politics

<div id="politics-surveys" markdown="1">

### LessWrong
{: #lesswrong-4}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/lesswrong-politics.png" class="survey-fallback" alt="Libertarians led on LessWrong in 2009, social democrats in 2014 and 2016, and liberals in 2023 and 2024.">
    </figure>
</div>

### Slate Star Codex / Astral Codex Ten
{: #slate-star-codex--astral-codex-ten-4}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ssc-acx-politics.png" class="survey-fallback" alt="In 2017, social democrats narrowly outnumbered liberals. By 2026, 40% of ACX respondents identified as liberal, 28% as social democratic and 18% as libertarian.">
    </figure>
</div>

### Effective Altruism
{: #effective-altruism-3}

<div style="text-align: center;">
    <figure>
        <img src="/assets/images/rat-demographics/ea-politics-survey.png" class="survey-fallback" alt="Center-left overtook left among EA respondents between 2015 and 2017. In 2024, 44% identified as center-left and 26% as left.">
    </figure>
</div>

{% include rat-survey-sources.html topic="politics" %}
</div>

### Summary

In 2009, libertarians were the largest political group on LessWrong (45%). Only 12% of respondents identified as socialists. By 2013, that figure had risen to 31%. In 2014, the survey changed “Socialist” to “Social democratic” and kept the description the same. Social democrats were the largest group that year and again in 2016 (~40% both times). By 2024, even adding the socialists and social democrats together only gets you to 21%. Liberals took the lead in 2023 and 2024 (~35%). Meanwhile, conservatives have consistently accounted for ~2–6% of respondents.

In the 2026 ACX survey, ~40% of respondents were liberals, 28% social democrats, 18% libertarians, and 10% conservatives. In 2019, neoreactionaries and members of the alt-right together outnumbered conservatives. By 2026, conservatives outnumbered the two combined by more than three to one.

Roughly three-quarters of EA respondents identify as left or center-left, ~10% as centrist, ~7% as libertarian, ~3% as center-right, and ~1% as right-wing. In 2015, more EAs identified as left than as center-left. By 2024, 44% identified as center-left and only 26% as left.

All three communities lean left, though EA considerably more so than the other two. One of the more striking differences is the prevalence of libertarianism. In 2024, roughly one in four LessWrong respondents, one in five ACX respondents, and one in fourteen EA respondents identified as libertarian. Even on ACX, where conservatives are most common, libertarians outnumber them roughly two to one.

[^cs-phd]: In his [2024 survey results](https://www.lesswrong.com/posts/gpZBWNFxymsqnPB92/2024-unofficial-lesswrong-survey-results), Screwtape writes that LessWrong “continues to demographically look vaguely like a Computer Science PhD program for obvious demographic reasons.” I think “vaguely” is doing a lot of work here. According to the [2024 Taulbee Survey](https://datavisualization.cra.org/TaulbeeSurvey/CRA_Taulbee_Survey_Report_2024.html), 30% of students enrolled in US computer science PhD programs are Asian, *even excluding international students*. Restricting the [public LessWrong survey data](https://docs.google.com/spreadsheets/d/1CFb8ziWjiO8MwsAE1XWCdMofkkZng7fYYKaLKbhQQbI) to American respondents, I get 10%.
