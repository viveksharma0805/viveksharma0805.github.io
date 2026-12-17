# Vivek Sharma, portfolio

Source for my portfolio site: **https://viveksharma0805.github.io**

Senior AI Consultant at Optum, working on generative AI for healthcare: RAG, LLM extraction and evals. Before that I built document AI in production at Inpute (ABBYY, Azure, Power Platform, OpenAI).

## What's on the site

- **Intro**: who I am, plus a short at-a-glance panel.
- **Lease to JSON demo**: hover or tap an extracted field to see the clause it came from (made-up parties).
- **Invoice demo**: three synthetic invoices with the output my extractor really produced (recorded, no live call), the validation checks and PASS / human review.
- **Selected client work**: four cases (Avolon, Ryanair, fuzzy matching, An Post). Each row opens into problem, what I built, the decision and the result.
- **AI Builder Lab**: my hands-on AI projects, each with an eval.
  - [hello-ai-apis](https://github.com/viveksharma0805/hello-ai-apis): Claude and OpenAI from one Python script.
  - [invoice-extractor](https://github.com/viveksharma0805/invoice-extractor): PDF invoice to validated JSON, 4 models compared on 28 synthetic invoices.
- **How I work, lessons, also shipped, career path, now, contact.**
- Dark by default, with a light mode switch.

## How it's built

- One static `index.html`: plain HTML, CSS and a little vanilla JavaScript. No framework, no build step.
- Hosted free on **GitHub Pages** from the `main` branch. Every push to `main` updates the live site.
- The contact form posts to Web3Forms. Its access key is public by design (it only allows sending to my inbox).

## Run it locally

```powershell
start index.html
```

## Rules I follow

- No client data, client code or internal screenshots. Demo documents are public or synthetic.
- No API keys in this repo.
