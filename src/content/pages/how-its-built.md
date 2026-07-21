---
title: "How I built this site"
description: "How and why I built the site like this"
---

I built this site with [Astro](https://astro.build/).

I work on it locally, make changes to the code and content, and push those changes to a GitHub repository. A GitHub Actions workflow builds the site and publishes it to GitHub Pages. The domain is registered separately.

It's not an exotic technology, or an exciting looking website. 

The reason I chose this setup is more interesting to me.

## Learning by building something I care about

I'm not a developer.

But I work with technical products and technical people, and much of my career has involved understanding complex systems well enough to explain them, position them, and help people make decisions about them.

I could have used a no-code website builder. I've built lightweight websites with WordPress, Joomla, and Squarespace before. I know enough HTML and CSS to make small changes and enough about websites to have done some freelance work.

I chose Astro because I wanted to understand a little more about what happens underneath the abstractions I normally work with, because I want to be a better technical collaborator.

There's a difference between knowing what a repository, a build process, a deployment workflow, or a DNS record is supposed to do and actually having to make one work.

This site gives me a reason to do the latter.

## What I'm learning

### Technical understanding is different from technical familiarity

I've worked around many of these concepts before.

I spent part of my career in product management at a domain registrar, so DNS and CNAME records are not new concepts to me, nor are HTML and CSS. 

But concepts become more concrete when you start trying to solve real problems with them, and when something depends on you getting them right.

This project is a forcing function to take things I have encountered abstractly and understand them well enough to use them.

### Small projects are good places to be a beginner

I don't need to understand everything Astro can do. I do need to understand enough to make this site work, and enough to troubleshoot a failed deployment. I'm not trying to become a developer, and this project gives the learning a boundary.

That is useful because technical systems can feel infinite. There is always another framework, another tool, another layer of abstraction to learn. A real project gives me a bounded, practical question: **What do I need to understand to solve the problem in front of me?**

### I'm learning to ship before I perfect

I intentionally chose Astro as a relatively lightweight way to get something online. More than a technical decision it was a decision about my own tendencies.

My instinct is to make things good. That can be useful, but it can also become a reason not to finish. I could spend time comparing themes, redesigning the layout, choosing fonts, and adjusting visual details. Some of those changes would improve the site, and all of them would delay shipping.

This site is an exercise in letting "good enough" win occasionally. 

The challenge is not knowing that perfectionism can slow you down. The challenge is recognizing when you are using quality as an excuse to avoid finishing.

## Things I've broken

Having experience with Wordpress and other CMS, my first version of the site used a different theme, and I assumed I could change it later without significant consequences. The structure and assumptions built into the theme were different enough that I eventually had to rebuild from scratch. I already know foundational decisions are expensive to change later; it's a good reminder to ask the question: what decisions are actually foundational?

My first push to GitHub also failed after I modified parts of the theme and changed the font. A name change to a variable in one place meant tracking down the other places where the template expected the original name. It wasn't a sophisticated technical problem, but a broken system forces you to develop a better mental model of how the pieces fit together. Making the change is the easy part; what's difficult is understanding the relationships well enough to predict the consequences.

## The point of all this

People often take technical fluency to mean knowing the right tools, commands, or terminology. I think it's also partly about developing the confidence to get close to a system you don't fully understand – to see how it behaves, why it breaks, and how to fix it. That's something that applies beyond a simple website, and it's a good muscle to keep exercising.