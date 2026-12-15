# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JavaScript (no framework, no build step). Hosted free on GitHub Pages at lmerchands.github.io. Chosen by the user.

## Users

Two audiences, two routes.
- `/` Hiring managers and technical leads in AI, Data and Automation (often international, reading in English). They skim for evidence: what was built, with which stack, what it measured, whether it was deployed. Job to be done: decide in about a minute whether this person is worth passing to a recruiter.
- `/services` Owners of small businesses in Bogota, Colombia, reading in Spanish on a phone. Job to be done: understand what is offered, what it costs, and leave contact details without friction.

## Product Purpose

A personal portfolio for Juan Merchan, a data scientist moving toward ML Engineer (designing models from data and deploying them), who also starts freelancing building websites and spreadsheet-to-database migrations for local businesses. Success: a hiring manager recommends him to recruiters; a local business owner fills in the three-question form so he can call them.

## Positioning

An ML practitioner who ships: public repos with real pipelines (PySpark Medallion, SARIMA and portfolio optimisation toolkit, reinforcement learning, a regulatory-transparency analysis with a live site). For businesses, the same data discipline applied to small-business sites and data systems, with a free-if-you-hire diagnostic.

## Operating Context

Visitors arrive from LinkedIn, GitHub and the CV (the URL goes in all three). Content is trilingual: English by default, Spanish, Portuguese (Brazil is a large remote-work market). A public CV PDF per language is offered for download.

## Capabilities and Constraints

- Languages EN (default), ES, PT with a selector top-right; choice persists.
- Theme follows the visitor's local time: dark from 18:00, light in daytime; a manual choice always wins and persists.
- Motion allowed, must honour prefers-reduced-motion. A specific animation idea will arrive later from the user.
- Contact for hiring: email jmerchan.ds@gmail.com and LinkedIn linkedin.com/in/juan-merchan-ds. No phone, no address, no national ID.
- Contact for businesses: a Google Form with three questions about their business (URL pending from the user); the user calls them back.
- Services offered: landing page, catalogue, bookings, scaling a data-management system (spreadsheets to database). Area: Bogota. Pricing model: a paid diagnostic whose price is discounted from the project if hired. Amounts are undecided.
- Title wording (Data Scientist vs ML Engineer) is leaning ML Engineer; confirm before publishing.

## Brand Commitments

Name: Juan Merchan. Bogota, Colombia. Design family: the Anthropic design language from VoltAgent/awesome-design-md (design-md/anthropic), recoloured blue for `/` and sage-and-blue for `/services`. LinkedIn banner (local/banner/banner_linkedin.html in the EmpleosClaude project) is the base for the hero visual.

## Evidence on Hand

Public GitHub repositories of lMerchands: ab-aws-guardrail-engine (no README yet), portfolio-labkit, AnalisisSeguros (live demo https://lmerchands.github.io/AnalisisSeguros/; README cites 38 entities: 25 general insurers and 22 life insurers), SECOPII-Data-Analysis-PySpark, Medallion-Pipeline-PySpark, RL-Pendulum-SAC. Almost no numeric results are documented in the READMEs; none may be invented. No client case study yet. No testimonials. No photo. Private repos stay hidden until the user chooses.

## Product Principles

1. Evidence over adjectives: every claim links to a repo, a demo or a stated number; absence is shown honestly (for example "documentation in progress").
2. Two routes, two messages: never mix the hiring pitch and the services pitch on one screen.
3. Quiet and legible: reading comes first, motion supports it.
4. Respect the visitor's choices (language, theme, reduced motion) and their privacy (no trackers).

## Accessibility & Inclusion

WCAG AA contrast in both themes, keyboard navigable, visible focus, honours prefers-reduced-motion, correct `lang` attribute per language.
