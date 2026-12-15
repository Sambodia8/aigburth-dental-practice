# Aigburth Dental Practice

**How do you help a nervous patient make that first call?** Give them a way to find out what a visit involves, what it might cost and who they’ll speak to, all before they pick up the phone.

Independent website concept by [Digital Weevil](https://digitalweevil.co.uk/) · Design, content structure and front-end development

[**Open the live preview ↗**](https://sambodia8.github.io/aigburth-dental-practice/)  ·  [First visit](https://sambodia8.github.io/aigburth-dental-practice/#new-patients)  ·  [Treatments](https://sambodia8.github.io/aigburth-dental-practice/#treatments)

[![Aigburth Dental Practice home page with the reception scene, two routes into the site and shortcuts for patients](screenshots/desktop.jpg)](https://sambodia8.github.io/aigburth-dental-practice/)

## Designing for the first visit

**Start with the patient’s question.** Someone looking for a family dentist and someone researching a particular treatment arrive with different needs. I gave new patients the most prominent button and kept “Explore treatments” alongside it. The strip below takes people straight to help with nerves, prices and directions.

**Make the setting feel familiar.** I carried the orange square from the practice mark through to the small section labels. The deep green type on a warm background and the reception scene give the page a quieter feel.

| Arriving on a phone | Checking the first-visit fee |
| --- | --- |
| [![Mobile home page with the phone button and address visible](screenshots/mobile.jpg)](screenshots/mobile.jpg) | [![First-visit questions with the fee answer expanded and keyboard focus visible](screenshots/visit-mobile.jpg)](screenshots/visit-mobile.jpg) |
| The address sits above the image. Calling reception takes one tap from the header. | Six short questions keep the list easy to scan. A patient can open one answer and still see the call button. |

## Making the treatment list easier to scan

I grouped services by what people want help with, starting with everyday care. Large section numbers mark progress down the page. The headings and short descriptions carry the meaning even when motion is reduced.

[![Everyday care section with a large 01 and concise rows for examinations, hygiene and Denplan](screenshots/care-desktop.jpg)](https://sambodia8.github.io/aigburth-dental-practice/#treatments)

## Inside the build

- [HTML](index.html) uses native disclosure controls for the first-visit questions.
- [CSS](styles.css) handles the responsive layout and locally hosted type. [Navigation](site.js) supports closing the mobile menu with Escape.
- [The treatment counter](sticky-step-counter.js) adds scroll feedback to the [numbered sections](sticky-step-counter.css).

No build step is needed. From the repository root, run `python -m http.server 8080 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8080/).

---

This independent design study uses illustrative imagery, including AI-generated photography. The preview contains real contact links. Confirm current fees and services with the practice. Branding and imagery remain the property of their respective owners.
