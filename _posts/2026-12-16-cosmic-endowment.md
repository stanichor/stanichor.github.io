---
layout: post
schema_type: Article
seo_description: "How much of the universe could each human theoretically claim? Estimating our cosmic endowment in units of Earth-histories and solar masses."
blurb: "If we split the universe evenly among everyone alive today, how much stuff do I get? And how much of it can I bring home?"
title: "All Time and Space as Well"
date: 2026-12-16
permalink: /cosmic-endowment/
category: rationalism-ea
research:
  repository: https://github.com/stanichor/cosmic-endowment
  revision: bf00853fc88286b3e5543515823be004cf5541cc
  results_file: results.json
related:
  - /earring/
  - /game-theory/
---

> We hold all Earth to plunder—<br>
>  All Time and Space as well—

— Rudyard Kipling, [Hymn of Breaking Strain](https://www.kiplingsociety.co.uk/poem/poems_strain.htm)

If everything goes well and we [solve alignment](https://www.alignmentforum.org/posts/Gg9a4y8reWKtLe3Tn/the-rocket-alignment-problem) and build a [benevolent God](https://www.lesswrong.com/w/friendly-artificial-intelligence), what will we do? [I don't know](https://nickbostrom.com/deep-utopia/). But I do know that whatever we end up doing, it'll require resources. Which makes me wonder: if we end up in the good future, how much stuff will each of us have to do... well, whatever it is we decide to do until the universe winds down?

In [The Edges of Our Universe](https://arxiv.org/abs/2104.01191), Toby Ord estimates that the region of the universe we could ever hope to influence contains some $10^{70}$ joules of mass-energy. Call this our *cosmic endowment*.

But 26.6% of this is dark matter, which we may or may not figure out how to exploit, and 68.5% is dark energy, which we have good theoretical reasons to suspect we can't exploit. So let's restrict ourselves to ordinary matter, leaving us with some $6.2\times10^{68}$ joules.[^cosmology]

Divided equally among the 10 billion[^rounding] humans alive today, that's $6.2\times10^{58}$ joules apiece.

But what does it actually *mean* to have $6.2\times10^{58}$ joules at one's disposal?

I propose a new unit of measurement, the *Earth-history*. One Earth-history is the combined mass-energy of the Earth and Moon, plus all the sunlight that has ever fallen on Earth over the course of its 4.54-billion-year history. This comes out to $5.4\times10^{41}$ joules.[^earth-history]

In these units, each of us would get **115 quadrillion Earth-histories**.

This is mind-bogglingly huge. Think of what just *one* Earth-history entails. Everyone who's ever loved, fought, cried, laughed, everyone who's ever lived and died, did so on a combined budget of one Earth-history. All [300,000 years of human existence](https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens). All 5,000 years of recorded history.

And speaking of human history, Earth is 4.54 billion years old. Life has been around for at least 3.5 billion years, [multicellular life for at least 1.6 billion](https://english.nigpas.cas.cn/new/pns/No14/202501/t20250127_899458.html). All of recorded history fits into the last 0.00011% of Earth's history.

Goodness, we spent [165 million years](https://pubs.usgs.gov/gip/dinosaurs/extinct.html) on *dinosaurs*. Sure, they're cool and all, but 165 million years?

Think of how much of interest has happened in that last 0.00011%. Now imagine what we could do with the other 99.99989%.

And that's with *one* Earth-history.

Each of us gets 115 *quadrillion*.

Alternatively, if you'd prefer to measure your share of the cosmic endowment in Suns, you'd get **350 billion Suns**.[^sun]

But there's more than one sense in which something can be *accessible*. Thanks to the accelerating expansion of the universe, much of what we can reach, we can never bring *back*. And while you might be happy to take your 350 billion Suns and go your merry way, I'd rather not spend the rest of eternity causally isolated from the rest of humanity.

So how much do we each get if we insist on staying together?

Well, as Ord points out, the furthest we can travel and still make it back is half the distance we can travel if we're willing to make a one-way trip. Halving the radius of a sphere reduces its volume by a factor of eight. So, even before accounting for the costs of transporting all that matter back home, our cosmic endowment shrinks to $7.8\times10^{67}$ joules.

That leaves each of us with an upper bound of **14 quadrillion Earth-histories**, or **44 billion Suns**.[^bringing-it-home]

Of course, transporting all that matter at nearly the speed of light might be a bit expensive. Suppose we expand at 90% of the speed of light but only bring stuff back at 10% of the speed of light. How much do we get then?

A measly **254 million Suns** apiece.

At 1% of the speed of light? **337,000 Suns**.[^speeds]

People like to point out that there's only so much land on Earth. Divide its 149 million square kilometers of land among the roughly 8 billion humans alive today and we each get 4.6 acres. Which, all things considered, isn't much land to spend the rest of the Singularity on.

But this is the Singularity we're talking about! Why focus on *all Earth to plunder* and ignore *all Time and Space as well*?

To be fair, there's something to be said for Earth. It's where humanity was born and grew up. It has sentimental value. But, frankly, given the choice between 4.6 acres and 254 million Suns, I know which I'm taking.

The future of humanity could be truly vast, on a scale that boggles my mind.

[Let's not mess this up.](https://www.alignmentforum.org/)

---

[^cosmology]: Assuming [ΛCDM cosmology](https://arxiv.org/abs/1807.06209), near-light-speed expansion beginning today, and no competition from extraterrestrial civilizations. Using the Planck cosmological parameters gives us an accessible radius of 16.7 billion light-years and a total present mass-energy of $1.26\times10^{70}$ joules, 4.93% of which is ordinary matter. I'm counting rest-mass energy throughout, regardless of how efficiently we might convert it into useful work.

[^rounding]: Rounding up to the nearest power of ten is what all the cool kids do.

[^earth-history]: The [Earth and Moon](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html) have a combined mass of $6.05\times10^{24}$ kg. Integrating the sunlight intercepted by Earth using [Gough's approximation](https://doi.org/10.1029/2011RG000375) for the evolution of solar luminosity gives another $2.1\times10^{34}$ joules. Amusingly, including all that sunlight changes the answer by less than one part in 20 million.

[^sun]: One Sun is the mass-energy of our Sun, approximately $1.79\times10^{47}$ joules. Your actual allotment of stars will depend on how large you like your stars.

[^bringing-it-home]: This is a generous upper bound. [Krauss & Starkman (2004)](https://arxiv.org/abs/astro-ph/0404510) investigate the cost of converting distant matter into radiation and beaming it back home, accounting for cosmological redshift. [Hooper (2018)](https://arxiv.org/abs/1806.05203) investigates physically transporting stars back home. Alternatively, as [Loeb (2018)](https://arxiv.org/abs/1806.07170) suggests, we could collectively relocate to an exceptionally massive galaxy cluster and let gravity do much of the work for us.

[^speeds]: I figure it's a lot easier to accelerate a little probe than a star. [Armstrong and Sandberg (2013)](https://pdf.stafforini.com/armstrong-2013-eternity-six-hours.pdf) consider launching probes at 50%, 80% and 99% of the speed of light. I picked 90%. The 10% and 1% are two of the speed limits Hooper considers for stars.

    Imagine drawing the trip on a map that expands with the universe. For every light-year we cover on the way out, light could've gone $1/0.9$ light-years. On the way back, it could've gone another $1/0.1$. So we can get at most $1/(1/0.9 + 1/0.1) = 0.09$, or 9%, of the way to the horizon and still make it back. Cube $0.09$ to get the fraction of the volume, then multiply by the 348.54 billion Suns apiece I rounded to 350 billion earlier. For the second calculation, replace $0.1$ with $0.01$. Both estimates still ignore the cost of actually moving the stuff.
