---
title: "OffSec Proving Grounds Write-ups"
slug: offsec-pg-writeups
canonical_url: https://strongcourage.github.io/posts/offsec-pg-writeups/
collection: Posts
published_at: 2023-09-14T00:00:00.000Z
updated_at: 2023-09-14T00:00:00.000Z
tags: []
excerpt: "My write-ups for OffSec Proving Grounds machines: enumeration, foothold and privilege escalation, one page per box."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/offsec-pg-writeups/
- You are here: Home > Posts > Posts > OffSec Proving Grounds Write-ups

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

My notes from working through OffSec Proving Grounds machines, kept here as write-ups: how I enumerated each box, got a foothold, and escalated to the flag. Each row below is one machine. Open it for the full walkthrough with commands and screenshots.

### Machines

| # | Machine | Difficulty | Status | OS | Date |
| --- | --- | --- | --- | --- | --- |
| 1 | [Hunit](https://strongcourage.github.io/posts/offsec-pg-writeups/hunit/) | Intermediate | Done | Linux | 1 Feb 2021 |
| 2 | [Interface](https://strongcourage.github.io/posts/offsec-pg-writeups/interface/) | Easy | Done | Linux | 29 Oct 2020 |
| 3 | [UC404](https://strongcourage.github.io/posts/offsec-pg-writeups/uc404/) | Intermediate | Done | Linux | 22 Oct 2020 |
| 4 | [Pebbles](https://strongcourage.github.io/posts/offsec-pg-writeups/pebbles/) | Easy | Done | Linux | 5 Nov 2020 |
| 5 | [Twiggy](https://strongcourage.github.io/posts/offsec-pg-writeups/twiggy/) | Easy | Done | Linux | 4 Nov 2020 |
| 6 | [Sirol](https://strongcourage.github.io/posts/offsec-pg-writeups/sirol/) | Hard | Done | Linux | 28 Oct 2020 |
| 7 | [Hetemit](https://strongcourage.github.io/posts/offsec-pg-writeups/hetemit/) | Intermediate | Done | Linux | 14 Dec 2020 |
| 8 | [Zino](https://strongcourage.github.io/posts/offsec-pg-writeups/zino/) | Intermediate | Done | Linux | 25 Oct 2020 |
| 9 | [Payday](https://strongcourage.github.io/posts/offsec-pg-writeups/payday/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 10 | [Helpdesk](https://strongcourage.github.io/posts/offsec-pg-writeups/helpdesk/) | Easy | Done | Windows | 25 Oct 2020 |
| 11 | [Clyde](https://strongcourage.github.io/posts/offsec-pg-writeups/clyde/) | Hard | Done | Linux | 26 Oct 2020 |
| 12 | [UT99](https://strongcourage.github.io/posts/offsec-pg-writeups/ut99/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 13 | [Shifty](https://strongcourage.github.io/posts/offsec-pg-writeups/shifty/) | Hard | Done | Linux | 6 Nov 2020 |
| 14 | [Jacko](https://strongcourage.github.io/posts/offsec-pg-writeups/jacko/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 15 | [ClamAV](https://strongcourage.github.io/posts/offsec-pg-writeups/clamav/) | Easy | Done | Linux | 17 Nov 2020 |
| 16 | [Internal](https://strongcourage.github.io/posts/offsec-pg-writeups/internal/) | Easy | Done | Windows | 25 Oct 2020 |
| 17 | [Nukem](https://strongcourage.github.io/posts/offsec-pg-writeups/nukem/) | Intermediate | Done | Linux | 29 Oct 2020 |
| 18 | [Cassios](https://strongcourage.github.io/posts/offsec-pg-writeups/cassios/) | Intermediate | Done | Linux | 18 Dec 2020 |
| 19 | [Sybaris](https://strongcourage.github.io/posts/offsec-pg-writeups/sybaris/) | Intermediate | Done | Linux | 28 Oct 2020 |
| 20 | [Shenzi](https://strongcourage.github.io/posts/offsec-pg-writeups/shenzi/) | Intermediate | Done | Windows | 28 Oct 2020 |
| 21 | [ZenPhoto](https://strongcourage.github.io/posts/offsec-pg-writeups/zenphoto/) | Intermediate | Done | Linux | 24 Oct 2020 |
| 22 | [Fail](https://strongcourage.github.io/posts/offsec-pg-writeups/fail/) | Intermediate | Done | Linux | 31 Jan 2021 |
| 23 | [Nickel](https://strongcourage.github.io/posts/offsec-pg-writeups/nickel/) | Intermediate | Done | Windows | 31 Oct 2020 |
| 24 | [Butch](https://strongcourage.github.io/posts/offsec-pg-writeups/butch/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 25 | [Splodge](https://strongcourage.github.io/posts/offsec-pg-writeups/splodge/) | Intermediate | Done | Linux | 21 Dec 2020 |
| 26 | [Roquefort](https://strongcourage.github.io/posts/offsec-pg-writeups/roquefort/) | Intermediate | Done | Linux | 7 Nov 2020 |
| 27 | [Escape](https://strongcourage.github.io/posts/offsec-pg-writeups/escape/) | Hard | Done | Linux | 17 Nov 2020 |
| 28 | [Nibbles](https://strongcourage.github.io/posts/offsec-pg-writeups/nibbles/) | Intermediate | Done | Linux | 25 Oct 2020 |
| 29 | [Bratarina](https://strongcourage.github.io/posts/offsec-pg-writeups/bratarina/) | Easy | Done | Linux | 25 Oct 2020 |
| 30 | [Reconstruction](https://strongcourage.github.io/posts/offsec-pg-writeups/reconstruction/) | Intermediate | Done | Linux | 17 Nov 2020 |
| 31 | [Nappa](https://strongcourage.github.io/posts/offsec-pg-writeups/nappa/) | Intermediate | Done | Linux | 28 Nov 2020 |
| 32 | [Sorcerer](https://strongcourage.github.io/posts/offsec-pg-writeups/sorcerer/) | Intermediate | Done | Linux | 3 Nov 2020 |
| 33 | [Wombo](https://strongcourage.github.io/posts/offsec-pg-writeups/wombo/) | Easy | Done | Linux | 25 Oct 2020 |
| 34 | [WebCal](https://strongcourage.github.io/posts/offsec-pg-writeups/webcal/) | Intermediate | Done | Linux | 24 Oct 2020 |
| 35 | [Billyboss](https://strongcourage.github.io/posts/offsec-pg-writeups/billyboss/) | Intermediate | Done | Windows | 5 Jan 2021 |
| 36 | [Quackerjack](https://strongcourage.github.io/posts/offsec-pg-writeups/quackerjack/) | Intermediate | Done | Linux | 26 Oct 2020 |
| 37 | [Snookums](https://strongcourage.github.io/posts/offsec-pg-writeups/snookums/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 38 | [Dibble](https://strongcourage.github.io/posts/offsec-pg-writeups/dibble/) | Intermediate | Done | Linux | 13 Nov 2020 |
| 39 | [Banzai](https://strongcourage.github.io/posts/offsec-pg-writeups/banzai/) | Intermediate | Done | Linux | 6 Nov 2020 |
| 40 | [Peppo](https://strongcourage.github.io/posts/offsec-pg-writeups/peppo/) | Hard | Done | Linux | 31 Oct 2020 |
| 41 | [Metallus](https://strongcourage.github.io/posts/offsec-pg-writeups/metallus/) | Easy | Done | Windows | 26 Nov 2020 |
| 42 | [Megavolt](https://strongcourage.github.io/posts/offsec-pg-writeups/megavolt/) | Hard | Done | Linux | 3 Dec 2020 |
| 43 | [Slort](https://strongcourage.github.io/posts/offsec-pg-writeups/slort/) | Intermediate | Done | Windows | 26 Oct 2020 |
| 44 | [Kevin](https://strongcourage.github.io/posts/offsec-pg-writeups/kevin/) | Easy | Done | Windows | 25 Oct 2020 |
| 45 | [Meathead](https://strongcourage.github.io/posts/offsec-pg-writeups/meathead/) | Hard | Done | Windows | 28 Oct 2020 |
| 46 | [AuthBy](https://strongcourage.github.io/posts/offsec-pg-writeups/authby/) | Intermediate | Done | Windows | 27 Oct 2020 |
| 47 | [CookieCutter](https://strongcourage.github.io/posts/offsec-pg-writeups/cookiecutter/) | Hard | Done | Linux | 3 Nov 2020 |
| 48 | [Pelican](https://strongcourage.github.io/posts/offsec-pg-writeups/pelican/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 49 | [Vector](https://strongcourage.github.io/posts/offsec-pg-writeups/vector/) | Hard | Done | Windows | 20 Jan 2021 |
| 50 | [Algernon](https://strongcourage.github.io/posts/offsec-pg-writeups/algernon/) | Intermediate | Done | Windows | 28 Oct 2020 |