---
layout: post
schema_type: [Article, ScholarlyArticle]
seo_description: "A ranking of 197 countries by the attention they receive across 112 Wikipedia editions and Google Trends, with maps of regional interests."
blurb: "Also, the best map of the world regions you'll ever see."
title: "Which Countries Do People Care About?"
date: 2026-12-15
last_modified_at: 2026-12-16
permalink: /country-relevance/
category: measurement
mathjax: true
research:
  repository: https://github.com/stanichor/country-relevance
  revision: a688ac147d943ecd700907d31edf03e5e4100564
  data: data
  results: results
related:
  - /g20-cultures/
  - /state-rankings/
  - /factor-analyses/
---

Which countries are the most relevant? What I mean is: which countries do people actually *care* about? Obviously, it's <span id="reader-country">your country</span>. But after that? We need some objective way to measure this.

<script defer src="{{ '/assets/js/country-relevance/country.js' | relative_url }}"></script>

[Someone on Twitter suggested measuring relevance by counting the links to each country's page on English Wikipedia](https://x.com/Contrainer/status/2131874432897695794). But there are obvious problems with this. For one, it's awfully Anglocentric: I found 111 other Wikipedias with articles on all 197 countries I looked at. And Wikipedia links measure what a particular subset of [nerds]({{ '/nerd/' | relative_url }}) thinks is important enough to write down. What do normal people actually care about?

We could also look at how many pageviews each country's Wikipedia page gets. But the kind of person who browses Wikipedia is [still kind of nerdy]({{ '/npas-quiz/' | relative_url }}). What about everyone else?

Another potential source is Google Trends. We can use it to see which countries people in each country search for. So, which of these metrics should we use? My answer: why pick just one? Why not use *all* of them? So, that's exactly what I did: I collected all the data.

<link rel="stylesheet" href="{{ '/assets/css/movie-staying-power.css' | relative_url }}?v=4">

<details class="movie-math" markdown="1">
<summary>Details of the Data Collected</summary>
<div class="movie-math-body" markdown="1">

**[Wikipedia links](https://linkcount.toolforge.org/).** For each of 197 countries, I counted how many other pages on each of the 112 Wikipedias linked to its article in December 2026. If an article links to the United States ten times, it counts once. If it links to both “United States” and “USA,” it still counts once. Links in navigation boxes count too.

**[Wikipedia pageviews](https://pageviews.wmcloud.org/).** For those same articles, I took the median number of monthly pageviews from December 2021 through November 2026, including views through redirects. I used Wikimedia’s figures for human readers and dropped November 2025 because of [a spike in bot traffic](https://wikitech.wikimedia.org/wiki/Data_Platform/Data_Lake/Data_Issues/2026-06-10_Nov_2025_spike_in_bot_traffic).

**[Google Trends](https://trends.google.com/trends/explore).** For each country, I estimated how often people there searched Google for each of the 197 countries (including their own) over the same five years. I used Google’s country topics so that searches for “Japan” and “Japão,” for example, would count toward the same country.

Google Trends lets you compare five topics at a time. Of all the searches in Brazil for the US, Russia, Germany, the UK and France, 18% were for France and 6% were for the UK. Swap out the first three countries for India, Japan and China, and those figures go up to 24% and 8%. Either way, Brazilians searched for France three times as often as they searched for the UK.

I used 80 overlapping groups of five to put all these ratios on a common scale within each country. I gave less weight to comparisons involving tiny percentages, since rounding 1.5% up to 2% makes a lot more difference than rounding 19.5% up to 20%. I kept the 188 countries where I could estimate search interest in at least 100 of the 197 countries. That still left 1,094 missing estimates out of 37,036. I filled each in with the average log search interest in the other countries for that search origin.

</div>
</details>

That leaves us with 412 data sources: 112 Wikipedia incoming-link datasets, 112 Wikipedia pageview datasets, and 188 Google Trends datasets.

But how do we combine them? For each overarching source type (Wikipedia incoming links, Wikipedia pageviews, and Google Trends), I transformed the data[^transformations] and ran a factor analysis.

However, I couldn't simply load everything onto a single factor. Some sources are more strongly correlated with one another than a one-factor model would predict. For example, Arabic and Moroccan Arabic Wikipedia. Presumably, the two have more in common than just their interest in generally relevant countries. So I also had to model these source-specific factors alongside the general factor. The resulting factor structure looks like this:

<div class="movie-math country-factors" markdown="1">

<details class="movie-math" markdown="1">
<summary>Wikipedia links</summary>

| Factor | Loadings (≥ 0.30 before rounding in bold) |
| --- | --- |
| **S2** · South Asia | Tamil (**0.59**), Hindi (**0.49**), Malayalam (**0.48**), Western Punjabi (**0.46**), Bangla (**0.43**), Sindhi (**0.39**), Urdu (**0.38**), Burmese (**0.37**), Central Bikol (**0.33**), Kyrgyz (0.27), Shan (0.22), Afrikaans (0.20), Simple English (0.17), Icelandic (0.13), Kurdish (0.13), Central Kurdish (0.11), Minangkabau (0.11) |
| **S3** · East Asia | Cantonese (**0.48**), Hakka Chinese (**0.45**), Thai (**0.39**), Mindong (**0.37**), Chinese (**0.37**), Shan (**0.34**), Burmese (**0.33**), Vietnamese (**0.32**), Japanese (**0.31**), Korean (0.26), Minnan (0.24), Mongolian (0.19) |
| **S4** · Latin America | Asturian (**0.43**), Swahili (**0.33**), Spanish (**0.33**), Breton (0.29), Catalan (0.26), Ladino (0.25), Quechua (0.25), Afrikaans (0.23), Papiamento (0.23), Basque (0.22), Portuguese (0.22), Dutch (0.22), Galician (0.20), Swedish (0.20), French (0.19), Esperanto (0.14), English (0.12), Italian (0.11) |
| **S5** · Belarus and the Baltics | Belarusian (Taraškievica orthography) (**0.34**), Latvian (0.26), Belarusian (0.23), Yakut (0.19), Lithuanian (0.13), Estonian (0.12), Ukrainian (0.09), Cornish (0.08) |
| **S6** · Central Asia and the Caucasus | Kazakh (**0.42**), Bashkir (**0.35**), Kyrgyz (**0.35**), Azerbaijani (**0.33**), Tajik (**0.32**), Mingrelian (**0.30**), Mongolian (0.30), Kurdish (0.25), Chechen (0.25), Russian (0.23), Ossetic (0.23), Central Bikol (0.22), Armenian (0.21), Persian (0.21), Crimean Tatar (0.20), Georgian (0.18), Turkish (0.16), Belarusian (0.15), Hakka Chinese (0.09) |
| **S7** · Middle East | Arabic (**0.48**), Serbo-Croatian (**0.47**), Moroccan Arabic (**0.36**), Central Kurdish (**0.33**), Sindhi (**0.32**), Egyptian Arabic (0.25), Kinyarwanda (0.20), Persian (0.19), South Azerbaijani (0.18), Wu (0.16), Swahili (0.16), Kurdish (0.15), Hebrew (0.14), Bangla (0.13), Tajik (0.13) |
| **S8** · Maritime Southeast Asia | Malay (**0.39**), Minangkabau (**0.38**), Indonesian (**0.37**), Tagalog (0.28), Javanese (0.27), Wu (0.25), Betawi (0.21) |
| **S9** · Regional coverage and nonlinear prominence | Ladino (**0.48**), Sardinian (**0.43**), Venetian (**0.38**), Mingrelian (**0.38**), Dimli (**0.36**), Northern Frisian (**0.35**), Ligurian (**0.32**), Aragonese (0.29), Volapük (0.28), Alemannic (0.26), Papiamento (0.22), Icelandic (0.20), Zeelandic (0.16), Maltese (0.15) |
| **S13** · African editions | Swahili (**0.52**), Afrikaans (**0.33**), Kinyarwanda (**0.31**) |
| **S15** · South Slavic | Serbo-Croatian (**0.30**), Bosnian (0.23), Serbian (0.19), Croatian (0.18), Macedonian (0.16), Slovenian (0.16) |
| **S16** · Continental coverage | Betawi (**0.82**), Gagauz (**0.70**), Mindong (**0.67**), Crimean Tatar (**0.66**), Hakka Chinese (**0.62**), Zeelandic (**0.59**), Kinyarwanda (**0.59**), Cornish (**0.50**), Upper Sorbian (**0.50**), Minangkabau (**0.37**), Ossetic (**0.34**), Ligurian (**0.34**), Swahili (**0.31**), Kyrgyz (0.28), Chechen (0.28), Yakut (0.24), Dimli (0.23), Wu (0.23), Bashkir (0.21), Central Kurdish (0.14), Maltese (0.11) |

</details>

<details class="movie-math" markdown="1">
<summary>Wikipedia pageviews</summary>

| Factor | Loadings (≥ 0.30 before rounding in bold) |
| --- | --- |
| **S1** · Higher-traffic editions, especially Central and Southeast Europe | Slovak (**0.51**), Serbian (**0.50**), Hungarian (**0.50**), Croatian (**0.49**), Polish (**0.49**), Czech (**0.48**), Bulgarian (**0.47**), Greek (**0.46**), Slovenian (**0.46**), Dutch (**0.44**), Lithuanian (**0.44**), Ukrainian (**0.43**), Macedonian (**0.43**), Romanian (**0.42**), Norwegian (**0.42**), Danish (**0.42**), Italian (**0.41**), German (**0.41**), Estonian (**0.41**), Finnish (**0.40**), Latvian (**0.39**), Hebrew (**0.37**), Swedish (**0.37**), Georgian (**0.37**), Serbo-Croatian (**0.36**), Bosnian (**0.35**), Turkish (**0.33**), Catalan (**0.32**), Russian (0.29), Armenian (0.27), French (0.25), Icelandic (0.25), Persian (0.24), Azerbaijani (0.23), English (0.22), Spanish (0.21), Portuguese (0.20), Simple English (0.19), Arabic (0.19), Egyptian Arabic (0.17), Korean (0.16), Chinese (0.15), Maltese (0.15), Japanese (0.13), Malayalam (0.12) |
| **S2** · East and Southeast Asia | Malay (**0.56**), Burmese (**0.55**), Thai (**0.55**), Indonesian (**0.55**), Vietnamese (**0.50**), Tagalog (**0.48**), Chinese (**0.47**), Korean (**0.41**), Cantonese (**0.40**), Japanese (**0.38**), Mongolian (0.30), Wu (0.27), Central Bikol (0.22), Minangkabau (0.18), Tamil (0.15), Betawi (0.15), Bangla (0.14), Hindi (0.13), Javanese (0.13), Kazakh (0.12), English (0.12) |
| **S3** · West and Central Asia and the Gulf | Arabic (**0.48**), Persian (**0.44**), Urdu (**0.40**), Tajik (**0.40**), Central Kurdish (**0.36**), Azerbaijani (**0.33**), Turkish (**0.31**), South Azerbaijani (0.28), Kyrgyz (0.27), Armenian (0.27), Sindhi (0.26), Kazakh (0.26), Kurdish (0.23), Russian (0.21), Hebrew (0.20), Moroccan Arabic (0.19), Chechen (0.19), Georgian (0.16), Bashkir (0.15), Egyptian Arabic (0.15), Western Punjabi (0.15), Bangla (0.13), Malayalam (0.12) |
| **S4** · Former Soviet Union | Belarusian (**0.40**), Belarusian (Taraškievica orthography) (**0.36**), Kyrgyz (0.26), Tajik (0.25), Russian (0.23), Kazakh (0.22), Bashkir (0.21), Ossetic (0.20), Yakut (0.18), Mongolian (0.16), Azerbaijani (0.11) |
| **S5** · Regional Chinese editions | Mindong (**0.45**), Hakka Chinese (**0.37**), Minnan (**0.34**), Cantonese (0.14) |
| **S6** · East and Central Africa | Swahili (**0.83**), Kinyarwanda (**0.41**), Afrikaans (0.29), French (0.22), Portuguese (0.18) |
| **S7** · Latin America | Spanish (**0.59**), Portuguese (**0.39**), Ladino (0.30), Quechua (0.27), Galician (0.19), Asturian (0.19), Basque (0.19), Catalan (0.17), Latin (0.16), Aragonese (0.16), Esperanto (0.13) |
| **S8** · South Asian readership | Hindi (**0.51**), Tamil (**0.50**), Malayalam (**0.43**), Bangla (**0.41**), Urdu (0.29), English (0.21), Western Punjabi (0.15) |
| **S9** · Nordic readership | Norwegian (0.28), Swedish (0.28), Norwegian Nynorsk (0.22), Danish (0.21), Dutch (0.18), Finnish (0.18), Icelandic (0.14) |
| **S10** · South Slavic readership | Bosnian (0.27), Macedonian (0.22), Serbian (0.21), Croatian (0.19), Serbo-Croatian (0.18), Slovenian (0.13) |
| **S11** · Maritime Southeast Asia | Malay (**0.33**), Indonesian (0.24), Betawi (0.21), Minangkabau (0.21), Javanese (0.14) |
| **S12** · Baltic states | Latvian (0.29), Estonian (0.21), Lithuanian (0.17) |
| **S13** · North African and Arabic-language interest | Egyptian Arabic (**0.41**), Arabic (**0.35**), French (0.20), Moroccan Arabic (0.18) |

</details>

<details class="movie-math" markdown="1">
<summary>Google Trends</summary>

| Factor | Loadings (≥ 0.30 before rounding in bold) |
| --- | --- |
| **S1** · Latin America and the wider Americas | Guatemala (**0.67**), Honduras (**0.65**), Nicaragua (**0.65**), Costa Rica (**0.65**), Panama (**0.63**), El Salvador (**0.62**), Ecuador (**0.61**), Cuba (**0.60**), Venezuela (**0.59**), Dominican Republic (**0.59**), Peru (**0.57**), Chile (**0.56**), Argentina (**0.55**), Bolivia (**0.55**), Belize (**0.55**), Mexico (**0.55**), Paraguay (**0.55**), Colombia (**0.54**), Uruguay (**0.53**), Haiti (**0.51**), Suriname (**0.47**), Guyana (**0.45**), Jamaica (**0.41**), The Bahamas (**0.40**), Trinidad and Tobago (**0.38**), Dominica (**0.38**), United States (**0.36**), Brazil (**0.36**), Spain (**0.35**), Saint Vincent and the Grenadines (**0.33**), Grenada (**0.32**), Saint Kitts and Nevis (**0.31**), Barbados (**0.31**), Antigua and Barbuda (**0.31**), Saint Lucia (0.30), Canada (0.28), Andorra (0.21), Benin (0.18), Nigeria (0.17), Solomon Islands (0.15), Equatorial Guinea (0.15) |
| **S2** · East and Southeast Asia | Malaysia (**0.59**), Brunei (**0.59**), Singapore (**0.57**), Indonesia (**0.57**), Cambodia (**0.54**), Myanmar (**0.52**), Palau (**0.52**), Timor-Leste (**0.51**), Papua New Guinea (**0.51**), Laos (**0.51**), Thailand (**0.50**), Philippines (**0.49**), China (**0.49**), Japan (**0.49**), Taiwan (**0.49**), Vietnam (**0.49**), South Korea (**0.46**), Australia (**0.43**), New Zealand (**0.42**), Samoa (**0.40**), Solomon Islands (**0.40**), Fiji (**0.39**), Vanuatu (**0.37**), Bhutan (**0.37**), Mongolia (**0.33**), Tonga (0.29), Sri Lanka (0.26), India (0.25), Bangladesh (0.24), Nepal (0.24), Maldives (0.23), Madagascar (0.15), Pakistan (0.15), Seychelles (0.15), United States (0.13), Mauritius (0.13), Togo (0.12), Canada (0.11) |
| **S3** · West and Central Africa, especially Francophone countries | Mali (**0.84**), Burkina Faso (**0.82**), Senegal (**0.80**), Ivory Coast (**0.79**), Guinea (**0.78**), Gabon (**0.78**), Niger (**0.76**), Togo (**0.75**), Republic of the Congo (**0.74**), Cameroon (**0.73**), Equatorial Guinea (**0.69**), Democratic Republic of the Congo (**0.67**), Central African Republic (**0.65**), Chad (**0.64**), The Gambia (**0.58**), Guinea-Bissau (**0.58**), Liberia (**0.57**), Burundi (**0.57**), Benin (**0.56**), Mauritania (**0.55**), Comoros (**0.55**), Sierra Leone (**0.53**), Rwanda (**0.51**), Madagascar (**0.48**), Angola (**0.44**), Zambia (**0.43**), Tanzania (**0.43**), Djibouti (**0.43**), Ghana (**0.42**), Morocco (**0.39**), Algeria (**0.38**), Uganda (**0.38**), Kenya (**0.37**), Mozambique (**0.35**), Namibia (**0.35**), Tunisia (**0.34**), Malawi (**0.34**), Zimbabwe (**0.34**), Botswana (**0.33**), France (**0.33**), Lesotho (**0.32**), South Sudan (**0.32**), Nigeria (0.29), Ethiopia (0.29), Cape Verde (0.28), Eswatini (0.28), South Africa (0.27), Haiti (0.26), Mauritius (0.24), Libya (0.24), Somalia (0.24), Belgium (0.23), Sudan (0.23), São Tomé and Príncipe (0.19), Egypt (0.19), Luxembourg (0.17), Seychelles (0.17) |
| **S4** · Central Asia and the former Soviet Union | Uzbekistan (**0.49**), Tajikistan (**0.46**), Kyrgyzstan (**0.45**), Kazakhstan (**0.43**), Turkmenistan (**0.43**), Russia (**0.39**), Azerbaijan (**0.36**), Belarus (0.29), Georgia (country) (0.29), Armenia (0.28), Iran (0.28), Afghanistan (0.27), Ukraine (0.20), Turkey (0.18), Moldova (0.17), Mongolia (0.16) |
| **S5** · Baltic states | Latvia (**0.35**), Estonia (**0.31**), Lithuania (0.27), Finland (0.13) |
| **S6** · Nordic countries | Norway (0.30), Sweden (0.29), Denmark (0.23), Finland (0.20), Iceland (0.18) |
| **S7** · Western Balkans | Bosnia and Herzegovina (**0.34**), Serbia (**0.31**), Kosovo (0.28), Montenegro (0.27), North Macedonia (0.25), Croatia (0.24), Slovenia (0.22), Albania (0.17) |
| **S8** · East and southern Africa | Malawi (**0.55**), Zambia (**0.52**), Tanzania (**0.52**), Rwanda (**0.51**), Botswana (**0.51**), Kenya (**0.51**), Zimbabwe (**0.50**), South Sudan (**0.47**), South Africa (**0.47**), Uganda (**0.47**), Namibia (**0.46**), Lesotho (**0.42**), Mozambique (**0.39**), Eswatini (**0.38**), Ethiopia (**0.38**), Somalia (**0.38**), Seychelles (**0.33**), Burundi (**0.31**), Guyana (0.28), Ghana (0.27), Nigeria (0.27), Grenada (0.27), Sierra Leone (0.25), Jamaica (0.25), Trinidad and Tobago (0.24), Saint Vincent and the Grenadines (0.24), Democratic Republic of the Congo (0.24), Saint Kitts and Nevis (0.23), Barbados (0.23), Liberia (0.23), United Kingdom (0.22), Saint Lucia (0.22), Sudan (0.21), Dominica (0.21), Antigua and Barbuda (0.20), Angola (0.19), The Bahamas (0.19), The Gambia (0.17), Canada (0.16), Suriname (0.16), Republic of Ireland (0.15), Djibouti (0.15), Belize (0.15), United States (0.13) |
| **S9** · Arab world | Yemen (**0.62**), Syria (**0.56**), Iraq (**0.55**), Jordan (**0.54**), Sudan (**0.52**), Libya (**0.51**), Egypt (**0.51**), Lebanon (**0.49**), Saudi Arabia (**0.48**), Palestine (**0.47**), Kuwait (**0.42**), Oman (**0.41**), Bahrain (**0.37**), Algeria (**0.36**), Qatar (**0.35**), Mauritania (**0.34**), Djibouti (**0.32**), Somalia (**0.31**), Morocco (0.30), United Arab Emirates (0.30), Iran (0.30), Tunisia (0.28), Chad (0.24), Israel (0.20), Ethiopia (0.20), Comoros (0.19), Turkey (0.18), South Sudan (0.17), Afghanistan (0.16), Niger (0.14), Pakistan (0.12) |
| **S11** · Portuguese-speaking countries | São Tomé and Príncipe (**0.53**), Cape Verde (**0.47**), Portugal (**0.43**), Mozambique (0.29), Guinea-Bissau (0.28), Angola (0.25), Timor-Leste (0.23), Brazil (0.22), Andorra (0.18) |
| **S12** · Caribbean, especially the Lesser Antilles | Antigua and Barbuda (**0.72**), Saint Lucia (**0.72**), Saint Vincent and the Grenadines (**0.72**), Saint Kitts and Nevis (**0.69**), Grenada (**0.64**), Barbados (**0.60**), Dominica (**0.60**), Trinidad and Tobago (**0.50**), Guyana (**0.46**), Jamaica (**0.45**), The Bahamas (**0.39**), Suriname (**0.32**), Belize (0.30), Fiji (0.23), Canada (0.23), Haiti (0.22), United Kingdom (0.21), Malawi (0.20), Seychelles (0.19), Gabon (0.18), Comoros (0.18), United States (0.17), Cuba (0.16), Guinea-Bissau (0.15), São Tomé and Príncipe (0.15), Dominican Republic (0.15), Cape Verde (0.13), San Marino (0.13), Central African Republic (0.12), Vanuatu (0.11) |
| **S13** · Pacific islands and Australasia | Tonga (**0.67**), Samoa (**0.66**), Solomon Islands (**0.66**), Vanuatu (**0.59**), Palau (**0.49**), Papua New Guinea (**0.45**), Fiji (**0.45**), San Marino (0.28), New Zealand (0.28), São Tomé and Príncipe (0.28), Comoros (0.25), Australia (0.25), Central African Republic (0.24), Guinea-Bissau (0.22), Gabon (0.21), Malawi (0.17), Timor-Leste (0.16), Dominica (0.15) |
| **S14** · South Asian interest shared with Gulf origins | India (**0.38**), United Arab Emirates (**0.38**), Qatar (**0.36**), Bahrain (**0.34**), Maldives (**0.33**), Bangladesh (**0.32**), Pakistan (**0.32**), Oman (**0.32**), Sri Lanka (**0.31**), Kuwait (**0.30**), Nepal (**0.30**), Mauritius (0.28), Afghanistan (0.25), Saudi Arabia (0.25), Bhutan (0.23), Fiji (0.11) |
| **S16** · West Africa, especially Sierra Leone and Liberia | Sierra Leone (**0.42**), Liberia (**0.35**), The Gambia (**0.33**), Ghana (0.22), Nigeria (0.22), Guinea (0.21) |
| **S17** · Horn of Africa | Somalia (**0.30**), Ethiopia (0.27), Djibouti (0.25), South Sudan (0.14) |
| **S22** · Southern Africa centered on South Africa | South Africa (**0.34**), Lesotho (**0.33**), Namibia (**0.31**), Eswatini (0.28), Botswana (0.26), Zimbabwe (0.19) |

</details>

</div>

That gives me three general factor scores for each country. How much weight should I give each one? I decided to just average them[^average]. 🙂

So, which countries end up being the most and least relevant?

[![Relevance scores for 197 countries, with the ten highest and ten lowest highlighted. The United States scores highest (+2.65) and the Federated States of Micronesia lowest (−2.11).]({{ '/assets/images/country-relevance/relevance-distribution.png' | relative_url }})]({{ '/assets/images/country-relevance/relevance-distribution.png' | relative_url }})

Eight of the ten most relevant countries are European, and all ten of the least relevant countries are island nations. Also, Poland beats China, which is suspicious.

Anyways, the original tweet had a point: population probably plays a big role in determining relevance. What happens when we control for [population size](https://ourworldindata.org/grapher/population?time=2023)? Which countries are the most relevant relative to their populations?

[![Relevance rises with log population. The five largest gaps on each side of the fitted line are highlighted. Vatican City is furthest above it (+2.54 points) and South Sudan furthest below (−1.52 points).]({{ '/assets/images/country-relevance/population.png' | relative_url }})]({{ '/assets/images/country-relevance/population.png' | relative_url }})

The Vatican, by an absolutely ridiculous margin. South Sudan, meanwhile, is the least relevant country relative to its population.

But there's a pattern here that caught my attention:

[![The same 197 countries colored by continent. All 45 European countries sit above the line, as do 7 of 54 African countries.]({{ '/assets/images/country-relevance/continents.png' | relative_url }})]({{ '/assets/images/country-relevance/continents.png' | relative_url }})

European countries are more relevant than you'd expect, while African countries are less relevant than you'd expect. So let's split the countries into three groups: Europe, Africa, and everyone else.

[![Parallel lines for Europe, everyone else and Africa. At the same population, Europe scores 1.26 points above the middle group and Africa 0.68 below it.]({{ '/assets/images/country-relevance/three-groups.png' | relative_url }})]({{ '/assets/images/country-relevance/three-groups.png' | relative_url }})

European countries get a relevance boost of 1.26 standard deviations, while African countries get a penalty of 0.68 standard deviations.

But wait, it looks like the US is basically a European country once we account for its population. The same goes for Canada, Australia, and New Zealand.

[![The US, Canada, Australia and New Zealand fall close to the European line even though they are still in the Everyone else group. The dashed segment extends the European fit to the US population.]({{ '/assets/images/country-relevance/four-countries.png' | relative_url }})]({{ '/assets/images/country-relevance/four-countries.png' | relative_url }})

One could argue that these countries are Europe-adjacent[^adjacent]. So let's group them with Europe and call our new continent *Expanded Europe*.

[![Relevance prediction errors before and after joining Expanded Europe. The US goes from +1.57 to +0.31, Canada from +1.20 to −0.06, Australia from +1.32 to +0.06 and New Zealand from +0.97 to −0.29.]({{ '/assets/images/country-relevance/expanded-europe.png' | relative_url }})]({{ '/assets/images/country-relevance/expanded-europe.png' | relative_url }})

The fit has improved, but there are still more choices we could make. For example, there are other groups of countries that are particularly high or low relative to what their populations would predict:

[![After the first expansion, Israel, Cyprus, Turkey, Georgia and Armenia score 0.84 to 1.37 points above their group’s line. Egypt, Morocco, Tunisia, Libya and Algeria score 0.54 to 1.16 points above the African line.]({{ '/assets/images/country-relevance/regrouping-gaps.png' | relative_url }})]({{ '/assets/images/country-relevance/regrouping-gaps.png' | relative_url }})

Notice that Israel, Cyprus, Turkey, Georgia, and Armenia are all more relevant than we'd predict. These are also countries that have strong ties to Europe. And all five are closer to the European regression line than to their own.

Meanwhile, the five North African countries bordering the Mediterranean are all more relevant than we'd expect for African countries with their population. All five are closer to the regression line for everyone else.

So let’s expand Expanded Europe a little further and lump North Africa in with everyone else. Our predictions now correlate at r = 0.93 with the actual relevance scores.

Can we improve our predictions further? Yes! We just need to account for country wealth, which I measure using actual individual consumption (AIC) per capita[^aic]. Now our predictions correlate at r = 0.96 with the actual relevance scores[^prediction].

[![Actual versus predicted relevance for 166 countries. Adding consumption per person to population and region raises the correlation between predicted and actual scores from 0.93 to 0.96.]({{ '/assets/images/country-relevance/predicted_vs_actual.png' | relative_url }})]({{ '/assets/images/country-relevance/predicted_vs_actual.png' | relative_url }})

So, it seems you can get pretty far just knowing how many people live in a country, how rich they are, and whether they're European.

So, what does the world look like according to my relevance scores?

[![Original relevance scores. The United States, Germany and France rank highest.]({{ '/assets/images/country-relevance/01_relevance.png' | relative_url }})]({{ '/assets/images/country-relevance/01_relevance.png' | relative_url }})

At this point, we could call it a day. But remember those specific factors I had to introduce for each source type? Well, there are 40 of them, which means I'll have to use one of my favorite tools: factor analysis. This gives us nine cultural factors and another set of maps to explore:

{% include country-relevance/old-maps.html %}

So, what happens if we assign each country to whichever of the ten factors (including general relevance) it scores highest on?

[![Highest of nine cultural factors and general relevance. General relevance wins across much of Western Europe.]({{ '/assets/images/country-relevance/12_highest.png' | relative_url }})]({{ '/assets/images/country-relevance/12_highest.png' | relative_url }})

We get some recognizable regions! That said, there are some questionable assignments, like Niger ending up in Central Asia or Somalia in the Nordic region.

And then there's the elephant in the room: much of Western and Central Europe, along with the Anglosphere, has been assigned to the general relevance factor rather than to a specific cultural cluster.

Are these countries *actually* more relevant, or is there some bias in my measurement?

Probably a bit of both. Even after excluding the European[^europe] Wikipedias and Google Trends data from European countries, the resulting scores correlated at r = 0.97 with the originals, though the European relevance premium fell by more than half.[^western]

There's also a technical reason to suspect some bias here. You might have noticed that I found cultural factors corresponding to South Asia, Latin America, the Nordic countries, etc., but none corresponding to Western Europe, Central Europe, or the Anglosphere. What if the general relevance factor has swallowed up some of these missing cultural factors?

So let's try doing things differently. Instead of identifying a general factor and then looking for cultural factors, let's identify the cultural factors first and then look for a general factor.

When we do this, we get a new map of country relevance, along with some important changes:

[![With regional factors fitted first, the US, Germany and France still lead. China rises from 11th to 9th and Poland drops from 10th to 15th.]({{ '/assets/images/country-relevance/revised-relevance.png' | relative_url }})]({{ '/assets/images/country-relevance/revised-relevance.png' | relative_url }})

Well, the new relevance scores correlate at r = 0.993 with the old ones. The top three countries are exactly the same. China finally makes it into the top ten, at the expense of Poland, which is a good sign.

But now we've got even more cultural regions to explore:

{% include country-relevance/new-maps.html %}

But does this improve the assignment of countries to regions?

[![Highest of sixteen revised cultural factors and general relevance. Canada lands in the Anglophone Caribbean and France in Francophone Africa.]({{ '/assets/images/country-relevance/20_highest.png' | relative_url }})]({{ '/assets/images/country-relevance/20_highest.png' | relative_url }})

No! In some ways, it's even worse now! Why is Canada in the Anglophone Caribbean? Why is Micronesia in Central Europe? And when did the Seychelles join Yugoslavia? This is terrible.

Trying to fix these issues was difficult and involved math I didn't want to deal with. Fortunately, I can ask Astra 6.3 to create a method of assigning countries to clusters that actually produces a nice map[^tinkering], and we finally get sensible region assignments. Also, as a treat, I've implemented hierarchical clustering of regions according to factor similarity. So, you can see what happens as you progressively lump more regions together[^no-geo].

[![Combined regional assignments after geographic smoothing. The Gambia and Cape Verde join West & Central Africa, and Australia and New Zealand join the West.]({{ '/assets/images/country-relevance/regional.png' | relative_url }})]({{ '/assets/images/country-relevance/regional.png' | relative_url }})

<details class="movie-math" markdown="1">
<summary>Details of the Geographic Smoothing</summary>
<div class="movie-math-body" markdown="1">

The first model gives each country nine cultural scores and the second gives it sixteen. How do you average them when, for instance, only the second model has a Francophone Africa factor?

Take Cape Verde. Using the other 196 countries, you can fit a linear regression predicting the Francophone Africa score from the nine scores in the first model. Plug in Cape Verde’s nine scores and average the prediction with its actual score in the second model. Repeat for every country and all sixteen factors. Both models already have a general relevance factor, so you can just average those two scores directly.

Since the general relevance factor seems to have picked up a lot of the West, I tried combining it with the British Empire factor to see if that would put Australia and New Zealand in the West. I standardized the two scores, averaged them, and standardized the average. It worked, and none of the other 195 countries changed groups.

If I just assigned each country to whichever of these 16 scores was highest, 36 countries would end up somewhere other than where they are on the final map.

The first round of smoothing gives neighboring countries a bonus for ending up in the same group. A Potts model picks the assignments that maximize the sum of each country’s score on its assigned factor plus $w/\sqrt{n_i n_j}$ for each pair of neighbors who agree. Dividing by the geometric mean of their respective numbers of neighbors, $n_i$ and $n_j$, keeps countries with lots of neighbors from getting disproportionately large bonuses.

Countries sharing a land border get a link of weight $w=1$. Each country is also linked to its two nearest neighbors, so islands get a say too. For those extra links, $w=e^{-(d/1100)^2/2}$, where $d$ is the distance in kilometers between the countries’ label positions on the globe.

One problem with rewarding neighbors for agreeing is that Cape Verde and The Gambia agree that they’re Nordic.

Their combined Nordic scores are 2.84 and 2.19, respectively, compared with 0.25 and 0.57 on the Francophone Africa factor. So even after the first round, the two of them form a little Nordic cluster next to twenty countries assigned to Francophone Africa (labeled *West & Central Africa* on the final map).

The second round lets whole clusters switch together. The idea is that a pair of countries ought to get a bigger bonus for joining a cluster of twenty than a cluster of twenty gets for joining one of thirty-eight. In both cases the difference is eighteen, but only in the first case is one side ten times the size of the other.

For a cluster of $a$ countries considering joining a larger cluster of $b$ countries, the strongest link $w$ between them determines how much of the larger cluster counts. A shared border counts all $b$ countries. A link of weight 0.5 counts half. The bonus per country is the difference in effective sizes divided by their geometric mean,

$$
\frac{wb-a}{\sqrt{awb}}.
$$

Dividing by the geometric mean makes the bonus depend only on the ratio of the two sizes. The Gambia borders Senegal, so the bonus here is $18/\sqrt{40}$, or 2.85 points apiece. That covers the 2.59 points Cape Verde gives up by switching and the 1.62 points The Gambia gives up. Both join West & Central Africa.

A cluster switches only if *every* member comes out ahead. If it has several options, it picks the one that gives the biggest gain to the country that benefits least. Once the mergers stop, countries outside their group’s largest connected cluster can switch individually, using their own links. That’s how Monaco ends up with France.

Throughout, a country can’t join a cultural group it scores below average on. The Western score has no cutoff, and countries assigned to the West stay there.

The slider combines regions according to how similar their scores are. I averaged the 16 scores across the countries in each region, giving each country equal weight, then correlated those profiles. At each step, the two groups with the highest mean correlation merge. For instance, once East Asia & Indochina and Maritime Southeast Asia have merged, their similarity to South Asia is the average of their two correlations with South Asia. Geography doesn’t enter into this step.

</div>
</details>

So, we've finally answered our original question. We know which countries people care about the most: populous, rich, Western countries. But it seems the more interesting question was *who* cares about *which* countries.

[^transformations]: Taking logs got the Google Trends data pretty close to a normal distribution. For Wikipedia links and pageviews, I got closer in most languages by taking the negative inverse cube root of the link count and the negative inverse fifth root of the median monthly pageview count plus one.

[^tinkering]: Isn’t this cheating? I like Ryan Moulton’s [approach to ranking colorful birds](https://moultano.wordpress.com/2026/08/14/fairly-ranking-the-most-brilliant-birds/). If I don’t like where a country ends up, I’m allowed to change the rule, provided I can come up with a simple rule I’d be happy to apply to *every* country.

[^western]: I removed 70 of 112 Wikipedia editions and 52 of 188 Google Trends countries associated with Expanded Europe and reestimated the models. Obviously, this is imperfect. There are Americans who browse Spanish Wikipedia and Indians who browse English Wikipedia. Still, the number of Expanded European countries in the top 20 fell from 17 to 12, and their relevance premium after controlling for population and consumption fell from 0.87 to 0.40 standard deviations. The US remained first.

[^europe]: By “Europe” I mean Expanded Europe, which also includes the US, Canada, Australia, New Zealand, Israel, Turkey, Cyprus, Georgia, and Armenia.

[^adjacent]: Particularly New Zealand, which is about as far from Europe as it is physically possible to be.

[^average]: So, I did write [a post arguing against using sum scores]({{ '/factor-scores/' | relative_url }}), and averaging the factor scores is basically the same thing. However, when I ran the factor analysis on the three scores, I got loadings of 0.97, 0.96, and 0.96. Also, the BIC was better with equal loadings. So, in this case, equal loadings seems to be the best choice.

[^aic]: I used the [World Bank’s 2021 estimates of actual individual consumption per capita](https://api.worldbank.org/v2/sources/90/country/all/series/9020000/time/all/classification/PCAP.PP/data?format=json&per_page=2000) at purchasing power parity (PPP). Unfortunately, I could only get consumption data for 166 of the 197 countries.

[^prediction]: Of course, I decided which countries counted as European after looking at how relevant they were, so there’s a bit of cheating going on here.

[^no-geo]: Interestingly, even though geography plays no role in this step, the resulting regions are still geographically coherent.
