---
title: "Video Recon++"
slug: video-recon
canonical_url: https://strongcourage.github.io/posts/video-recon/
collection: Posts
published_at: 2022-12-09T00:00:00.000Z
updated_at: 2022-12-09T00:00:00.000Z
tags: []
excerpt: "Notes from bug bounty recon videos by TomNomNom, Jason Haddix, OrwaGodFather, RogueSMG and others: subdomain enumeration, URL collection, Google/GitHub dorking, JS monitoring and recon automation."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/video-recon/
- You are here: Home > Posts > Posts > Video Recon++

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

[Resources](#resources)[Recon shopify by TomNomNomDotCom](#recon-shopify-by-tomnomnomdotcom)[The Bug Hunter's Methodology v4.0 - Recon Edition by @jhaddix #NahamCon2020!](#the-bug-hunters-methodology-v4-0---recon-edition-by-at-jhaddix-hashtag-nahamcon2020)[Who, What, Where, When, Wordlist by @TomNomNom #NahamCon2020](#who-what-where-when-wordlist-by-at-tomnomnom-hashtag-nahamcon2020)[VIM tutorial: linux terminal tools for bug bounty pentest and redteams with @tomnomnom](#vim-tutorial-linux-terminal-tools-for-bug-bounty-pentest-and-redteams-with-at-tomnomnom)[Live Hacking On Indeed with Tess 💥 | Hacker2Hacker](#live-hacking-on-indeed-with-tess-hacker2hacker)[Free Automated Recon Using Github Actions | Ft. Project Discovery](#free-automated-recon-using-github-actions-ft-project-discovery)[Live Recon Techniques on Airbnb's Bug Bounty Program](#live-recon-techniques-on-airbnbs-bug-bounty-program)[Live Recon Stream #3: Tesla](#live-recon-stream-number-3-tesla)[Live Recon and Google Dorking on the Department of Defenses Vuln Disclosure Program with @thedawgyg](#live-recon-and-google-dorking-on-the-department-of-defenses-vuln-disclosure-program-with-at-thedawgyg)[OrwaGodFather Methodology](#orwagodfather-methodology) [1 - How I Found Bugs In Small Scope And Tips \[Think Out The House\]](#1---how-i-found-bugs-in-small-scope-and-tips-think-out-the-house)[2 - Deep Recon & Shodan](#2---deep-recon-and-shodan)[Shodan dorks](#shodan-dorks)[3 - Deep Recon & GitHub](#3---deep-recon-and-github)[4 - SQL Injection & Tools & Tips](#4---sql-injection-and-tools-and-tips)[Subdomain enum](#subdomain-enum)[Live bug bounty Recon bugcrowd programs by Rootreboot](#live-bug-bounty-recon-bugcrowd-programs-by-rootreboot)[Part1 - United Airlines](#part1---united-airlines)[Install censys](#install-censys)[Bug Bounty Methodology by #virdoex](#bug-bounty-methodology-by-hashtag-virdoex)[Sony on HackerOne & Report Origin IP bug](#sony-on-hackerone-and-report-origin-ip-bug)[Advance Recon : Rce methodology for beginners](#advance-recon-rce-methodology-for-beginners)[Deep Recon - with awesome tips to find P1 and easy hunting](#deep-recon---with-awesome-tips-to-find-p1-and-easy-hunting)[Hacker101 - JavaScript for Hackers (by TomNomNom)](#hacker101---javascript-for-hackers-by-tomnomnom)[Hacktify Cyber Security](#hacktify-cyber-security)[Mass Hunt Open Redirect with and without GF Patterns](#mass-hunt-open-redirect-with-and-without-gf-patterns)[Mass Hunt XSS with and without GF Patterns](#mass-hunt-xss-with-and-without-gf-patterns)[The Mass Hunt XSS Technique Bug Bounty Hunters don't want you to know](#the-mass-hunt-xss-technique-bug-bounty-hunters-dont-want-you-to-know)[Concrete5 CMS : Identification, Mass Hunting, Nuclei Template Writing & Reporting](#concrete5-cms-identification-mass-hunting-nuclei-template-writing-and-reporting)[Mindmap for Bug Bounties & Pentesting](#mindmap-for-bug-bounties-and-pentesting)[Bugbounty Webinar - Recon,Live attacking, Tools | Live Bugbounty hunting | #SECOCEANS](#bugbounty-webinar---recon-live-attacking-tools-live-bugbounty-hunting-hashtag-secoceans)[Xss Using Automation | waybackurls + grep | Bugbountytrick |By-PJBorah](#xss-using-automation-waybackurls-grep-bugbountytrick-by-pjborah)[Automated XSS Finding for Bug bounty hunting : Param Spider , GXSS, Dalfox](#automated-xss-finding-for-bug-bounty-hunting-param-spider-gxss-dalfox)[My Bug Bounty Recon Methodology on H1 Ford by Ch1-R0n1n](#my-bug-bounty-recon-methodology-on-h1-ford-by-ch1-r0n1n)[Bug Hunting: Recon Methodology](#bug-hunting-recon-methodology)[live bug bounty random recon on Sony by Duniyar Fasaha](#live-bug-bounty-random-recon-on-sony-by-duniyar-fasaha)[live bug bounty recon at apple by rood](#live-bug-bounty-recon-at-apple-by-rood)[RECON PART2 WITH LIVE BUG by bugxploit](#recon-part2-with-live-bug-by-bugxploit)[IWCON2022 - Recon skills and tips by Orwa](#iwcon2022---recon-skills-and-tips-by-orwa)[IWCON2022 - Accessing Admin Panels by Ahsan Khan](#iwcon2022---accessing-admin-panels-by-ahsan-khan)[Github](#github)[Blind XSS](#blind-xss)[Open Ports](#open-ports)[Forced Browsing](#forced-browsing)[Tampering](#tampering)[Reading Source (JS)](#reading-source-js)[Response Manipulation](#response-manipulation)[HTTP Basic Authentication](#http-basic-authentication)[Misconfigured Jira](#misconfigured-jira)[Dehashed](#dehashed)[Red circleLIVE MENTOR SESSION: @TomNomNom](#red-circlelive-mentor-session-at-tomnomnom)[Videos by RogueSMG](#videos-by-roguesmg)[Guide to Failing at Bug Bounties - Initial Recon](#guide-to-failing-at-bug-bounties---initial-recon)[What after Recon? : URLs - Easy $$$](#what-after-recon-urls---easy)[What after Recon? - Sup Subdomains?!](#what-after-recon---sup-subdomains)[What after Recon? - Manual Hunting: Escaping the Recon Trap](#what-after-recon---manual-hunting-escaping-the-recon-trap)[What after Recon? - Demystifying JavaScript Files](#what-after-recon---demystifying-javascript-files)[No BS Guide - Better Subdomain Enumeration](#no-bs-guide---better-subdomain-enumeration)[No BS Guide - ADVANCED BURP (FREE) TRICKS FOR BUG BOUNTY](#no-bs-guide---advanced-burp-free-tricks-for-bug-bounty)[No BS Guide - Supercharge your Scripts with Xargs](#no-bs-guide---supercharge-your-scripts-with-xargs)[Live Bug Hunting with At0m](#live-bug-hunting-with-at0m)[Part 3](#part-3)[Part 2](#part-2)[Part 1](#part-1)[Recon Automation for Bug Bounties | Using Chaos Data-Set](#recon-automation-for-bug-bounties-using-chaos-data-set)[Live Recon on Epic's Games Bug Bounty Program](#live-recon-on-epics-games-bug-bounty-program)[Bug Bounty | Basic Recon Automation by Musab Khan](#bug-bounty-basic-recon-automation-by-musab-khan)[Offensive Recon - Bug Hunter's Playbook by Harsh Bothra](#offensive-recon---bug-hunters-playbook-by-harsh-bothra)[TODO: Hunting Evasive Vulnerabilities: Finding Flaws That Others Miss by James Kettle](#todo-hunting-evasive-vulnerabilities-finding-flaws-that-others-miss-by-james-kettle)[Video by Assetnote](#video-by-assetnote)[Bug Bounty Redacted #3: Hacking APIs & XSS, SQLi, WAF Bypass in a regional web application](#bug-bounty-redacted-number-3-hacking-apis-and-xss-sqli-waf-bypass-in-a-regional-web-application)[Web Application Penetration Testing (live) (recon) (dod)](#web-application-penetration-testing-live-recon-dod)[Advanced guide to find good bugs](#advanced-guide-to-find-good-bugs)[SQL injection](#sql-injection)[Thinking outside the box](#thinking-outside-the-box)[Video by krypt0mux](#video-by-krypt0mux)[BugBounty Tip 1: Scanning At Scale \[CIDR,Masscan, Logger++, Httpx\]](#bugbounty-tip-1-scanning-at-scale-cidr-masscan-logger-httpx)[Bugbounty Tip 2: Monitoring JavaScript With (GetJS,JSMon & Telegram)](#bugbounty-tip-2-monitoring-javascript-with-getjs-jsmon-and-telegram)[BugBounty Tip 3: Setting up Axiom In a VPS for Bugbounty](#bugbounty-tip-3-setting-up-axiom-in-a-vps-for-bugbounty)[Installing and Using XSSTron for Bug Bounties](#installing-and-using-xsstron-for-bug-bounties)[Learn with @DarkLotusKDB: Recon with Shodan & Spyse,XSS, Bypass OpenRedirects, SSRF, BugBunty Bot!!!](#learn-with-at-darklotuskdb-recon-with-shodan-and-spyse-xss-bypass-openredirects-ssrf-bugbunty-bot)[Subdomain Enumeration](#subdomain-enumeration)[Learn with @R0X4R: Recon Automation & How To Approach For Help!!.](#learn-with-at-r0x4r-recon-automation-and-how-to-approach-for-help)[Learn with @ManasH4rsh : Using Burp Like A Pro!!!](#learn-with-at-manash4rsh-using-burp-like-a-pro)[Learn With RogueSMG: Fuzzing Path For Finding Info Leaks and More !!](#learn-with-roguesmg-fuzzing-path-for-finding-info-leaks-and-more)[Bugcrowd Recon & Discovery](#bugcrowd-recon-and-discovery)[#NahamCon2022 - Jason Haddix (@jhaddix): The Bug Hunter’s Methodology: Application Analysis v1](#hashtag-nahamcon2022---jason-haddix-at-jhaddix-the-bug-hunter-s-methodology-application-analysis-v1)[Live API Bug Bounty Training - The Hacktivists](#live-api-bug-bounty-training---the-hacktivists)[Z-winK University - Bug bounty education](#z-wink-university---bug-bounty-education)[BB101#6: Recon & Approach](#bb101number-6-recon-and-approach)[BB101#17: Recon Subdomains with Intruder for Auth Bypass](#bb101number-17-recon-subdomains-with-intruder-for-auth-bypass)[BB101#18: Approaching a Public Target](#bb101number-18-approaching-a-public-target)[BB101#20: Rapidly Testing APIs for Broken Access Control](#bb101number-20-rapidly-testing-apis-for-broken-access-control)[BB101#21: Hacking Pinterest for Two Weeks](#bb101number-21-hacking-pinterest-for-two-weeks)[BB101#23: Hacking Methodology & Mindset](#bb101number-23-hacking-methodology-and-mindset)[Find XXE with BurpSuite Intruder Content-Type Scanning](#find-xxe-with-burpsuite-intruder-content-type-scanning)[Udemy: Recon for Bug Hunters and Penetration Testers](#udemy-recon-for-bug-hunters-and-penetration-testers)[Google Dorking](#google-dorking)[#NahamCon2022EU: Attacking Wide Scopes by @Hussein98d](#hashtag-nahamcon2022eu-attacking-wide-scopes-by-at-hussein98d)[Strategies](#strategies)[More subdomains](#more-subdomains)[Keep going deeper](#keep-going-deeper)[How to Find More Subdomains (Using Permutations)!](#how-to-find-more-subdomains-using-permutations)[FirstBloodv3-Finding Bugs in Realistic Environment (HackEvent Dec 2022) BugBountyHunter.com](#firstbloodv3-finding-bugs-in-realistic-environment-hackevent-dec-2022-bugbountyhunter-com)[ProgrammerBoy’s videos on TryHackMe Nahamstore](#programmerboy-s-videos-on-tryhackme-nahamstore)[TryHackMe-Nahamstore Bug Bounty Recon Part 1](#tryhackme-nahamstore-bug-bounty-recon-part-1)[TryHackMe-Nahamstore Bug Bounty Recon Part 2](#tryhackme-nahamstore-bug-bounty-recon-part-2)

## Resources

CHECK the following links that summarise quite a lot of RECON videos by different hackers.

-   [https://gist.github.com/ruevaughn/8a8e26533ffe495284e7531daad5d9d0](https://gist.github.com/ruevaughn/8a8e26533ffe495284e7531daad5d9d0)
-   [https://gist.github.com/ruevaughn/71d5e27da86190b1aae39f67724e991f](https://gist.github.com/ruevaughn/71d5e27da86190b1aae39f67724e991f)
-   20 Top Videos to Master Recon [https://github.com/NafisiAslH/KnowledgeSharing/blob/main/CyberSecurity/Web/100BugBountySecrets/secrets/secret05.md](https://github.com/NafisiAslH/KnowledgeSharing/blob/main/CyberSecurity/Web/100BugBountySecrets/secrets/secret05.md)
-   [https://gowthams.gitbook.io/bughunter-handbook/list-of-vulnerabilities-bugs/recon-and-osint/subdomain-enumeration](https://gowthams.gitbook.io/bughunter-handbook/list-of-vulnerabilities-bugs/recon-and-osint/subdomain-enumeration)

  

## Recon shopify by TomNomNomDotCom

-   Videos:
    -   [https://www.youtube.com/watch?v=SYExiynPEKM](https://www.youtube.com/watch?v=SYExiynPEKM)
    -   Bug bounties with Bash: [https://www.youtube.com/watch?v=s9w0KutMorE](https://www.youtube.com/watch?v=s9w0KutMorE)
        -   Slides: [https://tomnomnom.com/talks/bug-bounties-with-bash-virsec.pdf](https://tomnomnom.com/talks/bug-bounties-with-bash-virsec.pdf)
-   Scope: [https://hackerone.com/shopify?type=team](https://hackerone.com/shopify?type=team)
-   Create a file containing wildcard subdomains from the scope

```
shopifykloud.com
shopify.com
```

File: wildcards

var e=\[\];function t(t){if(t.dataset.htmlFrameAuto===\`done\`)return;t.dataset.htmlFrameAuto=\`done\`;let n=t.getAttribute(\`style\`)||\`\`;if(t.classList.contains(\`code-rendered-aspect\`)||n.includes(\`--html-frame-height\`)||n.includes(\`--html-frame-aspect-ratio\`))return;let r=t.querySelector(\`iframe.code-iframe\`);if(!r)return;let i=()=>{try{let e=r.contentDocument;if(!e||!e.body)return;let n=Math.max(e.body.scrollHeight,e.body.offsetHeight);if(!n)return;let i=Math.round(window.innerHeight\*.95),a=Math.min(Math.max(n+12,96),i);t.style.setProperty(\`--html-frame-height\`,\`${a}px\`)}catch{}};e.push(i);let a=()=>{i();try{let e=r.contentDocument;e&&e.body&&\`ResizeObserver\`in window&&new ResizeObserver(()=>i()).observe(e.body)}catch{}};r.contentDocument&&r.contentDocument.readyState===\`complete\`?a():r.addEventListener(\`load\`,a)}function n(){let e=document.querySelectorAll(\`\[data-html-frame\]\`);if(!e.length)return;if(!(\`IntersectionObserver\`in window)){e.forEach(t);return}let n=new IntersectionObserver((e,n)=>{for(let r of e)r.isIntersecting&&(n.unobserve(r.target),t(r.target))},{rootMargin:\`250px 0px\`});e.forEach(e=>n.observe(e))}var r=()=>\`requestIdleCallback\`in window?window.requestIdleCallback(n,{timeout:2e3}):setTimeout(n,200);document.readyState===\`complete\`?r():window.addEventListener(\`load\`,r,{once:!0});var i=0;window.addEventListener(\`resize\`,()=>{i&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>e.forEach(e=>e()))});

-   Use [tomnomnom/assetfinder](https://github.com/tomnomnom/assetfinder) to find domains/subdomains and use [tomnomnom/anew](https://github.com/tomnomnom/anew) to append lines from stdin to a file, but only if they don't already appear in the file. Outputs new lines to `stdout` too.

```
cat wildcards | assetfinder --subs-only | anew domains
```

-   Use [tomnomnom/httprobe](https://github.com/tomnomnom/httprobe) to take a list of domains/subdomains and probe for working http and https servers.
    -   Can check HTTP status on [https://httpstatus.io/](https://httpstatus.io/)

```
cat domains | httprobe -t 80 --prefer-https | anew hosts 
```

-   Use [Findomain/Findomain](https://github.com/Findomain/Findomain) : The complete solution for domain recognition. Supports screenshooting, port scan, HTTP check, data import from other tools, subdomain monitoring, alerts via Discord, Slack and Telegram, multiple API Keys for sources and much more.

```
findomain -f wildcards | tee -a findomain.out
```

-   Need to copy only domains/subdomains from `findomain.out` to file `from-findomain`, and use anew to add those new domains/subdomains to the existing file `hosts`

```
cat from-domain | anew domains | httprobe -c 50 | anew hosts
```

-   Use [tomnomnom/fff](https://github.com/tomnomnom/fff) for requesting a bunch of URLs provided on stdin fairly quickly. Here with delay 1ms between issuing requests and save responses to the folder `roots`, that consists of body (.body) and header (.header) of each request
    -   Focus on domains that contain a specific header parameters, like `Server-Timing` that are different from others
    -   `X-Shopify-Stage: canary / production`

```
cat hosts | fff -d 1 -S -o roots
```

-   Use [https://github.com/tomnomnom/hacks/tree/master/html-tool](https://github.com/tomnomnom/hacks/tree/master/html-tool) to take URLs or filenames for HTML documents on stdin and extract tag contents, attribute values, or comments.

```
cd roots
find . -type f -name *.body | wc
find . -type f -name *.body | html-tool tags title | vim -

# Remove redundant lines using vim
# % means current file, ! to run shell command
:%!sort -u
```

-   Interested in pages that return `403 Forbidden`

```
grep -Hnri '403 Forbidden' —-color=always
grep -Hnri '403 - Forbidden: Access is denied.' —-color=always
```

-   If don’t find anything interesting, run [tomnomnom/waybackurls](https://github.com/tomnomnom/waybackurls) to fetch all the URLs that the Wayback Machine knows about for a domain

```
waybackurls shopifykloud.com | tee -a urls
```

-   Also learn how to use [tomnomnom/gf](https://github.com/tomnomnom/gf) which is a wrapper around grep, to help you grep for things

```
gf aws-keys
gf urls | vim -
```

-   [tomnomnom/comb](https://github.com/tomnomnom/comb) to combine the lines from two files in every combination. Here we combine a list of common config files in `configfiles` with an interesting domain we’ve found and run `fff` to obtain responses (unfortunately, only got 404)

```
comb <(echo [interesting_domain]) configfiles | fff -s 200 -o configfiles -d 5 
```

-   As we found nothing, we can try to fuzz this domain using ffuf

```
ffuf -w raft-large-files.txt -u [interesting_domain]/FUZZ
```

-   Search for links with `?` using Vim, that have inputs by definition → view source → see whether the param is reflective → potential XSS / open redirect

```
:%!grep ?
```

-   For some interesting links, we can use waybackurls to craw all versions of those links → potentially find some thing new? or read js code that existed in the past but has been removed in the current version

```
waybackurls --get-versions '[the whole link or remove some params]'

waybackurls --get-versions '[the whole link or remove some params]' | fff -s 200 -d 10 -k -o site-js-versions
```

  

-   Use [https://github.com/tomnomnom/hacks/tree/master/inscope](https://github.com/tomnomnom/hacks/tree/master/inscope) (or maybe check [nil0x42/inscope](https://github.com/nil0x42/inscope) too) to quickly filter in-scope domains & urls for bug bounty. First, we need to create the file `.scope`, that is a copy of file `wildcards` but we need to modify it to match the template (need to understand?)

```
.*\shopifykloud\.com$
.*\.shopify\.com$
^shopifykloud\.com$
^shopify\.com$
```

File: .scope

```
gf urls | inscope
```

-   Search engine for threats using [https://www.threatcrowd.org](https://www.threatcrowd.org/), then enter `shopify.com`
-   Check [tomnomnom/meg](https://github.com/tomnomnom/meg) that can fetch many paths for many hosts; fetching one path for all hosts before moving on to the next path and repeating - without killing the hosts
-   Using google dork to understand something new about the target, for example search for `podid`

```
site:shopify.com podid
```

  

-   Port Scan, Probe & Directory Brute Force with [projectdiscovery/httpx](https://github.com/projectdiscovery/httpx)

```
cat domains.txt | httpx -nc -silent -p 80,443,8080,8443,9000,9001,9002,9003 -path wordlist.txt -fc 400,404,403 -title -content-length -ip -status-code -server
```

## **The Bug Hunter's Methodology v4.0 - Recon Edition by** [**@jhaddix**](https://www.youtube.com/channel/UCk0f0svao7AKeK3RfiWxXEA) [**#NahamCon2020**](https://www.youtube.com/hashtag/nahamcon2020)**!**

**Recon methodology of Twitch**

-   Linked discovery with [jaeles-project/gospider](https://github.com/jaeles-project/gospider) and [hakluke/hakrawler](https://github.com/hakluke/hakrawler) that gathers URLs and JavaScript file locations.
-   Finding subdomains using [nsonaniya2010/SubDomainizer](https://github.com/nsonaniya2010/SubDomainizer) or [m8sec/subscraper](https://github.com/m8sec/subscraper)
-   [OWASP/Amass](https://github.com/OWASP/Amass)
-   [projectdiscovery/subfinder](https://github.com/projectdiscovery/subfinder)
-   [gwen001/github-search](https://github.com/gwen001/github-search): A collection of tools to perform searches on GitHub.
-   [incogbyte/shosubgo](https://github.com/incogbyte/shosubgo): small tool to Grab subdomains using Shodan api.
-   [robertdavidgraham/masscan](https://github.com/robertdavidgraham/masscan): TCP port scanner, spews SYN packets asynchronously, scanning entire Internet in under 5 minutes.
-   [rastating/dnmasscan](https://github.com/rastating/dnmasscan)
-   Screenshotting
    -   [michenriksen/aquatone](https://github.com/michenriksen/aquatone)
    -   [breenmachine/httpscreenshot](https://github.com/breenmachine/httpscreenshot)
    -   [FortyNorthSecurity/EyeWitness](https://github.com/FortyNorthSecurity/EyeWitness)
-   [EdOverflow/can-i-take-over-xyz](https://github.com/EdOverflow/can-i-take-over-xyz/): a list of services and how to claim (sub)domains with dangling DNS records.
-   Check [codingo/Interlace](https://github.com/codingo/Interlace)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-07_at_16.03.40.C22U0XyQ_ZcVAsx.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-07_at_16.03.40.C22U0XyQ_ZcVAsx.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-07_at_16.04.16.RxHyo7FP_1cltAq.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-07_at_16.04.16.RxHyo7FP_1cltAq.webp)

## **Who, What, Where, When, Wordlist by @TomNomNom** [**#NahamCon2020**](https://www.youtube.com/hashtag/nahamcon2020)

-   Video: [https://www.youtube.com/watch?v=W4\_QCSIujQ4](https://www.youtube.com/watch?v=W4_QCSIujQ4)
-   Slides: [https://tomnomnom.com/talks/wwwww.pdf](https://tomnomnom.com/talks/wwwww.pdf)
-   [tomnomnom/unfurl](https://github.com/tomnomnom/unfurl)

  

## **VIM tutorial: linux terminal tools for bug bounty pentest and redteams with @tomnomnom**

-   Target: [uber.com](http://uber.com/)
-   Video: [https://www.youtube.com/watch?v=l8iXMgk2nnY](https://www.youtube.com/watch?v=l8iXMgk2nnY)

```
# find subdomains and output to file "domains"
assetfinder --subs-only uber.com > domains
# listening on port 80 and 443 to see which subdomains are running -> output to file "out" ???
cat domains | httprobe | tee hosts
# look for the root (/) of all the hosts with the delay 1s and verbose mode 
meg -d 1000 -v /
```

-   Check out [PortSwigger/turbo-intruder](https://github.com/PortSwigger/turbo-intruder) that will be much more faster than `meg` ?
-   Learn some Unix tools: [imran-parray/General-Notes](https://github.com/imran-parray/General-Notes)

  

## **Live Hacking On Indeed with Tess 💥 | Hacker2Hacker**

-   Video: [https://www.youtube.com/watch?v=1-IB8TE0Hro](https://www.youtube.com/watch?v=1-IB8TE0Hro) by [https://bugcrowd.com/tess](https://bugcrowd.com/tess)
    -   Good tools: [https://github.com/tess-ss/good-tools/blob/main/tools.md](https://github.com/tess-ss/good-tools/blob/main/tools.md)
-   Target:
    -   Indeed on Bugcrowd [https://bugcrowd.com/indeed](https://bugcrowd.com/indeed)
    -   Dell on Bugcrowd [https://bugcrowd.com/dell-com](https://bugcrowd.com/dell-com)
-   Subdomains enumeration using Amass, pipe to `httpx` to quickly grab the title, like dashboard, grafana ([https://hackerone.com/reports/1419213](https://hackerone.com/reports/1419213) :D), … → then pay more attention on those links or run nuclei to scan CVEs

```
amass enum -passive -norecursive -noalts -d indeed.com | httpx -title
```

-   Scan ports: sometime the host is up on specific ports (top 1000 ports, but slow) like 8443
    -   Checkout [https://prettyrecon.com/#home](https://prettyrecon.com/#home) ?
    -   [projectdiscovery/naabu](https://github.com/projectdiscovery/naabu)
    -   [RustScan/RustScan](https://github.com/RustScan/RustScan)
    -   [yogeshojha/rengine](https://github.com/yogeshojha/rengine)
    -   OneForAll [https://github.com/shmilylty/OneForAll/blob/master/docs/en-us/README.md](https://github.com/shmilylty/OneForAll/blob/master/docs/en-us/README.md)
    -   Should use different VPS as scanning IP will be blocked: DigitalOcean, Linode, …
-   Scan with Nuclei using templates (specific relevant technologies)
-   Create cron jobs on `rengine`, then send outputs using the discord’s bot ???
-   Search subdomains by **Autonomous System Lookup (**ASN) using `rengine` ?, then query on Shodan, for example `asn:AS16509` → Facet Analysis → search google for unknown port numbers
    -   Some key filters: `port`, `http.title`, `redis.key`, … → find index listing, … but NEED to check which one is related to the target program and in scope (take lot of time & effort)
-   Bruteforce 403 links with `ffuf` using some wordlists:
    -   [six2dez/OneListForAll](https://github.com/six2dez/OneListForAll): [`onelistforallshort.txt`](https://github.com/six2dez/OneListForAll/blob/main/onelistforallshort.txt)
    -   [dwyl/english-words](https://github.com/dwyl/english-words): [`words_alpha.txt`](https://github.com/dwyl/english-words/blob/master/words_alpha.txt)
    -   [https://wordlists.assetnote.io](https://wordlists.assetnote.io/): `2m-subdomains.txt`

```
ffuf -c -u [link]/FUZZ -mc 200,302 -w onelistforallshort.txt

# use different extensions like .php, .zip
ffuf -c -u [link]/FUZZ.html -mc 200,302 -w words_alpha.txt

# scan subdomains with the wordlist
ffuf -c -u http://FUZZ.dell.com -w 2m-subdomains.txt -mc 200,302
ffuf -c -u https://FUZZ.dell.com -w 2m-subdomains.txt -mc 200,302
ffuf -c -u https://FUZZ.dell.com:8443 -w 2m-subdomains.txt -mc 200,302
```

-   If found an interesting file like `adminer.php` in one subdomain → create a nuclei template with path `{{BaseURL}}/adminer.php` → scan all subdomains with `nuclei` using this template.

```
nuclei -l subdomains.txt -t nuclei-templates/adminer.yaml
```

-   From reports on H1 → grab keywords/paths of vulns, for example path `/nagios/side.php` → search them on shodan or google (`inurl:"/nagios/side.php"`) → create new `nuclei` templates → scan for all BB targets
-   [d3mondev/puredns](https://github.com/d3mondev/puredns): a fast domain resolver and subdomain brute forcing tool that can accurately filter out wildcard subdomains and DNS poisoned entries.
    -   Use DNS wordlist from [https://wordlists.assetnote.io](https://wordlists.assetnote.io/)
    -   More important is the file `resolver.txt`
        -   [trickest/resolvers](https://github.com/trickest/resolvers): The most exhaustive list of reliable DNS resolvers [https://trickest.com](https://trickest.com/)
        -   [six2dez/resolvers\_reconftw](https://github.com/six2dez/resolvers_reconftw): [`resolvers.txt`](https://github.com/six2dez/resolvers_reconftw/blob/main/resolvers.txt)
        -   Best DNS wordlist: [https://gist.github.com/jhaddix/86a06c5dc309d08580a018c66354a056](https://gist.github.com/jhaddix/86a06c5dc309d08580a018c66354a056)
        -   Take a look [https://github.com/tomnomnom/hacks/tree/master/filter-resolved](https://github.com/tomnomnom/hacks/tree/master/filter-resolved)
        -   TODO: checkout [projectdiscovery/asnmap](https://github.com/projectdiscovery/asnmap)

```
puredns bruteforce best-dns-wordlist.txt dell.com -r resolvers.txt > trickest-dell.txt
```

  

## **Free Automated Recon Using Github Actions | Ft. Project Discovery**

-   Video: [https://www.youtube.com/watch?v=qpP2wlvLExs](https://www.youtube.com/watch?v=qpP2wlvLExs)

  

  

## **Live Recon Techniques on Airbnb's Bug Bounty Program**

-   Video: [https://www.youtube.com/watch?v=WhR\_7ZsHAn4](https://www.youtube.com/watch?v=WhR_7ZsHAn4)

  

## **Live Recon Stream #3: Tesla**

-   Video: [https://www.youtube.com/watch?v=Wpm2C1LD9ns](https://www.youtube.com/watch?v=Wpm2C1LD9ns)
-   Target: Tesla on Bugcrowd [https://bugcrowd.com/tesla](https://bugcrowd.com/tesla)
-   Search for `tesla` (to find AS?) on [https://bgp.he.net/](https://bgp.he.net/) → [https://bgp.he.net/search?search\[search\]=tesla&commit=Search](https://bgp.he.net/search?search%5Bsearch%5D=tesla&commit=Search)

  

## **Live Recon and Google Dorking on the Department of Defenses Vuln Disclosure Program with @thedawgyg**

-   Video: [https://www.youtube.com/watch?v=GeNJvOvzVSk](https://www.youtube.com/watch?v=GeNJvOvzVSk)
-   Target: **U.S. Dept Of Defense** on Hackerone [https://hackerone.com/deptofdefense?type=team](https://hackerone.com/deptofdefense?type=team)
    -   [https://www.dc3.mil/Missions/Vulnerability-Disclosure/Vulnerability-Disclosure-Program-VDP/](https://www.dc3.mil/Missions/Vulnerability-Disclosure/Vulnerability-Disclosure-Program-VDP/) → Scope: \*.mil
-   Checkout
    -   [KingOfBugbounty/KingRecon\_DOD](https://github.com/KingOfBugbounty/KingRecon_DOD): subdomains of DOD found by BBRF framework
    -   [KingOfBugbounty/KingOfBugBountyTips](https://github.com/KingOfBugbounty/KingOfBugBountyTips): Recon methods for DOD

```
# Scan for subdomains
amass enum -brute -o apps.mil.txt -d apps.mil -v
```

  

-   Google dorks: check [https://dorks.faisalahmed.me/](https://dorks.faisalahmed.me/)
    -   `site:.mil ext:php`
    -   `site:apps.mil ext:php`, `site:apps.mil ext:asp`, … → try different extensions of programming languages
        -   Found: [https://safe.apps.mil/dropoff.php](https://safe.apps.mil/dropoff.php) → can bruteforce for more php files or search the same php file on different endpoints
        -   Also search for php version, any vulnerabilities concerning this php page
    -   `site:.mil inurl:’img-url’`, `site:.mil inurl:’img_url’`, `site:.mil inurl:’srcurl’`, `site:.mil inurl:’remote_url’`
    -   `site:.mil inurl:’/admin/’`: finding juicy infor, like `api`, `login`, …
    -   `site:.mil ext:xlsx`: can find login, PII, …
    -   `site:.mil ext:pdf intitle:Setup`: can find demo login information for different apps, screenshots to get access token in urls, …
    -   `site:.mil ext:php intitle:Setup`
        -   Found this one: [https://athd.army.mil/cgi-bin/athd.cfg/php/admin/launch.php](https://athd.army.mil/cgi-bin/athd.cfg/php/admin/launch.php) → Oracle Service Cloud → Continue to search for `“Oracle Service Cloud vulnerabilities exploitdb”`
    -   `site:.mil ext:php intext:Setup`
        -   he used `inurl` the most
-   Port scanning using `aquatone`

```
cat apps.mil.txt | aquatone --ports xlarge
```

-   Should try the first folder as the subdomain name, for example: `abc.apps.mil/ABC` or `abc.apps.mil/abc`

  

## **OrwaGodFather Methodology**

### 1 - **How I Found Bugs In Small Scope And Tips \[Think Out The House\]**

-   Video: [https://www.youtube.com/watch?v=06JYV06y-hU](https://www.youtube.com/watch?v=06JYV06y-hU)
-   Start looking for all subdomains / IPs, even not in the scope. Testing out of scope is forbidden, but **looking out of scope is not forbidden**!

→ TAKE A LOOK AT OUT-OF-SCOPE DOMAINS, BUT DON’T TEST THEM!!!

  

Example of target: [https://bugcrowd.com/underarmour](https://bugcrowd.com/underarmour)

-   Search “Under Armour” on [https://crt.sh/](https://crt.sh/) → found a lot of subdomains
-   Find leaks of username/password of employees on github → try to login [https://apphouse.underarmour.com/vpn/index.html](https://apphouse.underarmour.com/vpn/index.html)
-   [appsecco/bugcrowd-levelup-subdomain-enumeration](https://github.com/appsecco/bugcrowd-levelup-subdomain-enumeration)

  

Examples:

-   Found leak creds on github for out-of-scope domains, that are also valid creds on in-scope domains
-   Signup as employee on out-of-scope domains using personal accounts, like yahoo, google → can login to the in-scope domains → Authentication Bypass
-   Found domains / access tokens in js files of out-of-scope domains → Full login in the panel as Admin ???

### 2 - **Deep Recon & Shodan**

#### **Shodan dorks**

Example: [https://hackerone.com/att/?type=team](https://hackerone.com/att/?type=team)

-   Check SSL certificates → found `“AT&T Services, Inc.”`
-   Search on [https://crt.sh/](https://crt.sh/) → found a big list
-   Search `ssl:"AT&T Services" 200` on Shodan → should add 200 to filter out a lot of unreachable domains
-   Facet Analysis: [https://www.shodan.io/search/facet?query=ssl%3A"AT%26T+Services"+200&facet=http.title](https://www.shodan.io/search/facet?query=ssl%3A%22AT%26T%20Services%22%20200&facet=http.title) (`Port` → click `More`)
    -   Choose `http.title` → pay attention on interesting title, e.g., containing “Login”, Jira, Grafana, …
    -   Some dorks
        -   `net:<”CIRD,CIDR,CIDR”>` ???
        -   `ssl:”Program Name”` or `ssl:”Program Name” 200` (more code like 403?)
        -   `ssl.cert.subject.CN:“att.com” 200` → also search for `http.title`
        -   `http.title:”Grafana” 200`, filter by `org` → look for which targets are vulnerable to Grafana CVEs 0day and are in scope, so that we can try to apply those CVEs

  

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.31.06.BNLn5cOf_Z16hkVQ.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.31.06.BNLn5cOf_Z16hkVQ.webp)

  

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.35.39.DbUS5If7_1oLsgX.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.35.39.DbUS5If7_1oLsgX.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.38.21.BqRrZvJv_ZMJcMU.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_09.38.21.BqRrZvJv_ZMJcMU.webp)

  

  

-   [https://www.whoxy.com/](https://www.whoxy.com/) search for `att.com`
-   [https://securitytrails.com/](https://securitytrails.com/)

### 3 - **Deep Recon & GitHub**

Search on Github:

-   `domain-name`
-   `domain-name password / passwords / pwd / pw / token / secret` → Sort: `Recently indexed`
-   [`att.com`](http://att.com/) `language:bash/python secret NOT about.att`: don’t show results found in “about.att” → can add more domains, check timeline (skip too old results)
-   `username:abc first name / email / linkedin`: search for real name from github’s acount → for linkedin, …
-   Also check on `gist.github.com`

### 4 - **SQL Injection & Tools & Tips**

#### Subdomain enum

-   [Cyber-Guy1/domainCollector](https://github.com/Cyber-Guy1/domainCollector): Simple tool to gather domains from [crt.sh](http://crt.sh/) using the organization name
-   [Cyber-Guy1/Subdomainer](https://github.com/Cyber-Guy1/Subdomainer): Automated tool for domains & subdomains gathering

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.VvjLxaHu_Z1jqWNK.webp)](https://strongcourage.github.io/_astro/Untitled.VvjLxaHu_Z1jqWNK.webp)

-   [iamthefrogy/frogy](https://github.com/iamthefrogy/frogy)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.B8yTTHON_Z1NEDjL.webp)](https://strongcourage.github.io/_astro/Untitled.B8yTTHON_Z1NEDjL.webp)

-   [orwagodfather/WordList](https://github.com/orwagodfather/WordList)

  

## L**ive bug bounty Recon bugcrowd programs by Rootreboot**

### Part1 - United Airlines

[https://www.youtube.com/watch?v=IRUtzfBVRx0](https://www.youtube.com/watch?v=IRUtzfBVRx0)

-   Target: [https://bugcrowd.com/united-vdp](https://bugcrowd.com/united-vdp)
-   Scope: [`united.com`](http://united.com/)
-   Search for [`united.com`](http://united.com/) on [https://search.censys.io/](https://search.censys.io/)
    -   Query: [`united.com`](http://united.com/) `and services.service_name=’HTTP’ and services.http.response.status_code=200`

  

#### Install censys

-   [https://censys-python.readthedocs.io/en/stable/usage-cli.html](https://censys-python.readthedocs.io/en/stable/usage-cli.html)

```
# Install
$ pip3 install censys
$ censys
usage: censys [-h] [-v] {account,asm,config,hnri,search,subdomains,view} ...

positional arguments:
  {account,asm,config,hnri,search,subdomains,view}
    account             check Censys account details and quota
    asm                 interact with ASM
    config              configure Censys search API settings
    hnri                home network risk identifier
    search              query Censys search
    subdomains          enumerate subdomains
    view                view document

options:
  -h, --help            show this help message and exit
  -v, --version         display version

# TODO: register an account -> set the env variables
$ export CENSYS_API_ID=<your-api-id>
$ export CENSYS_API_SECRET=<your-api-secret>
```

  

```
# View technologies of hosts with http code 200
$ httpx -l subs.txt -sc -td

$ nslookup meetings-dev.united.com

# Fuzz directories
$ ffuf -u https://meetings-dev.united.com/FUZZ -w directory-list-2.3-big.txt -fc 403,301,302 -c -t 200 -e .html,.php,.txt,.zip,.jsp

# Scan opening ports
$ naabu -host meetings-dev.united.com
```

  

## **Bug Bounty Methodology by** [**#virdoex**](https://www.youtube.com/hashtag/virdoex)

### **Sony on HackerOne & Report Origin IP bug**

-   Target: [https://hackerone.com/sony?type=team](https://hackerone.com/sony?type=team)
-   Subdomain enumeration using [bing0o/SubEnum](https://github.com/bing0o/SubEnum) (`findomain`, `SubFinder`, `Amass`, `AssetFinder`)

```
# Install dependencies
$ git clone https://github.com/bing0o/SubEnum.git
$ cd SubEnum
$ chmod +x setup.sh
$ ./setup.sh

$ ./subenum.sh -d sony.com --parallel
```

-   Search on Shodan: `ssl:sony 200`, then sort `http.title`
    -   Check any sensitive data on `“Index of /”` → can use the query `ssl:sony 200 http.title:”Index of /”`
-   Found and report online an Origin IP bug
    -   Read more: [https://infosecwriteups.com/finding-the-origin-ip-behind-cdns-37cd18d5275](https://infosecwriteups.com/finding-the-origin-ip-behind-cdns-37cd18d5275)
    -   Example of H1: [https://hackerone.com/reports/1536299](https://hackerone.com/reports/1536299)

  

### **Advance Recon : Rce methodology for beginners**

-   Should create 2 accounts (1 as main, 2 for testing or submitting bugs that are highly duplicated)

  

### **Deep Recon - with awesome tips to find P1 and easy hunting**

-   Check [ehrishirajsharma/SwiftnessX](https://github.com/ehrishirajsharma/SwiftnessX) : A cross-platform note-taking & target-tracking app for penetration testers.
-   Can also read H1 reports and prepare before hand the templates of each types of bugs
-   Consider to add some functions into `.bashrc` that contain useful commands we use frequently
    -   Check [Virdoexhunter/Subenum\_deep\_subdomain\_enumeration](https://github.com/Virdoexhunter/Subenum_deep_subdomain_enumeration), [Virdoexhunter/Bash-scripting-recon](https://github.com/Virdoexhunter/Bash-scripting-recon) & [Virdoexhunter/OneLinerBashrcCommands](https://github.com/Virdoexhunter/OneLinerBashrcCommands)

```
# Add getallurls() to .bashrc
function getallurls()
{
	mkdir urls
	cat $1 | waybackurls | tee urls/urls.txt
	cat $1 | gau | tee -a urls/urls.txt # using anew is better ???
}

$ source .bashrc
$ getallurls dell.com
```

  

## **Hacker101 - JavaScript for Hackers (by TomNomNom)**

-   [https://www.youtube.com/watch?v=FTeE3OrTNoA](https://www.youtube.com/watch?v=FTeE3OrTNoA)
-   TODO - My Javascript Recon Process - BugBounty: [https://gist.github.com/m4ll0k/31ce0505270e0a022410a50c8b6311ff](https://gist.github.com/m4ll0k/31ce0505270e0a022410a50c8b6311ff)
    
    -   Commands applied for real target Paypal
    
      
    
      
    

## **Hacktify Cyber Security**

  

### **Mass Hunt Open Redirect with and without GF Patterns**

### **Mass Hunt XSS with and without GF Patterns**

-   Get some ideas of new patterns for GF

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_23.27.45.TBT6uarS_Z1xSap4.webp)](https://strongcourage.github.io/_astro/Screenshot_2022-12-11_at_23.27.45.TBT6uarS_Z1xSap4.webp)

### **The Mass Hunt XSS Technique Bug Bounty Hunters don't want you to know**

  

### **Concrete5 CMS : Identification, Mass Hunting, Nuclei Template Writing & Reporting**

### **Mindmap for Bug Bounties & Pentesting**

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.Czw1y4my_Wec9o.webp)](https://strongcourage.github.io/_astro/Untitled.Czw1y4my_Wec9o.webp)

  

## **Bugbounty Webinar - Recon,Live attacking, Tools | Live Bugbounty hunting |** [**#SECOCEANS**](https://www.youtube.com/hashtag/secoceans)

-   Video: [https://www.youtube.com/watch?v=LHWPG0EJNeg](https://www.youtube.com/watch?v=LHWPG0EJNeg)

  

## **Xss Using Automation | waybackurls + grep | Bugbountytrick |By-PJBorah**

-   [hahwul/dalfox](https://github.com/hahwul/dalfox) DalFox is an powerful open source XSS scanning tool and parameter analyzer, utility
    -   Documentation: [https://dalfox.hahwul.com/docs/home/](https://dalfox.hahwul.com/docs/home/)

  

## **Automated XSS Finding for Bug bounty hunting : Param Spider , GXSS, Dalfox**

-   Video: [https://www.youtube.com/watch?v=6rkk3v2a7WQ](https://www.youtube.com/watch?v=6rkk3v2a7WQ)

  

## **My Bug Bounty Recon Methodology on H1 Ford by** [Ch1-R0n1n](https://www.youtube.com/@Ch1R0n1n)

-   Video: [https://www.youtube.com/watch?v=isrG2-N1YsE](https://www.youtube.com/watch?v=isrG2-N1YsE)
-   Targets:
    -   [https://hackerone.com/ford?type=team&view\_policy=true](https://hackerone.com/ford?type=team&view_policy=true)
    -   [lincoln.com](http://lincoln.com/) ? → more BB domains: [https://github.com/jakejarvis/bounty-domains/blob/main/domains.txt](https://github.com/jakejarvis/bounty-domains/blob/main/domains.txt)
-   BB Methods: [https://github.com/ch1r0n1n/testing-notes/blob/main/bug\_bounty\_methodology](https://github.com/ch1r0n1n/testing-notes/blob/main/bug_bounty_methodology)

  

## **Bug Hunting: Recon Methodology**

-   Video:
    -   [https://www.youtube.com/watch?v=Pyb5IfQHxik](https://www.youtube.com/watch?v=Pyb5IfQHxik)
    -   [https://www.youtube.com/watch?v=yV5ayxknxHc](https://www.youtube.com/watch?v=yV5ayxknxHc)
-   Target: [paytm.com](http://paytm.com/) ([https://bugbounty.paytm.com/](https://bugbounty.paytm.com/))

  

## **live bug bounty random recon on Sony by** [**Duniyar Fasaha**](https://www.youtube.com/@DuniyarFasaha)

-   Target: [https://hackerone.com/sony?type=team](https://hackerone.com/sony?type=team)
-   Video: [https://www.youtube.com/watch?v=VFP\_Z-wg0zQ](https://www.youtube.com/watch?v=VFP_Z-wg0zQ)
-   Test and found a bug of lack of rate limit on non authentication endpoint, that may lead to account takeover using brute forcing attacks
    -   Create a new account then use Burp Intruder to brute force the password

  

## **live bug bounty recon at apple by rood**

-   Part 1: [https://www.youtube.com/watch?v=U\_vhOGLnKdE](https://www.youtube.com/watch?v=U_vhOGLnKdE)
-   Part 2: [https://www.youtube.com/watch?v=xyXY-QOIadg](https://www.youtube.com/watch?v=xyXY-QOIadg)

  

  

## **RECON PART2 WITH LIVE BUG by bugxploit**

-   Target: Dutch government
-   Found Origin IP bug and submit online

  

## IWCON2022 - Recon skills and tips by Orwa

  

```
# Subdomain Enumerations
https://crt.sh/?q=%25.target.com
https://securitytrails.com/list/apex_domain/target.com
https://www.shodan.io/search?query=Ssl.cert.subject.CN%3A%22target.com%22

# Single Domain:
$ amass enum -passive -norecursive -noalts –d domain .com -o  sub-list.txt

# Domains List:
$ amass enum -passive -norecursive -noalts -df domians.txt -o  subs-list.txt

# Subdomain enumeration tools
GitHub - iamthefrogy/frogy
GitHub - Cyber-Guy1/domainCollector
https://gitlab.com/prawps/ohdns

# After collecting everything remove the duplicate subs 
$ cat full-subdomain-list.txt | sort -u > sub-list.txt

# Filter the subs with httpx 
$ cat sub-list.txt | httpx -o live-subs.txt

# Scan port top 1000 port or – Full ports with nabbu
$ naabu -list sub-list.txt -top-ports 1000 -exclude-ports 80,443,21,22,25 -o ports.txt
$ naabu -list sub-list.txt -p -  -exclude-ports 80,443,21,22,25 -o ports.txt

# Collecting URL endpoints
https://urlscan.io/search/#target.com
https://web.archive.org/cdx/search/cdx?url=*.target.com&fl=original&collapse=urlkey

# Google dorking
site:target.com

# Bing dorking
site:target.com

# Search for source/backup files
orwa.iwcon.com
orwa.iwcon.com/orwa.zip - iwcon.zip – admin.zip – backup.zip
orwa.iwcon.com/orwa/orwa.zip - iwcon.zip – admin.zip – backup.zip
orwa.iwcon.com/iwcon/orwa.zip - iwcon.zip – admin.zip – backup.zip
orwa.iwcon.com/admin/orwa.zip - iwcon.zip – admin.zip – backup.zip

# For fuzzing on backups
https://github.com/musana/fuzzuli 

# All in one
https://offsec.tools

# Github….. Try Searching For Leakes On 
gist.github.com
Gitlab.com

# Tip for finds more leaks and before anyone
# Check your target 2 times per day
# Target.com password -> Recently indexed -> Bookmark this tap [CTRL + D] ???

# Search For PII (Personal Identifiable Information) On Google
# Leaked Credentials On Google 
# In Google Sheets/Groups
site:docs.google.com/spreadsheets "company name“
site:groups.google.com "company name"

# Create a Nuclui Templeate -> any bug you found create a template by that and test it on all programs scopes

# Find Some Ends For Dead Host And Tested On The Same Live IP 
# Example: [176.001.X.XX] = live, but its in ssl recorded to [orwa.iwcon.com] = dead host 
# --> Collect endpoints for [orwa.iwcon.com] and test that endpoints on [176.001.X.XX]
```

  

```
# endpoints for Jolokia RCE ?
/actuator/jolokia/exec/com.sun.management:type=DiagnosticCommand/compilerDirectivesAdd/!/etc!/passwd
/jolokia/exec/com.sun.management:type=DiagnosticCommand/compilerDirectivesAdd/!/etc!/passwd
auth/actuator/jolokia/exec/com.sun.management:type=DiagnosticCommand/compilerDirectivesAdd/!/etc!/hosts
/actuator/jolokia/exec/com.sun.management:type=DiagnosticCommand/compilerDirectivesAdd/!/etc!/hosts
```

  

```
# Most useful key words for github dorking
password
passwd
pwd
pass
secret
ldap
```

  

## IWCON2022 - Accessing Admin Panels by Ahsan Khan

-   Slides: [https://drive.google.com/file/d/10CC3n-QkZ9YyJlpyviEHTXfwZnC4bQG3/view](https://drive.google.com/file/d/10CC3n-QkZ9YyJlpyviEHTXfwZnC4bQG3/view)

#### Github

```
api, token, firebase, username, password, secret, dev, prod, jenkins, config, ssh,
ftp, MYSQL_PASSWORD, admin, AWS, bucket, GITHUB_TOKEN, CSRF, session,
sql, database, api_key, smtp, secret_key, auth, login, access_token, oauth_token

"site.com" API_key
"site.com" secret_key
"site.com" email
"site.com" password
"site.com" login
"site.com" admin

org:org_name "password"
org:org_name "secret"

user:username "password"
user:username "secret"
```

-   [streaak/keyhacks](https://github.com/streaak/keyhacks): shows quick ways in which API keys leaked by a bug bounty program can be checked to see if they're valid.
-   [michenriksen/gitrob](https://github.com/michenriksen/gitrob): a tool to help find potentially sensitive files pushed to public repositories on Github. Gitrob will clone repositories belonging to a user or organization down to a configurable depth and iterate through the commit history and flag files that match signatures for potentially sensitive files. The findings will be presented through a web interface for easy browsing and analysis.

#### Blind XSS

Where to find Blind XSS:

-   Contact / Feedback pages
-   Surveys
-   Your Password As Blind XSS Payload
-   Chat applications / Forums
-   Customer ticket applications
-   Always use your name or description as Blind XSS Payload
-   In the logs
-   Add Blind XSS payload in the name field and reset your password
-   Add Blind XSS payload while completing demos
-   Add Blind XSS payload in the `Need Expert` feature
-   Add Blind XSS payload while upgrading your account
-   Blind XSS Payload in User-Agent header
    -   For Automation: Inside Burp Suite's match & replace function, in the match section put your `User-Agent`'s value and `""><script src=yourdomain></script>` in the replace  
        section
-   Use xsshunter ([https://xsshunter.com/](https://xsshunter.com/)) for Blind XSS

#### Open Ports

Your recon should be really **STRONG** to find some deep old subdomains with open ports

-   Use multiple tools (+ methods) to **find subdomains**
-   When your recon is complete on subdomain enumeration (**live sub-domains** list)
-   Scan your list for **open ports**
-   If your list is good enough, you will start **finding internal portals** on open ports (How ???)
-   You can access those admin portals using multiple methods
    -   Try the **default wordlist** on those internal admin portals (Sometimes they could be accessed even with test/test credentials)
    -   Try **SQLi for auth bypass**, example `' or '1'='1`
    -   You can **read JS files** to disclose credentials or internal endpoints to escalate further
    -   Those **old internal portals** are really vulnerable you just need some strong recon to get there

#### Forced Browsing

-   Need to enumerate the web directories → Collect all the endpoints and try to access or run them **without authentication**
    -   Example: found [site.com/admin/](http://site.com/admin/) → Enumerate `/admin/` → Try to access the pages directly without any authentication  
        [site.com/admin/templates.aspx](http://site.com/admin/templates.aspx)
-   Use some **good wordlists** to enumerate the admin portals
-   Try to look for **JS files** because they are full of **hidden endpoints**.

#### Tampering

-   Enumerate the admin portal and collect all the **302 endpoints** and check the response in the burpsuite.
    -   TODO: understand the example ???

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.C5z_e9dn_ZXNFyN.webp)](https://strongcourage.github.io/_astro/Untitled.C5z_e9dn_ZXNFyN.webp)

#### Reading Source (JS)

-   By reading js files of admin panels, You will find sensitive information like credentials, API tokens, secrets, internal endpoints, etc.
-   By exploiting those, you can access admin portals.
-   Check out all the js files manually, Don't just depend on the tools or extensions (JS Miner)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.fXIWj88U_UO0f9.webp)](https://strongcourage.github.io/_astro/Untitled.fXIWj88U_UO0f9.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.Bo1KtQ-z_ZjgTbn.webp)](https://strongcourage.github.io/_astro/Untitled.Bo1KtQ-z_ZjgTbn.webp)

#### Response Manipulation

-   You can access the admin panel using the response manipulation method → Change the HTTP status from 403 to 200 or manipulate the response body to access the admin panel
-   You can bypass the 403 restrictions by adding the X-Forwarded-For header in the request → You can add 127.0.0.1 or enumerate the header 192.168.0.0 - 192.168.255.255

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.BG0TM7mJ_Z14tzRp.webp)](https://strongcourage.github.io/_astro/Untitled.BG0TM7mJ_Z14tzRp.webp)

#### HTTP Basic Authentication

-   We can bypass the HTTP Basic Authentication by changing HTTP method, for example like change the method from GET to POST, HEAD, DELETE, Test.
-   Try to enumerate HTTP Basic Auth web and access the `.htpasswd` file if it's publicly accessible. You will get passwords in it for the HTTP Basic Auth.

#### Misconfigured Jira

-   The method is simple you just need to find the Jira instance of your target first if its configured

```
jira.site.com
site.atlassian.net

# Endpoints to check
org-name.atlassian.net/secure/Dashboard.jspa
org-name.atlassian.net/secure/ConfigurePortalPages!default.jspa?view=popular
org-name.atlassian.net/secure/Signup!default.jspa
org-name.atlassian.net/secure/BrowseProjects.jspa
org-name.atlassian.net/secure/QueryComponent!Default.jspa
org-name.atlassian.net/secure/attachment/[id]/
org-name.atlassian.net/secure/ManageFilters.jspa?filterView=popular
org-name.atlassian.net/secure/ManageFilters.jspa
org-name.atlassian.net/plugins/servlet/oauth/users/icon-uri?consumerUri=http://google.com
```

  

#### Dehashed

## Red circleLIVE MENTOR SESSION: @TomNomNom

GOOD READ 😎

```
INTIGRITI
@intigriti
Red circleLIVE MENTOR SESSION: 
@TomNomNom
 will answer your #BugBounty and tooling questions for the next 4 hours! Comment with your question! 
 https://twitter.com/intigriti/status/1258729529859768320
 
 
 Question from @amalmurali47 :

"Among the tools that you've created, which one is your favorite?"

============ 

It's a toss-up between gron (https://github.com/tomnomnom/gron) and unfurl(https://github.com/tomnomnom/unfurl).

Gron because it's become popular way beyond my expectations and I still use it regularly. Unfurl because I didn't realise just how much I needed it until I wrote it.

============

Question from 
@securinti
:
"What quick wins would you suggest to improve the Burp/Bug Bounty workflow for people like me that only have limited experience with programming or bash?"


============

For burp:

* Learn to use intruder with the "Grep - extract" option to quickly check the response to lots of payloads
* Use the proxy match and replace functionality to enable disabled client-side functionality (that's a tip from 
@Rhynorater
 :))


In general:

Genuinely: learn enough of a programming language (python, bash, JavaScript, whatever) to be able to test your ideas quickly when tools don't support your use-case. It doesn't have to be pretty, it only has to work.


============

Question from 
@nil89822110
:
"what advise do you give for finding interesting subdomains during recon?"

============

Use findomain or similar to actually find them, then either screenshot them or request them all with a tool like meg

The interesting subdomains are often different from the others; e.g. different response headers, different web server, different IP range / hosting to the others


============


Question from 
@BugReplay
:
"What are your favorite bug bounty #tools, and why?"

============

(1/2) It might seem conceited, but the tools I wrote! I did write them to do exactly what I needed after all ;)

In general I like small, focused tools that integrate well with other tools (and don't print big ASCII banners to stdout :-P). I think it gives me more flexibility.


(2/2) Some of my other favourites though are:

* Burp - ubiquitous and powerful
* Recon-ng - I like its modularity and great included modules
* findomain - very comprehensive


============


Question from 
@evadon14
: "Do you have any trick or method to find rce & xss automatically in burpsuite ?"


============

I don't! If there way an easy way to find them automatically then they'd probably all be gone by now ;)

To help with XSS I do use the Burp reflected parameters plugin to find potential places for it.

For RCE I'm usually looking for functionality that does processing on files

============


Question from 
@zeroxyele
:
"How to get started into the bug bounty? (!)"


============


Watch 
@InsiderPhD
's videos: https://youtube.com/channel/UCPiN9NPjIer8Do9gUFxKv7A

Do Hacker101 https://hacker101.com

Be prepared to fail a lot, then just start trying to find bugs and google the things you don't know.

I also think it's helpful to learn to make things if you don't already know how


============


Question from 
@streaak
:
"What's your monitoring setup like?"

============

I don't really have one / it's completely manual :)

If I was trying to make a living from Bug Bounty I'd have automated something, but I actually really enjoy "manual" recon. A stolen quote, but it fits: I'm trying to build Iron Man, not Ultron :)

============

how to use brup suit and other intruder like a pro?

============

If you want to be a real pro consider training from 
@agarri_fr
, but otherwise: methodically figure out what every feature does and when you should use it. Use the Portswigger labs (https://portswigger.net/web-security) to practice.

There are no shortcuts, I'm afraid!

============

Question from 
@securinti
:
"How do you quickly process : priotize giant amounts of recon when time is limited (for example: 2k hosts got added during a live event last year, with 3 hours left or so)"

============

I try to focus on the things that are different.

I request "/" for every host and look at the response headers (especially Server, Set-Cookie, and any 'X-Something' headers) using meg.

I also use waybackurls to try and spot domains that have more entries than others


...screenshots can be useful here too, but sometimes web pages that look the same are completely different underneath - and they take way longer to get than plain HTTP requests :)

============

Question from 
@KarimPwnz
:
"Do you think there should be more dynamic automation through browser extensions?"

============

Absolutely I do! Web apps are incredibly complicated these days and static analysis of JavaScript is incredibly difficult - especially when it's minified.

I think a mixture of browser extensions and scanners using headless browsers will become more common in the near future.

============

Question from 
@evadon14
: "Any xss finding tool you have not released yet ? Would u like to release it now ?"

============

I don't have any unreleased tools! Everything I've ever written for the security space outside of work is on GitHub.

I did write a tool to try and spot reflected XSS while I was on a plane though, you can find it here: https://github.com/tomnomnom/hacks/tree/master/kxss

============

Question from 
@migueljimeno96
:
"How do you keep your param/subdomain/endpoint/header wordlists up to date and relatively small?"

============

I have some manually built lists that I add to when I see something interesting, they stay small purely through the nature of them being manually updated (copy and paste).

Otherwise I try to stay target-specific. 
@NahamSec
 has a great video on that here https://www.youtube.com/watch?v=QGbTaxtEQlg

============

Question from 
@nil89822110
: 
"can you use bash to do the same thing burp does in order to become GUI less"

============

It's possible! I haven't got there yet though

Burp does some things very well that are hard to do well in the terminal, like the collapsible tree views for target data, easily sortable lists etc.

I also haven't found a recording proxy for the CLI that I like as much as Burp's

============

Question:
What’s your recommended approach to create a specific wordlist for a target?

============

(1/2) For path and query brute-forcing I use a mixture of URLs from waybackurls (and gau! https://github.com/lc/gau), and my burp history and pipe them into unfurl (https://github.com/tomnomnom/unfurl) to extract the bits I want.


(2/2) For more specific things like, for example, API methods I like to use the text from technical docs and JS files to generate them. I have a very simple tool in my hacks repo called tok (https://github.com/tomnomnom/hacks/tree/master/tok) to help extract just the words (or "tokens") from the text


============

Question:
How can I create a wordlist of all the paths and directories using all the urls I got from waybackurls?

============

I use unfurl (https://github.com/tomnomnom/unfurl) to extract the paths :)

If you want each individual part of the path (i.e. /one/two/three is one, two and three separately in the output) you can pipe the output to:

sed -r 's#/#\n#g' | sort -u

============

Question from 
@Dark3rH4cK

"Any efficient tool for s3 bucket discovery belongs to specific domain except Lazy3???

============

Searching https://buckets.grayhatwarfare.com can be useful, as can dorking GitHub and Google for "companyname" along with "amazonaws" (try site:http://s3.amazonaws.com too).

I also like to pull JavaScript files as well as webpages and grep for them!

============

Question from : 

I'm ok at CTF and on something like DVWA but go to start a real bounty program and stare at the screen. Advice?

============

Honestly? Be prepared to fail; a lot. Vulnerabilities aren't nearly as common as they are in CTFs or things like DVWA; 99% of the things you look at on a well-tested BBP will likely be secure.

Keep going, and try to find that 1%


============

How do you go for unique findings or crits. Your approach? Do you hunt slow or once a target is online just rush, kinda slow and steady finds the crits.?

============

I am *very* slow Face with tears of joy

When it comes to finding critical sensitive info (e.g. creds) it's almost always after hours of following a recon trail

For more technical stuff like RCEs I try to think about how I would build the more complicated or unusual bits of functionality in an app

============

Question:

What shell/bash aliases you find the most useful in your process?

============

Mostly it's the small ones like Ctrl+n to do `cd ..` (https://github.com/tomnomnom/dotfiles/blob/0433a3b3ca681cf3c9f894a401ecd5406ac22752/.inputrc#L9-L10) that just speed up the unimportant stuff.

Or `virev` to open up all files that changed in a git revision (https://github.com/tomnomnom/dotfiles/blob/0433a3b3ca681cf3c9f894a401ecd5406ac22752/.bashrc#L67-L86)

Otherwise I usually type stuff out every time See-no-evil monkey


============

can you summarize a day

============

I work full time and have two kids so the vast majority of it isn't really relevant but:

08:00 - wake up and work
16:30 - finish work and cook for my family
20:00 - put kids to bed and collapse on the sofa

============

============

Finding a way to obtain authenticated access in big scopes where most things are behind corp SSO or finding web apps with public registration, can expose attack surface. Any tips/tricks on how to find valid accounts?

============


I don't usually try to find valid accounts as many programs would consider making use of them to be pivoting.

My tip would be to look for API endpoints, because API clients don't usually support SSO the endpoints are sometimes whitelisted and don't redirect to SSO

============

============

Any effective way to keep track of things to look at while doing pentest?

============

Personally I use a text file to make notes on the most interesting stuff. For group hacking I've used Trello too.

Also check out the Burp Scope Monitor from the amazing 
@Regala_
 https://github.com/Regala/burp-scope-monitor :)


You can either use xargs with -P set to something greater than one, e.g.

============

path_finder_1
@Mayur_Chavan

============

How can I send curl requests in parallel to create race condition?

============

cat urls.txt | xargs -n1 -P4 curl

Or you can use concurl https://github.com/tomnomnom/concurl :)


============
Ahmed mohamed abdellah
@AhmedElmalky00

what the nmap command that you use for port scanning ?

============

I don't use it often but I usually go for 


nmap -sT -Pn -p1-65532 --min-rate 10 hostname

============

Mohd Shibli
@0xred_assassin

What do you do when an organisation rejects your report but according to you it's actually a potential bug, how 
do you deal with such type of situation?

============

Honestly that doesn't happen to me very often because I try to only report things that have clear impact, but on the occasions that is has happened I've swallowed my pride and said "thank you for your time".

Generally speaking they know their threat model better than me.

============

Adrián
@Lukensio9

What does php sinks mean? I used gf after meg and it gave me 2 results for php sinks but i couldn't understand.

============

They are "execution sinks" (places that might lead to issues if passed user data) in PHP source code; so not really a pattern for meg results.

I use that pattern along with the php-sources pattern when auditing PHP codebases :)

============
Rejected Hacker
@rh21_a

I’ve spent lots of time going through pentesterlabs and recently started properly hunting on live targets with no luck. What things are people too afraid to do or learn that has great potential for finding unique bugs? Irrespective of difficulty as long as one could learn it

============

Persistence is one of the key differentiator between those who find things and those who don't IMO. 99% of the things you look at (or even more) will not be vulnerable.

CTFs and labs are great learning tools but they can give a false impression of common these issues really are

...having said that: the more complicated something is, the less likely it is that other hunters have looked at it. If a feature requires you to read complex documentation to use it properly then a decent amount of people probably didn't bother.

============

Paul Seekamp
@nullenc0de

Are you planning to add to the kxss arsenal? Perhaps a similar style tool that hints at possible vulnerable endpoints for other classes of bugs?

============

I don't have any plans, but that doesn't mean I won't ever do it. Reflected XSS is probably the easiest of issues to make that kind of tool for, although a tool for open redirects would probably be of similar complexity.

I'm always interested to hear new ideas though :)

============

Clodo
@0x033e

1-What languages of programming are necesary to  web & mobile?

2- Why this languages and why not others,what differences between languages?

3-How can we understand the responses of requests to a server.

4-how can we understand csp behavior, how does it work

B. Regards!

============

1 - JavaScript is the only one that's really *necessary* because all web apps use it. For mobile (iOS) it's Swift and Objective C, for Android it's Java and other JVM languages.

2 - All of the above are mandated by their environments. IMO most of the differences don't matter :-P

3 - Learn how HTTP works (I wrote a simple web server to help me learn, but googling each part and reading about them works too). I recommend MDN.

4 - MDN is a great resource here too: https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP - also Google's CSP evaluator is a great way https://csp-evaluator.withgoogle.com


============

Syed Anas
@s3cN00b1

Hi 
@TomNomNom,
When you decide to give up on a target, like when you think I had enough of it, let's move to something new now?

============

Usually it's just a gut feeling, but the key things I look for is that I'm not even finding any "leads" so to speak (i.e. interesting bits of functionality), or I've just generally exhausted all of my ideas.

Taking a break and coming back to things later is very helpful


============

Prasoon Gupta
@0xdekster

Can you suggest any way to make a bash automation script runs multithreaded  like if i wants to optimize it for faster results, so any solution for it ?

============

There are some things you can do with xargs :) I talk about it here in my VirSecCon talk: https://youtu.be/s9w0KutMorE?t=2825

GNU Parallel is great too https://gnu.org/software/parallel/

============

Simone Bovi
@simone_bovi

How do you choose a program to hack on? What are the main things you look at when making this choice? Thanks!

============

I like to hack on programs where I use the product/service because it saves me a lot of time in understanding what the app is supposed to do.

Otherwise I mostly look for a big scope and technology that I'm already familiar with.

============
Archsolar
@Archsolar1


Which bounties should a beginner look for/learn about these days?

============

Keeping an eye on disclosed reports on each of the bug bounty platforms is a good way to see what other people are looking for.

Personally I think business logic issues are a good way to get started because often they don't even require the use of tools, only a browser.


============

PRAMOD KUMAR YADAV
@pk_12397

How to learn new bug type and it's exploit. Where to learn ? How to learn new methods. What do you think before start hunting new target. How many website i have to hunt in a month. How much time do you spend at a target and how much time you spend for bug bounty in a week

============

To learn new bugs I usually find that Portswigger have a lab for it (https://portswigger.net/web-security) or I look for disclosed reports on the various bug bounty platforms. Then - and this bit is important - I practice exploiting them! Just reading about stuff rarely teaches me well enough

...At the moment I'm not spending much time bug bounty hunting, because I do it for fun and not to make a living and life can be hard.

I think the very most important thing is that you're enjoying yourself; and you spend only as much time as you want to on things.


============

Quikke
@quintenvi

You are well known with lots of scripting language. If you had to choose one? Which would it be and why?

============

I think probably Bash because it lets me easily build things iteratively and interactively as pipelines, but still has enough features to do more complex stuff with loops and conditionals if I need to :)

============

p@ger\x41\x41\x69
@AvishekNayal

============

How you test for takeovers and oauth bypass

============

For takeovers I use meg (https://github.com/tomnomnom/meg) to request pages, and gf with some common strings (https://github.com/tomnomnom/gf/blob/master/examples/takeovers.json). I also have a simple shell script to look for dangling cnames (https://github.com/tomnomnom/dotfiles/blob/master/scripts/check-cname).

I don't know much about oauth bypasses though sorry!


============

niyaax
@Diniox10

If you get a program with only main app as the target, whats your method of approach and what type of bugs will you be looking to find?

============

Other than the usual suspects (XSS, SSRF, ORs etc) I try to look for IDORs, between unrelated accounts, and between accounts in the same org (if the app has a concept of such a thing).

I try to find functionality that's unique to that app, figure out how it works, read the docs
2 more replies
Rejected Hacker
@rh21_a

============
Rejcted Hacker
@rh21_a

Not sure anyone has asked, how are you? Grinning face

============

Thank you!

I am quite tired, but mostly OK. Lockdown is hard!

============

Sayon Dutta
@SayonDutta_

Which type of bug do you think is more common in websites now . I know Path Traversal , Bussiness logic , CSRF , and some knowledge of XSS .
Should I look for these or I should try another ?
Thank you .

============

I think XSS is probably still the most common issue to find.

As for if you should try another: Yes! The more you know the more likely you are to find something, and the more obscure it is the less likely it is to be a dupe ;)
1 more reply


============

Sayon Dutta
@SayonDutta_

After selecting a target how to approach it . Means firstly we should create account surf like normal user or what should we do , could you tell in brief ?
Thank you ...

============

That's a good first step! I have it running through burp while I do that. I also try to make two or more accounts to check for IDORs.

I try to act like an inquisitive user who wants to know what every feature does; trying to think like a software tester helps too!

============
𝕭𝖑𝖆𝖈𝖐 𝕯𝖗𝖆𝖌𝖔𝖓
@blckdr4gon

Offtopic Question But Still Wanna Ask..
What are the top 10 bugs that he hunts on the web apps?

============

I'm not sure I even have a top 10! Rolling on the floor laughing

I always look for XSS because it's easy to check for while browsing an app to learn more about it. Ditto Open Redirects (and they are often useful in chains)

I'm very fond of looking for sensitive information exposure issues too.
2 more replies


============

Morad adnan
@Mourad_Adn

Hi tom.  When u have a lot of info . Started from recon.( Active . Passive . Finding the hide endpoint. JsFile.sensitive data. info.... )  how do u planning ur job. From the beginning to write a repot.

============

(1/2) I don't do a great deal of planning, but when I have a lot of info I try to look for the bits that stand out / are different.

Honestly I look for things I find interesting and then dig into them in a pretty unstructured way.

(2/2) I use tools like gf (https://github.com/tomnomnom/gf), html-tool (https://github.com/tomnomnom/hacks/tree/master/html-tool), and urinteresting (https://github.com/tomnomnom/hacks/tree/master/urinteresting) to try and spot interesting things to look in to.

Every target is different, and if I had a plan I'd find it hard to stick to it See-no-evil monkey




============

Rejected Hacker
@rh21_a

Will bug bounty hunting be more fruitful as you get invited to private programs from lack of competition or do you always find lots on old programs?


============

I think so! The more stuff there is to look at the more likely it is you can find something.

It is easy to get overwhelmed and not know what to look at though. When that happens I try to pick programs for services I already know and use, or those that use tech I know well

============

Luis Lopez
@Luisk2

Hello all, any tips to approach a soap web service, what kind of bugs do you tried on this? :) thanks!

============

IMO the important thing to remember is that SOAP is just a transport, it's still just an app accepting parameters from a user - whether those parameters come from a query string, JSON, XML... It doesn't matter :)
2 more replies

============

Victor Catalan
@vimicasa

What business/entrepreneurship opportunities do you see in 5-10 years today in this field?

============

Honestly, that's not something I think about much, or know a great deal about; sorry!

============

Robin Lunde
@pwn_panda

How do you do parameter discovery and testing? Do you brute force all parameters, do you harvest them from source using a tool? Or maybe a combination?

============

I harvest them from the output of waybackurls, my burp history, and google dorks and then use unfurl (https://github.com/tomnomnom/unfurl) to extract them. I use param miner (https://github.com/PortSwigger/param-miner) on endpoints, but mostly when I don't have much info about a particular endpoint
PortSwigger/param-miner
Contribute to PortSwigger/param-miner development by creating an account on GitHub.
github.com

============

dark_warlord14
@dark_warlord14

Consider I have 1000 https urls and I only want to filter those whose index.php has changed since the last time I saw it.
How can I do this with meg?

============

(1/2) The bit that makes this tricky is that meg uses a sha1 hash of the page content as a filename so if the response changes even slightly (e.g. the server time in a header) then it will get a new filename.

It should be possible to script it though...

...if you restore the old and new responses in two different dirs (e.g. called old and new) you could do something like 

find old/ -maxdepth 1 -mindepth 1 -type d -exec basename {} \; | while read dir; do echo $dir; diff old/$dir/* new/$dir/*; done

..this assumes there's only one file in each dir (i.e. only the results for a meg run against /index.php are in each dir)

============

noob_charlie
@paranoidd34

how to use bugbounty achivements like good rank in any bugbounty platform to get job in company .

============

Writing about the things you learn on your bug bounty adventures is a great way to improve your understanding, help the community, and gain exposure at the same time.

Prospective employers can read about your skills and see how good your communication skills are at the same time

============

PRAMOD KUMAR YADAV
@pk_12397

Hi,
 How can i automate fuzzing like i am getting endpoint urls from ParamSpider and i have wfuzz can i feed all urls together from stored output txt files?. As i am able to feed it one by one. Please suggest me

============

It sounds like using a loop in bash might be a good way to do it. My VirSecCon talk covered doing that sort of thing: https://youtube.com/watch?v=s9w0KutMorE :)

============
Thiezn
@SoulManThiezn

Any tips for Server-side template injection?

============

The portswigger labs provide a fantastic place to practice them (https://portswigger.net/web-security/server-side-template-injection), but I learnt SSTI mostly from them so I don't have a great deal to add to their explanations!

============
Thiezn
@SoulManThiezn

Any tips for keeping track of recon data on programs your working? How do you detect and keep track of changes or findings of a program. Do you perhaps keep a database per target that your various tools can plug into?

============

I like the way recon-ng organises things when it comes to domains, ports, users etc. I often have a recon-ng database/workspace per target.

For other stuff I usually use flat text files stored in a directory tree and leverage tools like find, grep, and xargs to process them :)


============
sw33tLie
@sw33tLie

nmap is fast, masscan is not very accurate at acceptable rates...any idea to improve the accuracy when dealing with a large amount of hosts without waiting for ages?

ming I want to check for all the 65535 ports and not just the most common ones

============

You can do a decent job with nmap if you tweak the scan type and --min-rate options; nmap has a lot of options so they're worth playing with

Consider using a well-connected VM from DigitalOcean or similar; your connection will usually be a bottle neck that sofware can't overcome

============
Roel Philippeth
@RPhilippeth

Do you have planned webinars in the nearby future?

============

Yes I'm doing it right now.
```

  

## Videos by RogueSMG

### [**Guide to Failing at Bug Bounties - Initial Recon**](https://www.youtube.com/watch?v=7SfXpXAMiHw)

### [**What after Recon? : URLs - Easy $$$**](https://www.youtube.com/watch?v=_d2o5OjByTA)

### [**What after Recon? - Sup Subdomains?!**](https://www.youtube.com/watch?v=VC_JYH45s74)

### [**What after Recon? - Manual Hunting: Escaping the Recon Trap**](https://www.youtube.com/watch?v=EvZ43Hww8JU)

### [**What after Recon? - Demystifying JavaScript Files**](https://www.youtube.com/watch?v=NjJ_f1y7Kz4)

### [**No BS Guide - Better Subdomain Enumeration**](https://www.youtube.com/watch?v=zJ4JzPmMDp4)

### [**No BS Guide - ADVANCED BURP (FREE) TRICKS FOR BUG BOUNTY**](https://www.youtube.com/watch?v=ruu9K0K9YjM)

-   Create a Marco for automatically capturing CSRF token

### [**No BS Guide - Supercharge your Scripts with Xargs**](https://www.youtube.com/watch?v=nDiLPOoCFE4)

  

## **Live Bug Hunting with At0m**

#### Part 3

[https://www.youtube.com/watch?v=UPMWJpXUv5g](https://www.youtube.com/watch?v=UPMWJpXUv5g)

-   Showing the Nuclei template of CVE-2022-2035 (XSS bug of SCORM Engine) → TODO: check it
    -   [https://nvd.nist.gov/vuln/detail/CVE-2022-2035](https://nvd.nist.gov/vuln/detail/CVE-2022-2035)
    -   Check newest/updated CVEs on [https://www.tenable.com/cve](https://www.tenable.com/cve)
-   Query on Shodan to collect all IPs by searching for `html.title: “Rustici”` ([https://rusticisoftware.com/?utm\_source=google&utm\_medium=natural\_search](https://rusticisoftware.com/?utm_source=google&utm_medium=natural_search))
-   Also found this XSS bug on `cdc.gov`

  

-   Read the CVE description and google dork for example for [CVE-2017-9674](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2017-9674) Google dork to find any websites containing the vulnerable path

```
inurl: index.php/content/text/1?return_url=
```

-   Target domain: `army.mil`
-   His CVE-2020-21161 nuclei template gives some false positives → TODO: check it

  

#### Part 2

[https://www.youtube.com/watch?v=-Kamfq\_FQm8](https://www.youtube.com/watch?v=-Kamfq_FQm8)

-   Target domain: `army.mil`
-   Install extension HackTools to easily copy payloads for testing: [https://addons.mozilla.org/en-US/firefox/addon/hacktools/?utm\_source=addons.mozilla.org&utm\_medium=referral&utm\_content=search](https://addons.mozilla.org/en-US/firefox/addon/hacktools/?utm_source=addons.mozilla.org&utm_medium=referral&utm_content=search)

  

#### Part 1

[https://www.youtube.com/watch?v=6GYoypgbqyQ](https://www.youtube.com/watch?v=6GYoypgbqyQ)

-   Target domain: `pentagon.mil`

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.yL_ueE6z_1qO1mA.webp)](https://strongcourage.github.io/_astro/Untitled.yL_ueE6z_1qO1mA.webp)

-   Use [https://chaos.projectdiscovery.io/#/](https://chaos.projectdiscovery.io/#/) to find/classify targets and also existing subdomains
    -   For example 24 programs offering swags :)
    -   [projectdiscovery/public-bugbounty-programs](https://github.com/projectdiscovery/public-bugbounty-programs)
    -   Check this video for the script to download all data from Chaos [https://www.youtube.com/watch?v=xJTxdhCRaC0](https://www.youtube.com/watch?v=xJTxdhCRaC0)
        -   Bash script: [https://github.com/crowdhacktivity/chaos\_bash\_script/blob/master/chaos.sh](https://github.com/crowdhacktivity/chaos_bash_script/blob/master/chaos.sh)

## [**Recon Automation for Bug Bounties | Using Chaos Data-Set**](https://www.youtube.com/watch?v=xJTxdhCRaC0)

  

## [**Live Recon on Epic's Games Bug Bounty Program**](https://www.youtube.com/watch?v=FGwgnHLmKRE)

-   TODO: check the recon methodology

  

## **Bug Bounty | Basic Recon Automation by Musab Khan**

-   Part 1: [https://www.youtube.com/watch?v=IkSsnQpzPjs](https://www.youtube.com/watch?v=IkSsnQpzPjs)
-   Part 2: [https://www.youtube.com/watch?v=EZgxKP7HGLI](https://www.youtube.com/watch?v=EZgxKP7HGLI)
-   Part 3: [https://www.youtube.com/watch?v=E8TeltK34-Y](https://www.youtube.com/watch?v=E8TeltK34-Y)

## [**Offensive Recon - Bug Hunter's Playbook**](https://www.youtube.com/watch?v=UrdvDCb4Gz8) **by Harsh Bothra**

-   Slides: [https://github.com/harsh-bothra/Security-Talks-Slides/blob/main/Talks/Offensive Recon – Bug Hunter’s Playbook.pdf](https://github.com/harsh-bothra/Security-Talks-Slides/blob/main/Talks/Offensive%20Recon%20%E2%80%93%20Bug%20Hunter%E2%80%99s%20Playbook.pdf)
-   Scope-based Recon
    -   **Small Scope**: Single/Multiple page applications
        -   Directory Enumeration
        -   Service Enumeration
        -   Broken Link Hijacking
        -   JS Files for Hardcoded APIs & Secrets
        -   GitHub Recon (acceptance chance ~ Depends upon Program)
        -   Parameter Discovery
        -   Wayback History & Waybackurls
        -   Google Dork (Looking for Juicy Info related to Scope Domains)
        -   Potential URL Extraction for Vulnerability Automation (GF Patterns + Automation Scripts)
    -   **Medium Scope**: .target.com or similar (multiple applications)
        -   Subdomain Enumeration
        -   Subdomain Takeovers
        -   Misconfigured Third-Party Services
        -   Misconfigured Storage Options (S3 Buckets)
        -   JS Files for Domains, Sensitive Information such as Hardcoded APIs & Secrets
        -   Internet Search Engine Discovery (Shodan, Censys, Fofa, BinaryEdge, Spyse Etc.)
        -   Google Dork for Increasing Attack Surface
        -   SAME: Broken Link Hijacking / Directory Enumeration / Service Enumeration / Parameter Discovery / Potential URL Extraction for Vulnerability Automation (GF Patterns + Automation Scripts)
    -   **Large Scope**: Everything in scope
        -   Tracking & Tracing every possible signatures of the Target Application (Often there might not be any history on Google related to a scope target, but you can still crawl it.)
        -   Subsidiary & Acquisition Enumeration (Depth – Max)
        -   DNS Enumeration
        -   SSL Enumeration
        -   ASN & IP Space Enumeration and Service Identification
        -   SAME + And any possible Recon Vector (Network/Web) can be applied.

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.Bys2qJJ3_2g3nVA.webp)](https://strongcourage.github.io/_astro/Untitled.Bys2qJJ3_2g3nVA.webp)

-   Automating your Recon over Cloud allows you to Hack while Sleeping.
    -   A Cloud Service Provider (AWS, GCP, Digital Ocean, etc.)
    -   Create a VM & Install Necessary Tools (Create a re-usable Installation Script)
    -   Clone your Automation Scripts to Cloud
    -   Create a Linux Screen & Run your automation
    -   Exit & Enjoy !
    -   Login to VPS again to see the results ;)
    -   Screen keeps your commands running on the background and doesn’t terminate jobs if SSH timeouts or force closed.

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.CZ0DkRxK_Z1S9wtj.webp)](https://strongcourage.github.io/_astro/Untitled.CZ0DkRxK_Z1S9wtj.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.CLm1JvUH_16EKEc.webp)](https://strongcourage.github.io/_astro/Untitled.CLm1JvUH_16EKEc.webp)

[![Extract urls relevant to bugs using gf](https://strongcourage.github.io/_astro/Untitled.DCMbmJSe_Z1A3beh.webp)](https://strongcourage.github.io/_astro/Untitled.DCMbmJSe_Z1A3beh.webp)

Extract urls relevant to bugs using gf

```
# Search for sensitive information of resolved subdomains
cat framer.com_resolved | githound
# Run dalfox
cat framer.com_xss | dalfox pipe
```

-   Install script: TODO check and adapt
    -   Add command to install programs using pip
    -   [harsh-bothra/Bheem](https://github.com/harsh-bothra/Bheem)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.BH3qAPPG_1qCn49.webp)](https://strongcourage.github.io/_astro/Untitled.BH3qAPPG_1qCn49.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.LQ3xRleW_2bm4Vh.webp)](https://strongcourage.github.io/_astro/Untitled.LQ3xRleW_2bm4Vh.webp)

  

  

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.aoNXmn0n_ZbLfg9.webp)](https://strongcourage.github.io/_astro/Untitled.aoNXmn0n_ZbLfg9.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.Cc9WmtNS_Z1OR9wq.webp)](https://strongcourage.github.io/_astro/Untitled.Cc9WmtNS_Z1OR9wq.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.DBv03Ixj_1yX9OE.webp)](https://strongcourage.github.io/_astro/Untitled.DBv03Ixj_1yX9OE.webp)

  

## TODO: **Hunting Evasive Vulnerabilities: Finding Flaws That Others Miss by James Kettle**

[https://www.youtube.com/watch?v=skbKjO8ahCI](https://www.youtube.com/watch?v=skbKjO8ahCI)

  

## Video by Assetnote

### **Bug Bounty Redacted #3: Hacking APIs & XSS, SQLi, WAF Bypass in a regional web application**

  

## [**Web Application Penetration Testing (live) (recon) (dod)**](https://www.youtube.com/watch?v=mpxhbIZ2qP0)

  

## Advanced guide to find good bugs

### SQL injection

-   [m4ll0k/Atlas](https://github.com/m4ll0k/Atlas)

### Thinking outside the box

  

## Video by [**krypt0mux**](https://www.youtube.com/@zoidsec)

### [**BugBounty Tip 1: Scanning At Scale \[CIDR,Masscan, Logger++, Httpx\]**](https://www.youtube.com/watch?v=hCZiI7n7jl8)

CIDR: Classless Inter-Domain Routing

-   From shodan, search `org:”paypal”`, found the first IP `173.0.89.44`
-   Search this IP on [whois.arin.net](http://whois.arin.net/) → [https://whois.arin.net/rest/net/NET-173-0-80-0-1/pft?s=173.0.89.44](https://whois.arin.net/rest/net/NET-173-0-80-0-1/pft?s=173.0.89.44) → found `Net Range 17230.80.0/20`

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.3X63twts_xPaS9.webp)](https://strongcourage.github.io/_astro/Untitled.3X63twts_xPaS9.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.Do2iVlqE_Z1gEYRl.webp)](https://strongcourage.github.io/_astro/Untitled.Do2iVlqE_Z1gEYRl.webp)

-   Run masscan on the net range (MUST use VPS ?)

```
masscan --range 173.0.80.0/20 -p8080,80,443 -oG paypal-ips.txt --rate 10000
# get only the IPs
cat paypal-ips.txt | awk '{print $4}' | grep "173" | httpx | anew ips-resolved.txt
```

-   [pry0cc/axiom](https://github.com/pry0cc/axiom)

```
# Don't find this screenshot anymore on the github repo
subfinder -silent -d vimeo.com | zdns A | tee dns.log | jq '.[].answers?[]?' | jq -r 'select(.type == "A") | .answer' | tee ips.log | httprobe | tee http.log | aquatone 
```

-   Add Net Range in Burp Scope → Host or IP range.
    -   Options → Intercept Client Requests → Click `And URL Is in target scope`
    -   Config scope in Burp → Copy alive 200 hosts and open all hosts on Firefox → enjoy Site map
-   Burp Logger++: filter out interesting response / request for specific bugs / sensitive data
    
    -   Filter Library → `Response.Body CONTAINS “Aws”`
    -   Grep Values → search for `url=`
    
      
    

### [**Bugbounty Tip 2: Monitoring JavaScript With (GetJS,JSMon & Telegram)**](https://www.youtube.com/watch?v=pyTPBUy86dc)

-   [robre/jsmon](https://github.com/robre/jsmon)
-   [003random/getJS](https://github.com/003random/getJS)

```
go install -v github.com/003random/getJS@latest

cat paytm.com | httpx | tee -a paytm-resolved.txt
cat paytm-resolved.txt | getJS -complete -resolve | tee -a targets/paytm

# Setup telegram bot

python3 jsmon.py

# Setup crontab
crontab -e 
# 1 using nano for editing
@daily python3 jsmon.py
```

  

### [**BugBounty Tip 3: Setting up Axiom In a VPS for Bugbounty**](https://www.youtube.com/watch?v=0EtXFG_LJtk)

  

### [**Installing and Using XSSTron for Bug Bounties**](https://www.youtube.com/watch?v=AZCQ2WeMafw)

-   [RenwaX23/XSSTRON](https://github.com/RenwaX23/XSSTRON)

```
at subs.txt | gau | grep "&" | grep -v "internetnz.nz" | tee -a links.txt
# Copy all links in links.txt and paste on XSSTRON to automatically find XSS
```

  

## [**Learn with @DarkLotusKDB: Recon with Shodan & Spyse,XSS, Bypass OpenRedirects, SSRF, BugBunty Bot!!!**](https://www.youtube.com/watch?v=66HqaFCF4Kk)

-   Video notes: [https://attacker-codeninja.github.io/2021-07-03-Learn-with-darklotuskdb-Recon/](https://attacker-codeninja.github.io/2021-07-03-Learn-with-darklotuskdb-Recon/)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.DyjaBEKY_1yaech.webp)](https://strongcourage.github.io/_astro/Untitled.DyjaBEKY_1yaech.webp)

#### Subdomain Enumeration

-   [darklotuskdb/sd-goo](https://github.com/darklotuskdb/sd-goo): Enumerate Subdomains Through Google Dorks (SHOULD use VPN/Tor)
-   Facebook Certificate Transparency Monitoring: [https://developers.facebook.com/tools/ct/search](https://developers.facebook.com/tools/ct/search)
    -   Subscriptions Tab to get notification email whenever there are new subdomains ?

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.8V9fLbeg_70eop.webp)](https://strongcourage.github.io/_astro/Untitled.8V9fLbeg_70eop.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Untitled.BKHcGdNm_Z1yhf6K.webp)](https://strongcourage.github.io/_astro/Untitled.BKHcGdNm_Z1yhf6K.webp)

-   [https://spyse.com/](https://spyse.com/) → Can’t access ???
    -   [https://darklotus.medium.com/part-2-easy-xss-on-mostly-educational-websites-via-moodle-7c7a3ee84b70](https://darklotus.medium.com/part-2-easy-xss-on-mostly-educational-websites-via-moodle-7c7a3ee84b70)
    -   [https://pentestlab.blog/2020/06/15/spyse-a-cyber-security-search-engine/](https://pentestlab.blog/2020/06/15/spyse-a-cyber-security-search-engine/)

  

## [**Learn with @R0X4R: Recon Automation & How To Approach For Help!!.**](https://www.youtube.com/watch?v=AMj91azYUmE)

[https://attacker-codeninja.github.io/2021-06-27-Learn-with-R0X4R-Recon-Automation/](https://attacker-codeninja.github.io/2021-06-27-Learn-with-R0X4R-Recon-Automation/)

```
wget https://chaos-data.projectdiscovery.io/dell_technologies.zip --no-check-certificate
unzip dell_technologies.zip

# dnsx is a fast and multi-purpose DNS toolkit allow to run multiple probes using retryabledns library.
# check live subdomains ???
cat dell.com.txt | dnsx

# Port scanning using Sublist3r
python3 sublist3r.py -d dell.com -p 21,80,443

# Port 21 - FTP: SHOULD check default creds like anonymous:anonymous

# QuickXSS
# always check payload "><img src=x oneerror=prompt(1)>
```

-   check [https://gist.github.com/R0X4R](https://gist.github.com/R0X4R)

## [**Learn with @ManasH4rsh : Using Burp Like A Pro!!!**](https://www.youtube.com/watch?v=vGjHkstKyQI)

-   Site map → Right click → Engagement tool → Find scripts → load js files
    -   [https://portswigger.net/support/using-burp-suites-engagement-tools](https://portswigger.net/support/using-burp-suites-engagement-tools)
    -   Content Discovery, like directory fuzzing
    -   Analyze target
-   Match and Replace → Request header match `user` replace `admin`
    
    -   Check more [https://github.com/daffainfo/match-replace-burp/blob/main/match-replace-burp.json](https://github.com/daffainfo/match-replace-burp/blob/main/match-replace-burp.json)
    -   Settings → Load settings → Select `match-replace-burp.json` → CAN add more and enabled depending on concrete cases
        
        [![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2023-01-15_at_21.21.51.BMeLNU85_Z1BCM17.webp)](https://strongcourage.github.io/_astro/Screenshot_2023-01-15_at_21.21.51.BMeLNU85_Z1BCM17.webp)
        
    -   Help companies to identify your traffic and separate them from malicious traffic by adding a custom User-Agent to all of your requests.
    
    [![External image](https://pbs.twimg.com/media/E53ADDAXoAIPKzg?format=png&name=small)](https://pbs.twimg.com/media/E53ADDAXoAIPKzg?format=png&name=small)
    
-   Plugin Burp Bounty → add Active Profiles to search for CORS, IDOR, SSRF bugs
    -   Add more payloads, like `?payload=` → Insert point type `All` → Match and Replace to automatically replace token with our payloads
-   Plugin Logger++
    -   Grep Values → Regex `id=` → Search then analyze results

## [**Learn With RogueSMG: Fuzzing Path For Finding Info Leaks and More !!**](https://www.youtube.com/watch?v=-1zDtCM5-qM)

  

## [Bugcrowd](https://www.youtube.com/watch?v=La3iWKRX-tE) [**Recon & Discovery**](https://www.youtube.com/watch?v=La3iWKRX-tE)

  

## [**#NahamCon2022**](https://www.youtube.com/hashtag/nahamcon2022) **- Jason Haddix (**[**@jhaddix**](https://www.youtube.com/channel/UCk0f0svao7AKeK3RfiWxXEA)**): The Bug Hunter’s Methodology: Application Analysis v1**

[https://www.youtube.com/watch?v=HmDY7w8AbR4](https://www.youtube.com/watch?v=HmDY7w8AbR4)

  

## [**Live API Bug Bounty Training - The Hacktivists**](https://www.youtube.com/watch?v=HXci0-NSwOs)

  

## Z-winK University - Bug bounty education

### BB101#6: Recon & Approach

-   Target: Twitter on H1

  

### BB101#17: Recon Subdomains with Intruder for Auth Bypass

-   Target: Twitter on H1
-   Similar to BB101#18 using Cluster Bomb attack to scan for useful files
    -   Scan for all subdomains using a list of important files → could be slow
    -   Scan for all subdomains, but only using a specific directory/file that is interesting from manual test → faster
-   Find open api-doc endpoints on a target, which dump a ton of APIs → use those APIs to look for broken access control issues
    -   Payload example: `/api/v2/api-docs`, `v2/api-docs`
-   After finding this kind of issue, we can use this method again to search the same APIs for Auth Bypass using an auth token from another site
-   Pay more attention on 403 response
    -   Can copy cookies, like `Authorization: Bearer XXX` of one subdomain and add it to other subdomains to see whether it helps for 403 bypass

### BB101#18: Approaching a Public Target

-   Target: [https://bugcrowd.com/pinterest](https://bugcrowd.com/pinterest)
-   [https://subdomainfinder.c99.nl/](https://subdomainfinder.c99.nl/) to private scan [`pinterest.com`](http://pinterest.com/) → Paste outputs to OpenOffice :D
-   BurpSuite → Target Scope → Advanced options

```
\.pinterest\.com
pinterest\.com
```

-   Cluster Bomb attack to find live subdomains by checking http/https response
    -   First payload: `http`, `https`
    -   Second payload: all subdomains of pinterest we found previously
    -   Check `“Update Host header to match target”` to automatically adapt the Host value in the request
    -   Create new resource pool → Maximum concurrent requests 788 ???
    -   Copy all alive https subdomains to a txt file

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_15.51.37.Fp4FsOX2_ZFKtpI.webp)](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_15.51.37.Fp4FsOX2_ZFKtpI.webp)

-   Try to apply 403 bypass techniques on 403 subdomains
    
    -   Burp plugin: `403 Bypasser` → copy all Header Payloads and paste them to a request on Repeater tab
    -   We can also try different local IPs or payloads
    
    [![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_16.05.24.Hx32RlN6_1qd8l1.webp)](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_16.05.24.Hx32RlN6_1qd8l1.webp)
    
-   For each subdomain, scan for useful files
    
    -   Sniper attack with Maximum concurrent requests 100
    -   Payload: importantFiles.txt ??? TODO find a list of important files for scanning
    -   Expect to get a lot of 301 Moved Permanently and 404
    
    [![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_16.15.56.DYQbejv-_1aeBQj.webp)](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_16.15.56.DYQbejv-_1aeBQj.webp)
    

### BB101#20: Rapidly Testing APIs for Broken Access Control

-   In case we find open api, save to json file, open it on Firefox → copy all APIs (paths) to a txt file
-   Clean them, try to Replace All parameters, like `{advertiser_id}`, `{bill_id}`, by a valid value, such as `12345`
-   Sniper attack using those modified APIs as payloads
    
    -   Need to add Auth token to actually work
    -   If 200 using not-my-IDs → found IDOR 🙂
    -   If 400 Bad request → SHOULD to manually update the requests because of missing some parameters, depending on the error message
    -   If 405 Method not allowed → SHOULD fuzz other methods, need to add crafted body requests
    -   COULD obtain P1, P2 bugs
    
    [![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_17.08.05.DjxF1fOK_oa9N3.webp)](https://strongcourage.github.io/_astro/Screenshot_2023-01-10_at_17.08.05.DjxF1fOK_oa9N3.webp)
    

### BB101#21: Hacking Pinterest for Two Weeks

-   Target: [https://bugcrowd.com/pinterest](https://bugcrowd.com/pinterest)

  

### BB101#23: Hacking Methodology & Mindset

[https://bugcrowd.com/vulnerability-rating-taxonomy](https://bugcrowd.com/vulnerability-rating-taxonomy)

  

### Find XXE with BurpSuite Intruder Content-Type Scanning

-   Target: OWASP Top 10 HTB
-   Fuzz Content-Type of POST request using this list [https://github.com/danielmiessler/SecLists/blob/master/Discovery/Web-Content/web-all-content-types.txt](https://github.com/danielmiessler/SecLists/blob/master/Discovery/Web-Content/web-all-content-types.txt)
-   Found that the server accepts Content-Type as `application/json` or `application/xml`
-   If `application/xml` → Potential XXE bug
-   Applied for **POST/PUT/PATCH requests**

## Udemy: Recon for Bug Hunters and Penetration Testers

### Google Dorking

```
# Find directory listing
intitle:index of / site:target.com

# Search for wordpress vulnerablbe plugins (e.g., smush) and themes
inurl:/wp-admin/admin.php?page=smush
inurl:"/wp-admin/customize.php?theme="

# For SQLi
intext:"Warning: mysql_query()"
```

-   Some websites for Google Dorking
    -   Use advanced search operators (Google Dorks) to find juicy information about target websites: [https://pentest-tools.com/information-gathering/google-hacking](https://pentest-tools.com/information-gathering/google-hacking)
    -   [https://dorksearch.com/](https://dorksearch.com/)

## [**#NahamCon2022EU**](https://www.youtube.com/hashtag/nahamcon2022eu)**: Attacking Wide Scopes by @Hussein98d**

-   Some examples
    -   Yahoo: [https://hackerone.com/yahoo?type=team](https://hackerone.com/yahoo?type=team)
    -   Atlassian: [https://bugcrowd.com/atlassian](https://bugcrowd.com/atlassian)
    -   FIS: [https://bugcrowd.com/fis](https://bugcrowd.com/fis)
    -   Apple: [https://security.apple.com/bounty/](https://security.apple.com/bounty/)
-   Challenges
    -   Don’t know where to start
    -   Easy to miss vulnerabilities without using a systematic approach
    -   Others may find low hanging fruit bugs before you

### Strategies

#### More subdomains

-   Casual subdomain enumeration
-   Use a lot of permutation based on the words found in the target, for example using [subfinder/goaltdns](https://github.com/subfinder/goaltdns)

```
# Found 125
wc -l subdomains.txt
cat subdomains.txt | tr "." "\n" | sort -u > words
goaltdns -l subdomains.txt -w words -o output
cat output | puredns resolve > resolved
# Found 172
wc -l resolved
```

-   More subdomains using [cramppet/regulator](https://github.com/cramppet/regulator) (Repeat the process 2-3 times)

```
# Supply the hostnames found to REGULATOR: python3 main.py <example.com> <hosts-file> <output-file>
python3 main.py target.com target target.rules
./make_brute_list.sh target.rules target.brute
puredns resolve target.brute --write target.valid
# Found 224
wc -l target.valid
```

#### Keep going deeper

-   Full port scans on all subdomains found using `gau`, `waybackmachine`, `archive.org`
-   Use `Katana` + `gospider` + `hakrawler` to crawl all subdomains, save all in one file and `sort -u`
-   Grep for interesting strings in the crawled data output
    -   `egrep “admin|login|signup|register|upload|\.php” crawl`
    -   `grep “/api” crawl`
-   Use dorking → don’t limit yourself to dorking on Google, but also go for Bing, DuckDuckGo, Yahoo, Ask, …
    
    ```
    site:subdomain.target.com
    site:apple.target.com "admin"
    ```
    
-   Use axiom to quick scan all your hosts for sensitive files → file like `error.php` might also return some sensitive data
    
    ```
    axiom-scan probed -m ffuf -o output
    ```
    
-   Use Shodan dorking
    
    ```
    ssl:"Company"
    org:"Fidelity National Information Service Inc."
    ```
    
-   Bing dorking `“Copyright Company 2020”` → found a new subdomain → found SQLi via Cookie
-   Monitor new subdomains using [elfarsaouiomar/monitor-new-subdomain](https://github.com/elfarsaouiomar/monitor-new-subdomain)
-   If I ever see `.php` or `.aspx`, I will start testing those applications first
-   Stick to a target for a good amount of time, like hacking 2-3 months on the same target
-   Leverage [chat.openai.com](http://chat.openai.com/) to build these tools

  

## [**How to Find More Subdomains (Using Permutations)!**](https://www.youtube.com/watch?v=NuhiWBGo684)

-   [https://hover.blog/whats-a-domain-name-subdomain-top-level-domain/](https://hover.blog/whats-a-domain-name-subdomain-top-level-domain/)
    
    [![External image](https://149434221.v2.pressablecdn.com/wp-content/uploads/2018/10/parts-of-domain-name.jpg)](https://149434221.v2.pressablecdn.com/wp-content/uploads/2018/10/parts-of-domain-name.jpg)
    
-   [dashboard.dev.site.com](http://dashboard.dev.site.com/) OR [dashboard-dev.site.com](http://dashboard-dev.site.com/)
-   Use common tools to find subdomains `domains.txt`
-   Create `perm.txt` including common subdomain words, for example:
    
    ```
    api
    admin
    dev
    test
    ```
    
-   Some wordlists
    -   [https://github.com/theMiddleBlue/DNSenum/tree/master/wordlist](https://github.com/theMiddleBlue/DNSenum/tree/master/wordlist)
    -   Assetnote: [https://wordlists-cdn.assetnote.io/data/manual/best-dns-wordlist.txt](https://wordlists-cdn.assetnote.io/data/manual/best-dns-wordlist.txt)
    -   Jhaddix’s all.txt: [https://gist.github.com/jhaddix/f64c97d0863a78454e44c2f7119c2a6a](https://gist.github.com/jhaddix/f64c97d0863a78454e44c2f7119c2a6a)
    -   [https://gist.githubusercontent.com/six2dez/a307a04a222fab5a57466c51e1569acf/raw](https://gist.githubusercontent.com/six2dez/a307a04a222fab5a57466c51e1569acf/raw)
-   More tools / methods
    -   [https://pentester.land/blog/subdomains-enumeration-cheatsheet/](https://pentester.land/blog/subdomains-enumeration-cheatsheet/)
    -   [topics/subdomain-bruteforcing](https://github.com/topics/subdomain-bruteforcing)
    -   [https://sidxparab.gitbook.io/subdomain-enumeration-guide/active-enumeration/dns-bruteforcing](https://sidxparab.gitbook.io/subdomain-enumeration-guide/active-enumeration/dns-bruteforcing)
-   Use [infosec-au/altdns](https://github.com/infosec-au/altdns) to generate permutations, alterations and mutations of subdomains and then resolve them

```
altdns -i domains.txt -o alt-output.txt -w perm.txt
```

-   [vortexau/dnsvalidator](https://github.com/vortexau/dnsvalidator) : Maintains a list of IPv4 DNS servers by verifying them against baseline servers, and ensuring accurate responses.

```
dnsvalidator -tL https://public-dns.info/nameservers.txt -threads 20 -o resolvers.txt
```

-   [projectdiscovery/shuffledns](https://github.com/projectdiscovery/shuffledns)

```
shuffledns -l alt-output.txt -r resolvers.txt -o final.txt

# From alt-output.txt 165 to final.txt 9 -> found 2 more subdomains
```

## [**FirstBloodv3-Finding Bugs in Realistic Environment (HackEvent Dec 2022) BugBountyHunter.com**](https://www.youtube.com/watch?v=lKtQVTsXsJM)

  

## **ProgrammerBoy’s videos on TryHackMe Nahamstore**

-   Free room: [https://tryhackme.com/room/nahamstore](https://tryhackme.com/room/nahamstore)

### [**TryHackMe-Nahamstore Bug Bounty Recon Part 1**](https://www.youtube.com/watch?v=989i4ZiIw6k)

### [**TryHackMe-Nahamstore Bug Bounty Recon Part 2**](https://www.youtube.com/watch?v=-jGFabLLbAc)