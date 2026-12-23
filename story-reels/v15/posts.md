# v15 reels: captions and keyword DMs (EN)

Facts checked on 20.12.2026: LinkedIn Post Inspector re-reads Open Graph tags; Vercel keeps the vercel.app address live next to a custom domain and recommends a redirect (Vercel guide "Avoiding duplicate content with vercel.app URLs"); Lovable docs say other addresses redirect to the primary domain; Google's LCP thresholds are good at or under 2.5 s and poor over 4 s; OpenAI says sites that block OAI-SearchBot are not shown in ChatGPT search answers. Business names in VISIBLE are invented examples.

Schedule: one a day at 16:00 (Europe/Sarajevo), 22 to 27 December.

---

## 1. CARD (out/v15/card-en.mp4) – 22.12.

**Caption**

Paste your website link into a LinkedIn post. Don't post it. Look at the card.

No image or the wrong title means three tags are missing or wrong: og:image, og:title and og:description. Fix them, then run the link through LinkedIn's Post Inspector so it reads them again.

Comment CARD and I'll send you the tags to copy.

#linkedintips #webdesign #seo #websitetips

**DM (keyword CARD)**

Paste these into the head of your homepage and fill in your own text:

<meta property="og:title" content="Your Business: what you do, where">
<meta property="og:description" content="One sentence a customer cares about.">
<meta property="og:image" content="https://yourdomain.com/preview.jpg">
<meta property="og:url" content="https://yourdomain.com/">

Image: 1200 x 627 px (1.91:1), JPG or PNG.
Then open LinkedIn Post Inspector (linkedin.com/post-inspector), paste your link and press Inspect so LinkedIn reads the new tags.

Want me to check the rest of your site? Send me the link.

---

## 2. STAGING (out/v15/staging-en.mp4) – 23.12.

**Caption**

Your site has its own domain. The free address you started with might still be live.

Search site:vercel.app and your business name. Try netlify.app and lovable.app too. If your site shows up, search engines can treat it as a second copy, and visitors can land on the old one.

One redirect fixes it.

Comment STAGING and I'll send you the steps.

#vibecoding #vercel #seo #webdeveloper

**DM (keyword STAGING)**

Here are the steps:
1. Search Google for site:vercel.app yourbusiness. Try netlify.app and lovable.app too.
2. Vercel: Project Settings > Domains > Edit the .vercel.app domain > Redirect to your real domain.
3. Netlify: set your custom domain as the primary domain in Domain management.
4. Lovable: set your custom domain as the primary domain. Lovable redirects the other addresses to it.
5. Open the old address in your browser. It should land on your real domain.

Want me to check the rest of your site? Send me the link.

---

## 3. SPEED (out/v15/speed-en.mp4) – 24.12.

**Caption**

Paste your website into PageSpeed Insights. Ignore the big score. Look at Largest Contentful Paint.

It's how long your main content takes to show up on a phone. Google calls 2.5 seconds or less good and over 4 seconds poor. Often the cause is one huge image at the top.

Comment SPEED and I'll send you the three fixes to try first.

#pagespeed #corewebvitals #websitetips #webdesign

**DM (keyword SPEED)**

Three fixes to try first:
1. Find out what the LCP element is. In PageSpeed Insights, open the Largest Contentful Paint diagnostic. It names the element.
2. If it's an image: resize it to the size it is shown at, save it as WebP or AVIF and compress it.
3. Don't lazy-load that top image. Remove loading="lazy" from it and add fetchpriority="high".
Then run PageSpeed Insights again on mobile.

Want me to check the rest of your site? Send me the link.

---

## 4. READ (out/v15/read-en.mp4) – 25.12.

**Caption**

Take a screenshot of your homepage. Send it to Claude and ask it to read the page like a first-time customer: what do I sell, who is it for, what should I do next?

If Claude gets it wrong, a visitor in a hurry will too.

Comment READ and I'll send you the exact prompt.

#claudeai #aitools #webdesign #copywriting

**DM (keyword READ)**

Here's the prompt. Send it to Claude with a full-page screenshot of your homepage:

"Read this homepage like a first-time customer who has 10 seconds. Answer in three lines: 1. What do I sell? 2. Who is it for? 3. What should I do next? Then tell me which of the three was hard to figure out, and rewrite the headline and the button text so all three are obvious."

Do it with a phone screenshot too.

Want me to check the rest of your site? Send me the link.

---

## 5. LOST (out/v15/lost-en.mp4) – 26.12.

**Caption**

Type your website, a slash and any random word. That's your 404 page.

People land there after a broken link or a typo. A blank error and they leave. A good one says sorry, links to your main pages and shows how to reach you.

Comment LOST and I'll send you what to put on it.

#webdesign #ux #websitetips #webdeveloper

**DM (keyword LOST)**

What a good 404 page has:
1. One plain sentence: sorry, this page moved or doesn't exist.
2. Links to your 3 to 5 main pages.
3. How to reach you: phone, WhatsApp or a contact link.
4. Your normal header and footer, so it still looks like your site.
Where to change it: in WordPress your theme or page builder has a 404 template, Wix and Squarespace have a 404 page setting, Shopify has a 404 template in the theme editor.
Test it: type yourdomain.com/anything after every change.

