---
title: 'Spec-Driven Development in Practice: How I Built albertoph'
summary: I asked several agents to build pages for my website in isolated folders. I wanted to find out how much of what I had in my head I’d actually managed to put into words.
publishedAt: '2026-12-25'
slug: spec-driven-development-albertoph
---

One of the first things I learnt building this site was that there’s a foolproof way to make sure every animation stops when someone turns on reduced motion. Just forget to implement the animations.

That’s what we found when we reviewed one of the test pages. We switched on the system preference, looked at the screen and, sure enough, nothing was moving. Nothing had been moving a moment earlier, either.

I ended up adding a line to the documentation for my personal website that would have struck me as pretty ridiculous up until then.

> First check that something actually moves. Then check that it stops.

To explain how that sentence ended up in a file called `AGENTS.md`, I need to go back to the beginning, when all I wanted was somewhere to put my CV.

## A personal website and a few orbits

The idea was simple. I wanted people to visit my site, get a sense of what I do and see what I’ve been working on lately. I also wanted somewhere to write occasionally and, eventually, show people what I’m running at home once I get my home lab up and running.

I started by asking an agent for ideas on how to present all that. I disliked the first few mockups so much that I decided to stop and start again with something much smaller. The logo.

We tried an A, then AP, then all three initials in lowercase. We even had the p and the h orbiting the a. At some point I asked the agent to shift the letters a little to the left. I settled on an offset of −17.

I remember that number because it sums up how I ended up designing the rest of the site. If you’d asked me at the outset where I wanted the letters, I doubt I’d have said “at −17”. Give me a slider and ten variations side by side, though, and I can make up my mind pretty quickly.

We did the same for the tilt of the orbit, the thickness of the trail and the speed of the comet as it passed in front of the letters. Halfway through those experiments, it occurred to me that we could drop the ellipse and let the comet’s tail trace the orbit.

By the time we got to typography, I had a pretty good idea of what to ask the agent for. I wanted to read a paragraph, look at a table and play around with a code block while switching fonts. To pick the icons, I needed to see them in the menu, hover over them and try out different timings for each animation.

Those prototypes helped me make decisions. The next problem was remembering them all.

## What the agent knew after hours of talking to me

If I asked the agent halfway through our conversation to add “the jump between links” to another page, it knew what I meant. We’d tried several transitions, ruled a few out and settled on one where the comet jumps from one menu icon to the next.

Now imagine I start a fresh conversation tomorrow and type this.

> Add a project detail page. Follow the design of the rest of the site.

How does the agent know how long the jump takes? Which colour should it use if the project is about my home lab but the page belongs to Projects? What happens if I open the page directly and there’s no previous link to jump from?

By then I had answers to many of those questions. They were scattered across messages, prototypes and decisions that only made sense if you’d seen the previous version.

That’s where I started using *Spec-Driven Development*. For this project, that meant something quite specific. Before asking an agent to build a page, I tried to write down what it should do, which decisions it shared with other pages and how I’d check the result.

## What I wrote down

I kept the design and architecture guides separate. If I want to change the typography in my articles, I know where to look. The same goes for figuring out why two projects are trying to publish to the same URL.

Here’s part of the repository structure I ended up with.

```text
AGENTS.md
docs/
├── design/
│   ├── system.md
│   ├── motion.md
│   └── assets/
├── architecture/
│   ├── content.md
│   ├── extend.md
│   └── review.md
└── specs/
    ├── acceptance.md
    └── template.md
```

In `AGENTS.md`, I laid out the steps an agent should follow when starting a task. I explained which guides to read, how to find the specification for the page and what to review before calling it done.

One of the hardest parts was deciding when I could say something worked. A mobile screenshot can tell me whether the menu button is where I want it. Finding out whether I can use it with a keyboard takes a little more work.

| Action | Expected result |
| --- | --- |
| Open the menu with Enter | All six destinations appear. |
| Press Escape | The menu closes and focus returns to the button. |
| Open the menu and widen the window | Desktop navigation becomes available. |
| Load the page without JavaScript | The links are still accessible. |

Checks like these grew into a matrix of 13 criteria. Some I could check by reading the HTML. Others required a browser. And for a few of them, the most useful thing I could do was deliberately break something.

## Could another agent build the page?

Before starting on the final implementation, I decided to put the documentation to the test. I asked other agents, including some running smaller models, to build two pages in separate folders. Each agent got a copy of the guides and the design assets.

One task was to build a blog archive before I’d written any posts. I wanted to see what the agent would do when the very thing the page was for was missing.

The other was a project page for a fictional orbit viewer. It had to look like it belonged in Projects, use the shared navigation and give readers a way back to the list. The viewer gave me a way to try out the template without making up work experience.

Both implementations built successfully in the first round. Between them, we loaded the pages 40 times in Chrome across different screen widths, including checks with JavaScript disabled. We saw no horizontal overflow or errors loading the requested resources.

