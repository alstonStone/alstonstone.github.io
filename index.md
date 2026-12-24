---
layout: default
title: Home
---
# Hi, I'm Alston.

<div class="centered-image">
  <img src="{{ '/assets/images/Self_Pixel_Animation.gif' | relative_url }}" alt="Pixel art portrait of Alston" width="216" height="216">
</div>

Welcome to my website/blog! Check out my
[projects]({{ '/projects/' | relative_url }}) to see what I'm working on,
or read my [blog]({{ '/blog/' | relative_url }}) to see whats on my mind.

## Recent projects

{% comment %} The 3 newest projects by date. Change "limit" to show more or fewer. {% endcomment %}
{% assign sorted_projects = site.projects | sort: "date" | reverse %}
<div class="project-grid">
  {% for project in sorted_projects limit: 3 %}
    {% include project-card.html %}
  {% endfor %}
</div>
