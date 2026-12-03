#!/usr/bin/env python3
"""Lead magnet for v8/03-safe (CTA SAFE): a Claude prompt that checks a vibe-coded app for exposed secrets and data.
OpenAI help center (help.openai.com/en/articles/5112595): never deploy your key in client-side environments.
Then: node topdf.cjs safe-prompt.html "Vibe-coded app safety check - Claude prompt.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
PRE = 'pre{background:#111;color:#f3f3f1;padding:5mm;border-radius:3mm;font:9.4pt/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap}'
P = '''You are reviewing my app before I share it. It was built with an AI tool. Read the files I give you and find every place where a visitor, or anyone who opens the browser's developer tools or View page source, could see or use something they shouldn't:

1. Secret keys (OpenAI, Anthropic, Stripe, email, database service keys) in front-end code, in files sent to the browser, or in environment variables exposed to the client (for example names starting with VITE_, NEXT_PUBLIC_ or REACT_APP_).
2. Database tables a visitor can read or change without logging in (for Supabase: tables without Row Level Security or with policies that allow everyone).
3. Passwords, tokens or customer data printed in logs, error messages or API responses.
4. API routes that do something important (send email, charge money, call an AI model) without checking who is calling.
5. A .env file or any other file with keys that is committed to Git. If the repository is or was public, treat those keys as exposed, even if the file was deleted later: it stays in the commit history.

For each problem give: the file and line, why it matters in one plain sentence, and the exact fix. Then list the keys I should rotate (create new ones) because they were exposed. Start with the most serious problem.'''
doc = (f'<!doctype html><html><head><meta charset="utf-8"><title>Vibe-coded app safety check</title><style>{CSS}{PRE}</style></head><body><div class="page">'
       '<div class="kick">Vibe-coded app · safety check prompt</div><h1>Paste this into Claude<br><em>before you share the link.</em></h1>'
       '<p class="lead">Give Claude your project files (in a Project, or with Claude Code in the project folder) and paste the prompt below.</p>'
       f'<pre>{E(P)}</pre>'
       + ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in [
         ('A key was in the browser? Create a new one', 'Deleting it from the code is not enough: anyone may already have copied the old one. Revoke it and create a new key.'),
         ('Move AI calls to the server', 'OpenAI\'s help center says never to put your key in browsers or mobile apps. Call the AI from a server function and keep the key there.'),
         ('Run it again after every big change', 'Each time your AI builder rewrites the app, check again.')]) +
       '<div class="tip"><b>Claude finds, you decide.</b> Read each fix before applying it, and test the app afterwards.</div>' + foot(1, 1, 'Vibe-coded app safety check') + '</div></body></html>')
(HERE / 'safe-prompt.html').write_text(doc); print('ok')
