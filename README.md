# Vivek Sharma, portfolio

Source for my portfolio site: **https://viveksharma0805.github.io**

Senior AI Consultant at Optum, working on generative AI for healthcare: RAG, LLM extraction and evals. Before that I built document AI in production at Inpute (ABBYY, Azure, Power Platform, OpenAI).

## What's on the site

The home page is a short summary in six numbered sections. The detail lives on one case-study page per project.

- **Hero**: one line ("I turn messy invoices / leases / forms / documents into decisions", typed out), two sentences, photo.
- **01 About me**: who I am, an at-a-glance panel, and one personal line.
- **02 Selected client work**: four cards (Avolon, Ryanair, fuzzy matching, An Post), each linking to its case study.
- **03 AI Builder Lab**: my hands-on AI projects, plus the invoice demo: three synthetic invoices with the output my extractor really produced (recorded, no live call), the checks and PASS / human review.
- **04 How I work**: four things I help with, each with the habit behind it.
- **05 Experience**: career path, what I'm doing now, smaller pieces of work.
- **06 Contact**: links and a contact form.

Case studies (same template: problem, how it works step by step, the decision that mattered, result):

- `work/avolon.html` (with the lease-to-JSON demo: hover or tap a field to see its clause, made-up parties)
- `work/ryanair.html`, `work/fuzzy-matching.html`, `work/an-post.html`
- `lab/invoice-extractor.html` (Lab 01, with the eval results)

Light "paper" theme by default, with a dark mode switch.

## How it's built

- Plain HTML pages, one shared `style.css` and one small `site.js` (theme switch, typing animation, demos, contact form). No framework, no build step.
- The typing animation is skipped for visitors who turn on "reduce motion", and screen readers get the full sentence.
- Hosted free on **GitHub Pages** from the `main` branch. Every push to `main` updates the live site.
- The contact form posts to Web3Forms. Its access key is public by design (it only allows sending to my inbox).

## Run it locally

```powershell
start index.html
```

## Rules I follow

- No client data, client code or internal screenshots. Demo documents are public or synthetic.
- No API keys in this repo.
