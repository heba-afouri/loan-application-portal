# LoanFlow

[Open the demo](https://heba-afouri.github.io/loan-application-portal/) · [Explore the React source](src/)

A React 19 form that checks applicant details and presents feedback in a dialog. This is a UI exercise. Use fictional data only. No credit decision is made.

## Try the boundaries

| Field | Accepted input | Cases to compare |
| --- | --- | --- |
| Full name | At least two characters | A and Alex |
| Age | 18 through 100 | 17, 18, 100 and 101 |
| Phone | 10 to 12 digits | Nine digits and ten digits |

Leave a required field empty to check the disabled submit state. Then complete the form and compare the feedback for valid and invalid values.

## Implementation

React controls the form inputs. UserContext shares profile information across components, while a modal presents the result of validation. Vite builds the static demo for GitHub Pages.

## Run locally

Use Node.js 22 and npm from the repository root.

~~~sh
npm ci
npm run dev
~~~

Built by [Heba Afouri](https://github.com/heba-afouri).