Neither page met all the criteria.

On the blog, the agent had managed to get four meteors to cross the screen at exactly the right intervals. But the icon animations were missing, and some of the copy was hardcoded in the template. Reading through the code, we also discovered that the shared layout assumed we were always in the Blog section.

The viewer page had a different problem. The agent had created two Astro files and hardcoded the copy and links for each language. On mobile, all six menu links were visible at once. And that was where we found the animation that never moved.

## Round two

After reviewing the failures, I added the matrix to the task template. I also documented the places where the mockups departed from the typography guide and asked for evidence against each criterion. Anything we hadn’t been able to check stayed on the list.

For animations, we started comparing frames. For the logo, we checked that the SVG clock was ticking. Then we turned on reduced motion, checked that the clock stopped and switched the preference off again to see if it resumed.

To check how the site handled content errors, we made two changes in temporary copies. First we removed a required field. Then we gave two entries the same URL. In the second case, I wanted the error message to tell me which two files I needed to open to fix it.

I was glad I’d insisted on that the day I copied my home lab project file to create the page for [Orbit Agents](/en/projects/orbit-agents/) and left the same `slug` in both files. Here’s the message Astro gave me in Spanish.

```text
URL duplicada /proyectos/laboratorio/:
es/projects/orbit-agents y es/projects/home-lab
```

I’d managed to reproduce one of my own test cases for the agents.

## The results and the small print

My goal for the second round was to have at most two outstanding criteria per page. We counted failed checks, partial results and anything we hadn’t checked.

| Trial | Result after review |
| --- | --- |
| Blog archive with GPT-6.2 Sol | 13 out of 13 |
| Orbit viewer from scratch with GPT-6 Luna | No independently built version passed review |
| Orbit viewer from scratch with GPT-6.1 Sol | 13 out of 13 |
| Extending the blog with GPT-6 Luna | 12 out of 13 |

There’s an important detail behind those scores. They include fixes. To get the blog to 13 out of 13, we had to reverse the direction of the trail and add the staggered entrance animation. On the viewer, one of Luna’s attempts generated a URL in the wrong language and another failed to read the YAML.

The last result interested me most. We gave Luna an isolated copy of the blog we’d already checked and asked it to add a project page. This time it had a header, navigation and styles it could reuse.

Once we’d fixed an aurora that overlapped the text and tidied up a few layout details, one criterion was still only partially met. Adding a second project meant editing the code and adding a condition for its ID.

If I’d just opened the page in a browser, I’d probably have called the job done. All it took to spot the problem was to ask myself what I’d have to do to publish the next project.

The tasks differed, a reviewer intervened and the agent in the last trial started with working code. I didn’t run another blind trial with the final version of the instructions either. The results let me explain what went wrong and what I changed. I’d struggle to make the case that better documentation alone accounted for the differences between attempts.

## The version you’re reading

For the final implementation, I asked the main agent to go back to the guides and original mockups. The trial code stayed in its own folders. One decision I took away from the exercise was that adding a project should be as simple as writing a file.

You can see how that worked out by following this article from source to screen. It starts in `src/content/en/blog/spec-driven-development.md`. The front matter holds the title, summary, date and `slug`. Below that, I write the text you’re reading.

At build time, Astro validates those fields. The catalogue filters out drafts and future posts, works out the routes and checks for duplicates. The `[...path].astro` route picks the article template, which projects also use. The section the page belongs to determines the palette and the scene you see in the background.

My CV took a little longer to get there. In the first version, every responsibility had its own YAML field. The day I wanted to add a new section, I found myself doing exactly what had cost the agent a point in the last trial. I had to open the template.

Now I have one Markdown file per employer. To add a section, I write a heading and carry on underneath. Here’s what I write to get the performance chart on the [Experience page](/en/experience/#sql).

```md
:::comparison[Query response time]
before: 120
after: 5
unit: s
:::
```

And the same block works right here in an article.

:::comparison[Query response time]
before: 120
after: 5
unit: s
:::

## The check I’d missed

Things still went wrong after I’d declared the site finished. I asked the agent to make an expandable section of my CV open by default. It told me it had made the change and checked it. I opened the page on my machine. The section was still closed.

The agent had checked the compiled site. I was looking at the development server, which was still serving the old HTML. The Markdown processor had changed, but the content file was the same. When we looked at the server response, we saw that the tag was reaching the browser without the `open` attribute.

We ended up having Astro watch the processor file too and use a hash of its contents to invalidate the cache. Ever since then, when I read that a check has passed, I want to know which version it ran against.

Would I spend that much time writing specifications for a personal website again? It depends on the task. To choose an orbit, I’d ask for the slider again. To decide whether a project template was ready, I’d ask someone to try publishing a second project.

And to find out whether I could publish a blog post without touching a single line of Astro, I still had this one to write.
