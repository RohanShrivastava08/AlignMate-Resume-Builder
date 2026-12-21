<h1 align="center">AlignMate</h1>

<p align="center">Build, refine and tailor a resume with a structured editor and AI-assisted feedback.</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-111827?style=flat-square&amp;logo=nextdotjs&amp;logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" />
  <img alt="Gemini" src="https://img.shields.io/badge/Gemini-4285F4?style=flat-square&amp;logo=googlegemini&amp;logoColor=white" />
  <img alt="Genkit" src="https://img.shields.io/badge/Genkit-475569?style=flat-square&amp;logo=firebase&amp;logoColor=white" />
</p>

<p align="center">
  <a href="https://align-mate-resume-builder.vercel.app/">Live demo</a> · <a href="#getting-started">Getting started</a> · <a href="https://github.com/RohanShrivastava08/AlignMate-Resume-Builder/issues">Report an issue</a>
</p>

![AlignMate application preview](https://github.com/user-attachments/assets/f5264748-7b71-4c71-9785-e558dbaca78b)

## Overview

AlignMate combines a structured resume form, real-time plain-text preview and Gemini-powered optimization. It helps job seekers review their resume and tailor its wording to a job description while retaining control of the final content.

## Key features

- Structured personal details, experience, skills, projects, education and optional sections.
- Live plain-text preview and clipboard or `.txt` export.
- AI-assisted optimization of existing resume text.
- Job-description-based tailoring and estimated ATS-style feedback.
- Resume review with suggested improvements.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Application | Next.js 15 · React 18 · TypeScript |
| UI | Tailwind CSS · shadcn/ui · next-themes |
| AI | Genkit · Google Gemini |
| Forms & schemas | React Hook Form · Zod |

## Architecture

```text
Resume form or existing text → Genkit optimization / tailoring / review → editable preview → text export
```

## Getting started

### 1. Clone and install

Use a compatible Node.js version (Node.js 22.12+ recommended) and npm. The repository includes a package lockfile.

```bash
git clone https://github.com/RohanShrivastava08/AlignMate-Resume-Builder.git
cd AlignMate-Resume-Builder
npm ci
```

### 2. Configure the application

Create `.env.local` in the repository root:

```dotenv
GOOGLE_API_KEY=your_google_ai_api_key
```

Obtain a Google AI API key and keep it server-side. The configured model is Gemini 3.8 Flash; model availability depends on your Google account. If necessary, review `src/ai/genkit.ts` and select a supported model.

### 3. Start the development server

```bash
npm run dev
```

Open `http://localhost:9002` (or the URL printed by the development server).

Optional: run the Genkit developer UI in a separate terminal using `npm run genkit:dev` or `npm run genkit:watch`.

## Usage

1. Fill in the structured resume form or supply existing resume text.
2. Use optimization or tailoring with a relevant job description.
3. Review all generated suggestions, verify claims and copy or download the final text.

## Project structure

```text
src/app/                              # App Router
src/components/AlignAiResume/          # Builder, form, preview and review modal
src/components/AlignAiResume/ResumeFormSections/
src/ai/flows/                          # Generate, optimize and tailor flows
src/ai/genkit.ts                       # Gemini configuration
src/lib/zod-schemas.ts                 # Form validation
docs/                                  # Project blueprint
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | `next dev --turbopack -p 9002` |
| `npm run genkit:dev` | `genkit start -- tsx src/ai/dev.ts` |
| `npm run genkit:watch` | `genkit start -- tsx --watch src/ai/dev.ts` |
| `npm run build` | `next build` |
| `npm run start` | `next start` |
| `npm run lint` | `next lint` |
| `npm run typecheck` | `tsc --noEmit` |

## Additional screenshots

<details>
<summary>View 5 additional project screenshots</summary>

![AlignMate screenshot 2](https://github.com/user-attachments/assets/c2ae5fbc-57bf-4f19-b4f1-74ae1a7b73be)

![AlignMate screenshot 3](https://github.com/user-attachments/assets/9ce7a0cd-981e-4d8e-be34-2bcc520619eb)

![AlignMate screenshot 4](https://github.com/user-attachments/assets/fd233ed4-d045-439a-bf7f-766effae344a)

![AlignMate screenshot 5](https://github.com/user-attachments/assets/8c901b93-4396-4368-bd30-cccde9c4a4ee)

![AlignMate screenshot 6](https://github.com/user-attachments/assets/5c910e29-4142-4869-aa9f-65152dbe4135)

</details>

## Notes and limitations

If Gemini 3.8 Flash reports a service-unavailable error, the application makes one attempt with Gemini 3.5 Flash-Lite. Availability and quota still depend on the provider.

ATS-style scores are AI estimates, not validated results from a commercial ATS. Plain-text export does not guarantee acceptance by every employer. Resume text sent to Gemini may contain personal information; avoid entering sensitive details you do not wish to share with the provider.

## Contributing

Issues and pull requests with a clear description are welcome. For larger changes, please discuss the proposal first.

## Author

**Rohan Shrivastava** · [GitHub](https://github.com/RohanShrivastava08) · [Portfolio](https://minimal-portfolio-ten-chi.vercel.app/) · [Peerlist](https://peerlist.io/rohansh08)
