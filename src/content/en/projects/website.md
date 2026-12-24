---
title: albertoph
summary: How I built my personal site with Astro, from early experiments with the comet to publishing projects and updating my résumé in Markdown.
slug: albertoph
publishedAt: '2026-12-24'
link: '/en/'
action: Back to the homepage
---

My first idea for albertoph was to put my résumé on the homepage. As I sketched out the layout, I found there was little room for one of the things I most wanted to talk about. What am I working on right now?

I gave my work history its own page and set aside two spaces on the homepage. One shows what I’m working on. The other highlights a specific problem I’ve solved at work, like getting a SQL query down from two minutes to five seconds.

## The comet started with the logo

Before designing the homepage, I experimented with ways to draw an orbit around my initials. In the first versions, a dot travelled along a complete ellipse. I ended up letting the comet’s tail draw the orbit itself. Making the trail thinner as it passed behind the letters gave the logo depth even at small sizes.

To bring that effect to the homepage, I split the animation across two Canvas layers, one behind my name and one in front. Sometimes the comet flew too high on the first visit. I was calculating its path before the font had loaded. Now I wait for the font, measure the letters and recalculate the orbit whenever the window changes size.

## From mockups to components

I used interactive prototypes to compare typefaces, adjust the timing of the icons and try out page transitions. That’s where the idea of having the comet jump between navigation links came from. I also gave each section its own palette and saved the widest sweep of motion for the homepage.

Before building the pages, I wrote up those decisions in a design guide and documented the architecture separately. To see whether the instructions were clear enough, I asked several agents to build sample pages in isolated folders. Their mistakes helped me spell out details such as keyboard navigation and how each section gets its scene.

## How a page comes together

This page starts out as a file called `website.md`. At build time, Astro reads the content collections and validates each file’s fields. The catalogue filters out drafts and future entries, sorts the published entries and combines the section path with the project’s `slug`. That gives this page its address, `/en/projects/albertoph/`. If two files produce the same URL, the build stops and identifies both.

A single Astro route, `[...path].astro`, picks one of four templates. The homepage and résumé each have their own layout. The other section pages share a template, and project pages use the same one as blog posts.

All four use `BaseLayout` for the header, metadata and footer. The parent section determines the colours and scene. That’s why the project page about my home lab keeps the Projects palette even though it links to a different scene in Homelab.

## What editing my résumé taught me

I originally stored each part of my work history in a separate YAML field. Adding an achievement meant creating a field and finding a place for it in the template. After a few rounds of edits, I switched to one Markdown file per employer. Now I can add a heading and keep writing.

I wanted to keep the SQL chart and the expandable sections. I extended the Markdown processor with two blocks, `:::comparison` and `:::details`. In the first, I enter the two timings and their unit. The processor calculates the relative bar widths when it generates the page. The second accepts Markdown and expands when someone prints the résumé.

## What reaches the browser

At build time, Astro writes the static HTML files to `dist/`. The text and links are already there when the page reaches the browser. JavaScript handles the menu, page transitions and scenes. When you navigate, the site stops the previous animation and loads the drawing module the next page needs.

Now is where I get the most out of this setup. When I switch projects, I write and publish an update. The full text appears on Now, and the homepage picks up the title and summary from that same file.
