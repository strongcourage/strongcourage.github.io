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
| 1 | [Butch](https://strongcourage.github.io/posts/offsec-pg-writeups/butch/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 2 | [Jacko](https://strongcourage.github.io/posts/offsec-pg-writeups/jacko/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 3 | [Sybaris](https://strongcourage.github.io/posts/offsec-pg-writeups/sybaris/) | Intermediate | Done | Linux | 28 Oct 2020 |
| 4 | [Internal](https://strongcourage.github.io/posts/offsec-pg-writeups/internal/) | Easy | Done | Windows | 25 Oct 2020 |
| 5 | [Interface](https://strongcourage.github.io/posts/offsec-pg-writeups/interface/) | Easy | Done | Linux | 29 Oct 2020 |
| 6 | [Payday](https://strongcourage.github.io/posts/offsec-pg-writeups/payday/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 7 | [Hetemit](https://strongcourage.github.io/posts/offsec-pg-writeups/hetemit/) | Intermediate | Done | Linux | 14 Dec 2020 |
| 8 | [Hunit](https://strongcourage.github.io/posts/offsec-pg-writeups/hunit/) |  | Done |  | 1 Feb 2021 |
| 9 | [ClamAV](https://strongcourage.github.io/posts/offsec-pg-writeups/clamav/) | Easy | Done | Linux | 17 Nov 2020 |
| 10 | [Splodge](https://strongcourage.github.io/posts/offsec-pg-writeups/splodge/) | Intermediate | Done | Linux | 21 Dec 2020 |
| 11 | [Nukem](https://strongcourage.github.io/posts/offsec-pg-writeups/nukem/) | Intermediate | Done | Linux | 29 Oct 2020 |
| 12 | [Shenzi](https://strongcourage.github.io/posts/offsec-pg-writeups/shenzi/) | Intermediate | Done | Windows | 28 Oct 2020 |
| 13 | [Cassios](https://strongcourage.github.io/posts/offsec-pg-writeups/cassios/) | Intermediate | Done | Linux | 18 Dec 2020 |
| 14 | [Zino](https://strongcourage.github.io/posts/offsec-pg-writeups/zino/) | Intermediate | Done | Linux | 25 Oct 2020 |
| 15 | [Sorcerer](https://strongcourage.github.io/posts/offsec-pg-writeups/sorcerer/) | Intermediate | Done | Linux | 3 Nov 2020 |
| 16 | [Helpdesk](https://strongcourage.github.io/posts/offsec-pg-writeups/helpdesk/) | Easy | Done | Windows | 25 Oct 2020 |
| 17 | [Fail](https://strongcourage.github.io/posts/offsec-pg-writeups/fail/) |  | Done | Linux | 31 Jan 2021 |
| 18 | [Roquefort](https://strongcourage.github.io/posts/offsec-pg-writeups/roquefort/) | Intermediate | Done | Linux | 7 Nov 2020 |
| 19 | [Nickel](https://strongcourage.github.io/posts/offsec-pg-writeups/nickel/) | Intermediate | Done | Windows | 31 Oct 2020 |
| 20 | [Wombo](https://strongcourage.github.io/posts/offsec-pg-writeups/wombo/) | Easy | Done | Linux | 25 Oct 2020 |
| 21 | [ZenPhoto](https://strongcourage.github.io/posts/offsec-pg-writeups/zenphoto/) | Intermediate | Done | Linux | 24 Oct 2020 |
| 22 | [Reconstruction](https://strongcourage.github.io/posts/offsec-pg-writeups/reconstruction/) | Intermediate | Done | Linux | 17 Nov 2020 |
| 23 | [Snookums](https://strongcourage.github.io/posts/offsec-pg-writeups/snookums/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 24 | [Nibbles](https://strongcourage.github.io/posts/offsec-pg-writeups/nibbles/) | Intermediate | Done | Linux | 25 Oct 2020 |
| 25 | [Escape](https://strongcourage.github.io/posts/offsec-pg-writeups/escape/) | Hard | Done | Linux | 17 Nov 2020 |
| 26 | [Bratarina](https://strongcourage.github.io/posts/offsec-pg-writeups/bratarina/) | Easy | Done | Linux | 25 Oct 2020 |
| 27 | [WebCal](https://strongcourage.github.io/posts/offsec-pg-writeups/webcal/) | Intermediate | Done | Linux | 24 Oct 2020 |
| 28 | [Vector](https://strongcourage.github.io/posts/offsec-pg-writeups/vector/) | Hard | Done | Windows | 20 Jan 2021 |
| 29 | [Nappa](https://strongcourage.github.io/posts/offsec-pg-writeups/nappa/) | Intermediate | Done | Linux | 28 Nov 2020 |
| 30 | [Quackerjack](https://strongcourage.github.io/posts/offsec-pg-writeups/quackerjack/) | Intermediate | Done | Linux | 26 Oct 2020 |
| 31 | [Slort](https://strongcourage.github.io/posts/offsec-pg-writeups/slort/) | Intermediate | Done | Windows | 26 Oct 2020 |
| 32 | [Billyboss](https://strongcourage.github.io/posts/offsec-pg-writeups/billyboss/) | Intermediate | Done | Windows | 5 Jan 2021 |
| 33 | [Peppo](https://strongcourage.github.io/posts/offsec-pg-writeups/peppo/) | Hard | Done | Linux | 31 Oct 2020 |
| 34 | [UT99](https://strongcourage.github.io/posts/offsec-pg-writeups/ut99/) | Intermediate | Done | Windows | 1 Nov 2020 |
| 35 | [Dibble](https://strongcourage.github.io/posts/offsec-pg-writeups/dibble/) | Intermediate | Done | Linux | 13 Nov 2020 |
| 36 | [Sirol](https://strongcourage.github.io/posts/offsec-pg-writeups/sirol/) | Hard | Done | Linux | 28 Oct 2020 |
| 37 | [Banzai](https://strongcourage.github.io/posts/offsec-pg-writeups/banzai/) | Intermediate | Done | Linux | 6 Nov 2020 |
| 38 | [Megavolt](https://strongcourage.github.io/posts/offsec-pg-writeups/megavolt/) | Hard | Done | Linux | 3 Dec 2020 |
| 39 | [Metallus](https://strongcourage.github.io/posts/offsec-pg-writeups/metallus/) | Easy | Done | Windows | 26 Nov 2020 |
| 40 | [Pelican](https://strongcourage.github.io/posts/offsec-pg-writeups/pelican/) | Intermediate | Done | Linux | 27 Oct 2020 |
| 41 | [Shifty](https://strongcourage.github.io/posts/offsec-pg-writeups/shifty/) | Hard | Done | Linux | 6 Nov 2020 |
| 42 | [Clyde](https://strongcourage.github.io/posts/offsec-pg-writeups/clyde/) | Hard | Done | Linux | 26 Oct 2020 |
| 43 | [CookieCutter](https://strongcourage.github.io/posts/offsec-pg-writeups/cookiecutter/) | Hard | Done | Linux | 3 Nov 2020 |
| 44 | [AuthBy](https://strongcourage.github.io/posts/offsec-pg-writeups/authby/) | Intermediate | Done | Windows | 27 Oct 2020 |
| 45 | [Kevin](https://strongcourage.github.io/posts/offsec-pg-writeups/kevin/) | Easy | Done | Windows | 25 Oct 2020 |
| 46 | [Meathead](https://strongcourage.github.io/posts/offsec-pg-writeups/meathead/) | Hard | Done | Windows | 28 Oct 2020 |
| 47 | [Pebbles](https://strongcourage.github.io/posts/offsec-pg-writeups/pebbles/) | Easy | Done | Linux | 5 Nov 2020 |
| 48 | [UC404](https://strongcourage.github.io/posts/offsec-pg-writeups/uc404/) | Intermediate | Done | Linux | 22 Oct 2020 |
| 49 | [Twiggy](https://strongcourage.github.io/posts/offsec-pg-writeups/twiggy/) | Easy | Done | Linux | 4 Nov 2020 |
| 50 | [Algernon](https://strongcourage.github.io/posts/offsec-pg-writeups/algernon/) | Intermediate | Done | Windows | 28 Oct 2020 |