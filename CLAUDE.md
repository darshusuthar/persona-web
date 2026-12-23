@AGENTS.md

# Project notes: Darshan Suthar's portfolio (darshansuthar.me)

Next.js 16 (App Router, Turbopack) with a Supabase CMS. These notes are the working knowledge from earlier sessions, so any Claude account or machine can pick up from here.

## Where content lives

Some copy is **in code**, and the rest is **in Supabase**. Check both before saying something "isn't on the site".

In code:
- Home hero copy and logo row: `components/home/HeroIntro.tsx` (logos in `lib/brands.tsx`; four flipping photos in `HeroPhotos.tsx`, whose captions are hidden dummies)
- Home order (`app/page.tsx`): HeroIntro → Shipped work (`#work`, `WorkCards.tsx`) → `FounderSection.tsx` (teem.fit) → `ProduxSection.tsx` (studio and testimonials) → `YouTubeSection.tsx` (podcast) → Footer
- Testimonial names, roles and quotes: `components/home/TestimonialQuotes.tsx` (`PEOPLE` map, transcribed from the videos)
- Case study Problem / Solution / Result cards and copy fixes: `lib/caseOverview.tsx` (`OVERVIEW`, `COPY_FIXES`), rendered by `components/CaseStudyView.tsx`
- **Roles have one source:** `role` in `lib/caseOverview.tsx` drives the home card and the case study header's Role (the DB `role` column is only a fallback). Aspora and ImpactCraft: Lead Designer · Meesho: Product Designer · Sensibull: Founding Designer.
- Case study trailers ("Watch a story instead" button under the subtitle, on all four case studies): scenes in `components/trailer/impactcraft.tsx`, `aspora.tsx`, `sensibull.tsx` and `meesho.tsx`, each with a colour set via `theme` (purple by default, gold, orange, pink). Scenes several stories share (what testing changed, screenshot panels with a spotlight, user cards) live in `draw.tsx`. Player in `CaseTrailer.tsx` (add a slug to `TRAILERS` for more), styles in `app/trailer.css`. Their copy repeats facts from the case studies, so keep them in step. Aspora results aren't in yet, so its story ends on the PRD targets.
- Case study header: a very soft wash of the product's brand colour (`color` in `lib/brands.tsx`) fades down from the top and scrolls away with the header (`.cs-tint` in `app/work/case-study.css`).
- Closing testimonial video on a case study (ImpactCraft: Girish, Aspora: Ashutosh), after the takeaways: `components/CaseTestimonial.tsx` (add a slug to `TESTIMONIALS` for more). Plays muted once in view, "Play with sound" restarts it. Videos live in Supabase Storage under `media/testimonials/`.
- ImpactCraft's emotional journey graph: `components/EmotionJourney.tsx` draws it from the "Stage | What the CSM felt" table in the CMS (feelings and their heights are in `MOODS`; an unknown feeling falls back to the plain table).
- ImpactCraft's research visuals (who we spoke to, how the research ran): `components/ResearchMap.tsx`, drawn from two markdown tables; for now those tables sit in `COPY_FIXES`.
- Aspora's product map under Overview (three products, the Aspora home, three ways into gold): `components/AsporaMap.tsx`, drawn from a markdown table that sits in `COPY_FIXES` with the one-paragraph Overview. It uses the real app screens from Supabase Storage; the home's carousel (banking, then a gold widget that differs by user) and bottom navigation are drawn on top, and the gold widget's design is a stand-in. The rings are placed in % of each screen.
- Aspora's problem (one sentence over 100 dots, business and user side by side), its goals, and the opportunity bars: `components/GoldSignals.tsx`, drawn from markdown tables in `BLOCK_SWAPS`; the CMS stats block they replace is in `BLOCKS_HIDDEN`. The goals repeat the "Success measures" targets, so keep them in step.
- Aspora's research method, cohorts and "What we wanted to know": `components/ResearchCohort.tsx`, from tables in `BLOCK_SWAPS`. **Unconfirmed:** the 12 users, the 6 / 3 / 3 split and the three groups were proposed from the metrics. Numbers written as "6?" show as yellow placeholders; drop the "?" once Darshan confirms.
- Case study CSS stays loaded after leaving the page, so new class prefixes must not match site-wide ones (`ap-` is the navbar).
- Aspora's big screen groups open on four key screens with a "See all states" button (`components/ScreenGroup.tsx`; which four is set in `GROUP_KEYS`). Its decisions show the two options stacked beside the screen, with one line under the title from `DECISION_SUBTEXT`.
- Aspora's "What we cut from v1" is a set of tabs that move on by themselves (`components/AutoTabs.tsx`), made from ordinary CMS blocks listed in `BLOCK_TABS`. They stop once the reader picks one.
- Aspora has **five** directions, not six: "Processing everything" is hidden, on the page and in the story.
- Aspora's "Success measures" (was "How we validated it"), "The unglamorous half" and the hidden "Pay" moment are set in `BLOCK_SWAPS` and `BLOCKS_HIDDEN`. The proposed direction has **four** moments (no Pay), on the page and in the story.
- ImpactCraft's key design decisions cards: `components/KeyDecisions.tsx`, drawn from a markdown table that `BLOCK_SWAPS` (`lib/caseOverview.tsx`) puts in place of Girish's text quote, above Takeaways.
- ImpactCraft's prioritisation map (signal types by how soon and value at stake, under the final screen): `components/PriorityMap.tsx`, drawn from a markdown table that `BLOCKS_AFTER` (`lib/caseOverview.tsx`) adds after that image.
- ImpactCraft's card states sheet (`public/images/case-studies/ic-card-states.webp`, 2000 px wide; a larger export would be sharper) also comes from `BLOCKS_AFTER`. Its `pan` flag makes it swipe sideways inside its frame on phones.
- ImpactCraft's final screen is a silent recording (`public/videos/ic-priorities.mp4`, via `BLOCK_SWAPS`), played by `components/DemoVideo.tsx` with a play button and timeline in a bar below the picture. Mac screen recordings can be HDR and HEVC: convert to SDR H.264 first, or whites look grey and some browsers won't play them.
- Girish's quote (story, home card) has one source: `lib/quotes.ts`.
- teem.fit page: the two-phase scope is `components/teem/TeemPhases.tsx` (phase 2 is marked Planned); its faces and icons are shared with the story from `components/teem/art.tsx`. After it, `components/teem/TeemJourney.tsx` tells how phase one came together on scroll: beats in `BEATS`, and each node says where it sits at each beat. It replaced the "Zero to one journey" card stack (`TeemStack.tsx`, no longer used).
- Case study phone screens (Aspora's groups) are sized by `--pw` in `app/work/case-study.css`, which follows the window's height so a whole screen fits in view. Very long screens are cut to a phone's height with a "See full screen" label, and scroll when zoomed.
- Nav items: `components/Nav.tsx` (Home, Case studies → `/#work`, Darshan's Diary → `/podcast`, About; Thoughts is hidden, commented out)
- Share card: `app/opengraph-image.tsx` (photo `assets/og/portrait.jpg`, Poppins fonts in `assets/og`); metadata in `app/layout.tsx`
- Redesign styles: `app/feedback.css`. Case study page styles: `app/work/case-study.css`

In Supabase:
- Case study bodies, as block lists (`lib/blocks.ts`): `text` {markdown, tag, tone, anchor, nav, navHideMobile}, `image`, `gallery`, `stats`, `quote`, `decision`, `insight`. The case study section menu is built from text blocks that have both `nav` and `anchor`.
- Podcast episodes, About chapters and Thoughts posts.

## Changing the database

The app's anon key is **read-only**. Database changes are delivered as SQL files in `supabase/`, and Darshan runs them in the Supabase SQL editor.
- Put JSON in dollar-quoted strings, and escape semicolons inside it as `;`. Otherwise Supabase shows a false "UPDATE without WHERE" warning.
- To hand over a file, copy it to the clipboard with `LANG=en_US.UTF-8 pbcopy < supabase/<file>.sql`.
- After Darshan runs it, verify against the live data, not just the file.

## Running and checking

- Dev server: preview config `dev` in `.claude/launch.json` (port 3000). `next dev` writes to `.next/dev`, so `npm run build` can run alongside it.
- Run `npm run build` before shipping; it must pass, including `/admin`.
- Check at phone width as well: no page may scroll sideways.
- The in-app browser pane sometimes doesn't repaint. Measure with JS, or scroll, rather than trusting a stale screenshot.

## Shipping

- Commit only when Darshan asks. Work on `main`.
- This shell has **no GitHub credentials** (an HTTPS push fails and there is no `gh`). Darshan pushes from **GitHub Desktop**, so never promise a push.
- The old `feedback` branch and its worktree at `../persona-web-feedback` were merged into main (commit 55349d7) and can be removed.

## Facts and copy rules

- 11 years in product design (started as a UI and front-end developer, 2015).
- Produx: design studio, Feb 2022 to now; team of 8 designers; 17 products (clients); 6 sectors.
- teem.fit: **1,000+** designers (not 2,000+); 20+ hiring teams; built from idea to launch with an extended tech team.
- Darshan's Diary podcast: 35+ episodes since September 2024.
- Sensibull: founding designer; Strategy Builder rebuilt around bullish, bearish and neutral; 350% paid-user growth in six months.
- Meesho: multi-supplier checkout with wishlist; daily orders up 11%. Case study date is **March 2022** (not August 2021).
- Aspora: Gold (buy flow, rewards, Gold SIP, delivery); gold users grew 3.8x.
- **Unconfirmed:** Meesho's 11% came "within three months" (used for now) or three weeks. Produx is "Present" on the resume but "Ran… for 5 years" on the site.

## Files outside git

`exports/` is gitignored on purpose, because the resume has Darshan's phone number:
- `exports/resume/Darshan_Suthar_Resume.pdf`, rebuilt from `exports/resume/source/` (`resume.template.html` and `photo.png`) with `zsh exports/resume/source/build.sh`. It must stay one A4 page.
- `exports/sensibull-wireframes/`: clean redraws of the Sensibull wireframes. They aren't on the site yet; they'd need uploading to Supabase Storage first.

## Open ideas (not agreed yet)

- A "Resume" link in the footer
- Moving the copy that's in code into the CMS
- Swapping the new Sensibull wireframes into that case study