Want me to check the rest of your site? Send me the link.

---

## 6. VISIBLE (out/v15/visible-en.mp4) – 27.12.

**Caption**

Ask ChatGPT for the best place for your service in your city. Are you on the list?

AI search can only recommend what it can find and read. Are your service and your city written plainly on your homepage? Does your robots.txt let OAI-SearchBot in?

Comment VISIBLE and I'll send you the five checks.

#aisearch #chatgpt #seo #localseo

**DM (keyword VISIBLE)**

Five checks:
1. Your service and your city are written in plain text on your homepage, not only inside an image.
2. Your robots.txt does not block OAI-SearchBot. OpenAI says sites that block it are not shown in ChatGPT search answers.
3. Your pages are on Google: search site:yourdomain.com.
4. Your Google Business Profile is complete: category, hours, service area, photos.
5. Your name, address and phone number are the same everywhere they appear online.
None of this guarantees a spot in AI answers. It makes sure AI search can find and read you.

Want me to check the rest of your site? Send me the link.

---

## 7. LINKS (out/v15/links-en.mp4) – 22.12. at 09:00 (answer to a comment, calmer motion)

Fact: Google's spam policies list buying or selling links for ranking purposes as link spam (developers.google.com/search/docs/essentials/spam-policies). Partner names and sites in the video are invented examples.

**Caption**

Someone asked: how do I get backlinks for my website?

Not by buying them. Google's spam policies call that link spam.

1. Ask the businesses you already work with (suppliers, partners, your local association) to link to you from their site.
2. Search Google for your business name. Find pages that mention you without a link and ask them to add one.
3. Make one useful page, like a price guide, that people want to share.

Comment LINKS and I'll send you the email to send.

#backlinks #seo #localseo #websitetips

**DM (keyword LINKS)**

Here's the email. Send it to a supplier, partner or association you already work with:

Subject: A link to us on your site?

Hi [name], we've worked together on [project or product] for a while. Would you add us to your partners or where-to-buy page, with a link to [yourdomain.com]? Here's a one-line description you can use: [Your Business: what you do, where].

For mentions without a link: search Google for "your business" -site:yourdomain.com, then send a short thank-you with the exact page and ask them to add the link.

Don't pay for links. Google's spam policies treat buying links for ranking as link spam.

Want me to check the rest of your site? Send me the link.

---

## 8. CODE (out/v15/code-en.mp4) – 28.12. at 16:00, "I built" series

Facts: our reels are HTML pages with one seek(t) function, rendered frame by frame with Playwright (headless Chromium) and joined with FFmpeg; voice from ElevenLabs with word timestamps; Claude writes the scene code. Code lines shown are from lib/poster.js, card-en/words.js and a real render log.

**Caption**

I built my Instagram reels in code. No video editor.

Every frame is a web page. One function sets everything for a moment in time, a headless browser takes a picture of every frame, and FFmpeg turns them into a video. The voice comes from a script, and each word lights up on its timestamp.

I describe the scene to Claude. It writes the code.

Comment CODE and I'll send you the prompt for your first scene.

#claudecode #vibecoding #aitools #webdeveloper

**DM (keyword CODE)**

Here's the prompt. Paste it into Claude:

"Build one HTML file, 1080 x 1920, that is a single animated scene for an Instagram reel. Put all animation in one function window.seek(t) that sets the whole page for time t in seconds. No CSS animations and no timers, so every frame renders exactly. The scene: [background, the text, what moves and when]. Add a slider to preview it. Then write a Node script that uses Playwright to call seek(t) for every frame at 30 fps, take a screenshot of each, and join them into an MP4 with FFmpeg."

Start with one 5-second scene. Add the voice after.

Want me to check your website too? Send me the link.

---

## 9. BRIEF (out/v15/brief-en.mp4) – 29.12. at 16:00, "I built" series

Facts: the z-one.dev project form asks three questions (What do you need? What should the website bring? When?) and builds a project brief on the side; the brief is put into the message of the contact step (site repo, src/components/site/project-configurator.tsx). Screens are real screenshots of a local build, with example answers.

**Caption**

I built a contact form that writes the project brief for me.

No empty message box. Three questions instead: what do you need, what should the website bring, and when. Every answer drops into a brief on the side, so the first message I get already says what the job is.

Copy the idea for your own form: ask what, why and when.

Comment BRIEF and I'll send you the three questions for your business.

#webdesign #contactform #ux #websitetips

**DM (keyword BRIEF)**

Three questions to put in your form instead of an empty message box:

1. What do you need? 4 to 6 buttons with your main services, plus "Something else".
2. What matters most? Let people pick several: price, speed, quality, a specific feature.
3. When? As soon as possible, in 1 to 2 months, later, flexible.

Then ask for name and email or phone, and put their answers into the message field, so every inquiry arrives as a ready brief. Tapping a button is easier than typing on a phone.

Want me to check your form? Send me the link.
