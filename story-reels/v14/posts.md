# v14 reels: captions and keyword DMs (EN)

Facts to keep straight before posting: every claim below is in the video and was checked against the platform docs we know of. Paths are defaults and can differ per setup.

---

## 1. WWW  (out/v14/www-en.mp4, 27.2 s)

**Caption**

Type your website with www and without it. Both should open the same page.

If one of them shows an error, everyone who types it that way lands on nothing. People type it both ways: from a flyer, a business card, from memory.

The fix is one DNS record and one redirect at your host.

Comment WWW and I'll send you the steps.

#websitetips #webdesign #dns #webdeveloper

**DM (keyword WWW)**

Here are the steps:
1. Open both versions of your site: yourdomain.com and www.yourdomain.com.
2. At your domain/DNS provider, make sure the www name points to your site (usually a CNAME record for "www" pointing to your main domain or to the address your host gives you).
3. At your host, set a 301 redirect so one version always sends people to the other.
4. Test both again, on your phone too.

Want me to check the rest of your site? Send me the link.

---

## 2. SITEMAP  (out/v14/sitemap-en.mp4, 29.3 s)

**Caption**

Type your website, then /sitemap.xml. You should see a list of your pages.

That list helps Google find all of them. Error? Try /sitemap_index.xml. Still nothing? Then Google has to find every page through links, and new pages can show up slower.

Most website builders make one for you. You submit it once in Google Search Console.

Comment SITEMAP and I'll send you the steps.

#seo #websitetips #googlesearchconsole #webdesign

**DM (keyword SITEMAP)**

Here are the steps:
1. Find your sitemap. Common addresses: /sitemap.xml, /sitemap_index.xml (Yoast and similar plugins), /wp-sitemap.xml (WordPress without an SEO plugin).
2. Open Google Search Console and add your site if it isn't there yet.
3. Go to Indexing > Sitemaps, paste the sitemap address, press Submit.
4. Check back in a few days: the status should say Success.

Want me to check the rest of your site? Send me the link.

---

## 3. CONSOLE  (out/v14/console-en.mp4, 23.8 s)

**Caption**

Built your app with Lovable, Bolt or Cursor? Open it in Chrome. Right-click, Inspect, Console.

Red lines are errors. Some are harmless. A red line on your signup page can mean the form never sends, and your visitors won't tell you. They just leave.

Copy the red text into Claude and ask what it breaks.

Comment CONSOLE and I'll send you the prompt.

#vibecoding #aitools #webdeveloper #lovable

**DM (keyword CONSOLE)**

Here's the prompt. Paste it into Claude together with the red text from your console:

"This error shows in the browser console of my web app. Explain in plain words what it breaks for a visitor, which file or part of the app it most likely comes from, and the smallest change that fixes it. If you need more code to be sure, tell me which file to paste."

Tip: test your signup, login and contact forms with the console open. Those are where silent errors cost the most.

Want me to look at your app? Send me the link.

---

## 4. GPTBOT  (out/v14/gptbot-en.mp4, 31.2 s)

**Caption**

Type your website, then /robots.txt. Look for GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot.

Those are AI crawlers. If one says Disallow, that bot is told to stay out. Sometimes on purpose, sometimes a host, plugin or CDN setting added it.

If you want ChatGPT search to show your site, OAI-SearchBot has to be allowed.

Comment GPTBOT and I'll send you the lines to check.

#seo #aisearch #chatgpt #websitetips

**DM (keyword GPTBOT)**

Lines to look for in yourdomain.com/robots.txt:

User-agent: OAI-SearchBot   (ChatGPT search)
User-agent: GPTBot          (OpenAI, model training)
User-agent: ClaudeBot       (Anthropic)
User-agent: PerplexityBot   (Perplexity)

Under each one, "Disallow: /" blocks the whole site and "Allow: /" lets it in. If you want to appear in ChatGPT search, OAI-SearchBot should not be disallowed. Blocking GPTBot (training) is a separate choice.

Also check your CDN: Cloudflare has an AI bot blocking setting that can block these regardless of robots.txt.

Want me to check the rest of your site? Send me the link.
