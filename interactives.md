---
layout: page
title: Interactives
description: Explore interactive calculators, personality quizzes, statistical simulations, and data visualizations by Stanichor.
permalink: /interactives/
redirect_from:
  - /quizzes/
---
<h1>All Interactives</h1>
<ul>
  {% for post in site.interactives %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      ({{ post.date | date: "%b %-d, %Y" }})
    </li>
  {% endfor %}
</ul>
