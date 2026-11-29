# Stickman story channel: setup guide

Status: 2026-11-30. **Chosen name: Stickbelievable (@Stickbelievable)**, owner-picked 2026-11-30.

## 1. Name and handle

Checked 2026-11-30. Both tests were run: the handle page doesn't exist (YouTube returns "not found"), and no channel with the same name
shows up in YouTube's channel search. YouTube's handle box gives the final answer.

| Name | Handle | Why |
|---|---|---|
| **Stickbelievable** (recommended) | @Stickbelievable | "Stick" + "unbelievable": stickman + true stories too strange to believe. One made-up word, easy to remember and search. |
| Stickredible | @Stickredible | "Stick" + "incredible". Same idea, a bit shorter. |
| Unbelievastick | @Unbelievastick | Funny, but longer and harder to spell. |

Backup handle if the main one is gone: @StickbelievableStories (also free).
Taken: Stick to the Story, Ink and Irony, Stick Tales, The Unlikely Inventor, Sketchy History, Stick Figure History,
Sticky History, Inked Oddities and the other first-round ideas.

## 2. Creating the channel (the owner does these steps; Claude can't sign in for you)

1. Go to **youtube.com** and sign in with your Google account.
2. Profile picture (top right) → **Settings** → **Add or manage your channel(s)** → **Create a channel**.
   This makes a **Brand Account** channel. It's separate from your personal name, can hold several channels,
   and lets you add helpers later.
3. Type the channel name and the handle from the table above, then click **Create**.
4. Verify the channel with your phone at **youtube.com/verify**. This unlocks custom thumbnails, videos over 15 minutes and live streaming.
5. **YouTube Studio → Settings:**
   - **Channel → Basic info:** country = your country of residence (this decides payments and tax).
     Keywords: see section 4.
   - **Channel → Advanced settings → Audience:** **"No, set this channel as not made for kids."**
     This matters: cartoon stickmen can look like kids' content, and "made for kids" turns off comments, end screens and most ad money.
   - **Upload defaults:**
     - Category: **Education**. Language: English. Caption certification: none.
     - Visibility: Private. Upload, check, then publish.
     - Tags: section 4.
     - Description template: the source block from section 3.
     - Altered content: **"No"**. It's clearly a cartoon, and an AI narrator voice telling a true story doesn't need the label.
       Answer "Yes" only if a video shows a real person saying or doing something they didn't.
6. **Customization → Branding** (files ready in `docs/stickbelievable/branding/`, star = Option A "The Scarf", picked 2026-11-30):
   - Picture: `profile-800.png`
   - Banner image: `banner-2560x1440.png` (`banner-safe-area-guide.png` shows the part every device sees)
   - Video watermark: `watermark-150.png`, display "End of video"
7. **Customization → Layout:** turn on "Channel trailer" later, once there's a good long video.

## 3. Channel description (draft)

> True stories too strange to make up, told by a stickman in under a minute or in ten.
> The actor who invented the parachute. The ship that sank at the dock. The man who walked on water.
> Every story is researched, every source is in the description, and every video ends with how it still
> affects your life today.
>
> New Shorts every week · long stories on weekends

Per-video description block:
```
SOURCES
• ...
Animation: hand-built 2D in code. Narration: <voice credit>.
```

## 4. Keywords and tags

Channel keywords: `true stories, history, inventions, inventors, untold history, weird history, stickman animation,
animated history, survival stories, engineering disasters, history explained`

Per-video tags: the person's name, the invention or event, the year, plus 3–4 channel keywords.

## 5. Making money (YouTube Partner Program; check the latest rules in YouTube Studio → Earn)

- **First level (fan funding, shopping):** 500 subscribers + 3 public uploads in the last 90 days + either
  3,000 long-video watch hours in 12 months **or** 3 million Shorts views in 90 days.
- **Full level (ad money):** 1,000 subscribers + either 4,000 long-video watch hours in 12 months
  **or** 10 million Shorts views in 90 days.
- Ad money from long videos is far higher than from Shorts. That's why long videos stay the main goal after the test.

## 6. The test (Shorts first)

- **What:** 6 Shorts, 50–65 seconds, vertical. Every story is a real person with a twist (the type that got 1M+ views in the example channel).
- **When:** 3 per week for 2 weeks (for example Tue / Thu / Sat). Then wait 7 days and read the numbers.
- **Numbers to watch** (YouTube Studio → each Short → Analytics):
  - **"Viewed vs. swiped away"**: aim for 70% or more viewed. This is the hook test.
  - **Average percentage viewed**: aim for 80% or more. This is the story test.
  - **Subscribers gained per Short.**
- **Then:**
  - **The Shorts work:** turn the best-performing story into the first 6–10 minute video. Long videos become the main uploads, plus 2–3 Shorts from each.
  - **They don't:** change the hooks or the topic type and test again before making long videos.
