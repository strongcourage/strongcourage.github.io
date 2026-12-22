---
title: "Is fuzzing useless?"
slug: story
canonical_url: https://strongcourage.github.io/posts/story/
collection: Posts
published_at: 2019-06-22T00:00:00.000Z
updated_at: 2019-06-22T00:00:00.000Z
tags: []
excerpt: "Bugs I found and reported in gif2png and giflib, and why fuzzing still matters when developers are slow to fix them."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/story/
- You are here: Home > Posts > Posts > Is fuzzing useless?

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

Bonjour! I did and am currently doing some researches on fuzzing. By just skimming the abstract of several recent fuzzing papers, you may notice the following pattern: _"The experimental results showed that our tool ABC outperforms existing fuzzers XYZ and could find @#$ previously unknown crashes in several security-critical projects"_. Basically, there are two parts in the evaluation (1) compare with state-of-the-art fuzzers like AFL and (2) fuzz some [projects](https://github.com/AngoraFuzzer/FuzzingRealProgramBenchStatistics) to get CVEs. OK, I follow exactly this method, meaning try to fuzz these projects using my fuzzer that is built on top of BINSEC and AFL. I found and reported two bugs ([#5](https://gitlab.com/esr/gif2png/issues/5) and [#6](https://gitlab.com/esr/gif2png/issues/6)) of [gif2png](https://gitlab.com/esr/gif2png) that converts files from GIF to PNG. This program was [used](https://gitlab.com/esr/gif2png/issues/1) in the evaluation of [VUzzer](https://www.cs.vu.nl/~giuffrida/papers/vuzzer-ndss-2017.pdf) \[NDSS'17\]. The author Eric S.Raymond has recently fixed these bugs. Right after that, Matthew Garrett -- a security @Google [twitted](https://twitter.com/mjg59/status/1141786872387010561) and [mentioned](https://twitter.com/mjg59/status/1141788349214208001) about the bug #5:

[![External image](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_074.png)](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_074.png)

I am not sure why this status has become a bit hot on Twitter maybe because (1) both [Matthew](https://en.wikipedia.org/wiki/Matthew_Garrett) and [Eric](https://en.wikipedia.org/wiki/Eric_S._Raymond) are famous developers and (2) the funny way Eric ["fixed"](https://gitlab.com/esr/gif2png/commit/a8a761561b2a071e7452a00868efd5bdf795c443) this bug. Is fuzzing really useless since developers seem to be too busy and reluctant to fix bugs due to malformed inputs or just simply ignore them? I think **NO**. [Rohan](https://twitter.com/moarbugs) also shared his thought: _"I've found library developers to be more likely to address corner-case inputs than developers of end-user applications"_, thanks, Rohan! This guy actually gave me some motivational words, thanks, Neil!

[![External image](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_075.png)](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_075.png)

I recently found (by fuzzing of course) and reported two bugs ([#135](https://sourceforge.net/p/giflib/bugs/135/) and [#136](https://sourceforge.net/p/giflib/bugs/136/)) of the open-source project [GIFLIB](https://sourceforge.net/projects/giflib/) (commit `866ea06` - v5.1.9) -- a library for reading and writing gif images on SourceForge. Interestingly, this project is also maintained by Eric :). Take a look at [#136](https://sourceforge.net/p/giflib/bugs/136/) which is a stack buffer overflow in the utility `gifcolor`. You can easily pinpoint the root cause and generate a PoC (e.g., `python -c "print ' 0 255 255 255\n'*1000" | ./gifcolor`) by looking at the source code of the main function in `gifcolor.c`. In line 47, the array ScratchMap is initialized with length 256. However, there is no sanity check of `ColorMapSize` when program reads a color map file as input line by line with the dangerous function `fscanf()` inside the loop (lines 81 - 88). I am not sure why the maximum number of lines of a color map is set to 256 by developers. However, in any case, a check should be added to make the program more robust.

[![External image](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_076.png)](https://raw.githubusercontent.com/strongcourage/strongcourage.github.io/511b847/images/Selection_076.png)

It is obvious that maintainers could easily fix these two bugs. However, I just imagine other two possible cases: (1) Eric will import the SIGSEGV handler he implemented in gif2png into GIFLIB to bail out meaningless fuzzing inputs (2) Eric will simply ignore them. Stay tuned :).

**Update (Jun 23, 2019)**: I don't know whether Eric read my blog or not, but, he recently confirmed and [fixed](https://sourceforge.net/p/giflib/code/ci/46dc70610c99fa67889e57ab371babb021060cf7/tree/gifcolor.c?diff=acb416b93e5f5e9e9bac135a0b91f3155b6d6d77) the bug [#136](https://sourceforge.net/p/giflib/bugs/136/) in a _normal_ way. In addition, more discussion is needed for the bug [#135](https://sourceforge.net/p/giflib/bugs/135/).

**Update (Jun 24, 2019)**: I can reproduce the null pointer dereference bug #135 in the version 5.2.0 (commit `d5cd5d0`) while Eric can't reproduce the crash on his side. More specifically, the pointer [`SColorMap`](https://sourceforge.net/p/giflib/code/ci/master/tree/gifbuild.c#l879) [is NULL](https://sourceforge.net/p/giflib/code/ci/master/tree/gifbuild.c#l879) in sanity checks that have been added to fix the bug [#87](https://sourceforge.net/p/giflib/bugs/87/) as mentioned in the comment. Therefore, it could be considered as regression bug (a.k.a, incomplete patch). Finally, Eric accepted [my proposed patch](https://sourceforge.net/p/giflib/code/ci/edfa899492fd4edf5cda4949bb1daf453f609f7d/tree/gifbuild.c?diff=d5cd5d0d7db9fa1b138eb01c959c86cd83adbeb8) to fix this problem and release the version 5.2.1. Thanks, Eric!

**Update (Jun 28, 2019)**: Eric released the [version 3.0.0](https://gitlab.com/esr/gif2png/commit/1cd10dc62584c43e80de3853751204d43b3e1069) of gif2png a few days ago by porting codes to Golang.

**TODO**: Anyone wants to use [gofuzz](https://github.com/google/gofuzz) to fuzz his code?

Happy fuzzing :-P