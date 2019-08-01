---
layout: pagenotitle
title: Bugs
permalink: /bugs/
---

"*Program testing can be a very effective way to show the presence of bugs, but is hopelessly inadequate for showing their absence.*" -- **Edsger Dijkstra**

"*3 Biggest Software Lies: (1) The program’s fully tested and bug-free. (2) We’re working on the documentation. (3) Of course we can modify it.*" -- Anonymous

## **Repos** ([pwnfuzzsec](https://github.com/pwnfuzzsec))
1. [AFLGo](https://github.com/strongcourage/aflgo): A forked project of the state-of-the-art directed fuzzer [AFLGo](https://github.com/aflgo/aflgo) that provides building script and fuzzing scripts of various real-world programs. See more [my post](http://strongcourage.github.io/2019/06/20/aflgo.html).
2. [Fuzzing corpus](https://github.com/strongcourage/fuzzing-corpus): A corpus, including various file formats for fuzzing multiple targets in the fuzzing literature. It 
is added to the most starred project [Awesome-Fuzzing](https://github.com/secfigo/Awesome-Fuzzing).
3. [Fuzzing targets](https://github.com/strongcourage/fuzzing-targets): A collection of widely-fuzzed targets in the fuzzing literature. 
4. [My PoCs](https://github.com/strongcourage/PoCs): The bug-o-rama trophy case.
5. [ML&Sec](https://github.com/strongcourage/mlsec): Research papers on machine learning based techniques for security (e.g., binary analysis, software testing, fuzzing).


## **Bugs**
I found and reported the following bugs. Shoutout to developers who confirmed and fixed bugs. I am very happy to contribute my effort to make open-source projects more robust. See more details in [my PoCs](https://github.com/strongcourage/PoCs).

0. [<span style="color:red">**GNU Binutils**</span>](https://www.gnu.org/software/binutils/): CVE--2017--{[8392](https://sourceware.org/bugzilla/show_bug.cgi?id=21409),[8393](https://sourceware.org/bugzilla/show_bug.cgi?id=21412),[8394](https://sourceware.org/bugzilla/show_bug.cgi?id=21414),[8395](https://sourceware.org/bugzilla/show_bug.cgi?id=21431),[8396](https://sourceware.org/bugzilla/show_bug.cgi?id=21432),[8397](https://sourceware.org/bugzilla/show_bug.cgi?id=21434),[8398](https://sourceware.org/bugzilla/show_bug.cgi?id=21438)} (all bugs were fixed, thanks to [AFLGo](https://github.com/strongcourage/aflgo))
1. [gif2png](https://gitlab.com/esr/gif2png): [#5](https://gitlab.com/esr/gif2png/issues/5), [#6](https://gitlab.com/esr/gif2png/issues/6) -- [[awesome patch by awesome dev](https://gitlab.com/esr/gif2png/commit/a8a761561b2a071e7452a00868efd5bdf795c443), [my post](http://strongcourage.github.io/2019/06/22/story.html)]
2. [GIFLIB](https://sourceforge.net/projects/giflib/): [#135](https://sourceforge.net/p/giflib/bugs/135/) -- [[patch]](https://sourceforge.net/p/giflib/code/ci/46dc70610c99fa67889e57ab371babb021060cf7/tree/gifcolor.c?diff=acb416b93e5f5e9e9bac135a0b91f3155b6d6d77); [#136](https://sourceforge.net/p/giflib/bugs/136/) -- [[patch]](https://sourceforge.net/p/giflib/code/ci/edfa899492fd4edf5cda4949bb1daf453f609f7d/tree/gifbuild.c?diff=d5cd5d0d7db9fa1b138eb01c959c86cd83adbeb8)
3. [<span style="color:red">**PHP**</span>](https://php.net/): [#78182](https://bugs.php.net/bug.php?id=78182) -- [[patch]](http://git.php.net/?p=php-src.git;a=commit;h=268b5fec8e42e82dce398b86a4970ad8875978d3)
4. [cmft](https://github.com/dariomanesku/cmft): [#{46 -- 54} (9 bugs)](https://github.com/dariomanesku/cmft/issues/created_by/strongcourage)
5. [pdf2json](https://github.com/flexpaper/pdf2json): [#{24 -- 39} (16 bugs)](https://github.com/flexpaper/pdf2json/issues/created_by/strongcourage)
6. [astc-encoder](https://github.com/ARM-software/astc-encoder): [#35](https://github.com/ARM-software/astc-encoder/issues/35), [#36](https://github.com/ARM-software/astc-encoder/issues/36), [#37](https://github.com/ARM-software/astc-encoder/issues/37), [#38](https://github.com/ARM-software/astc-encoder/issues/38) -- [[long patch for all bugs]](https://github.com/ARM-software/astc-encoder/pull/48/commits/5a9c9520e4e370cf3ad17ca6c01b492d91876fd6); [#65](https://github.com/ARM-software/astc-encoder/issues/65)
7. [PoDoFo](https://sourceforge.net/projects/podofo/): [#56](https://sourceforge.net/p/podofo/tickets/56/) -- [[patch]](https://sourceforge.net/p/podofo/code/1995/); [#57](https://sourceforge.net/p/podofo/tickets/57/) -- [[patch]](https://sourceforge.net/p/podofo/code/1996/); [#58](https://sourceforge.net/p/podofo/tickets/58/); [#59](https://sourceforge.net/p/podofo/tickets/59/) -- [[patch]](https://sourceforge.net/p/podofo/code/1997/); [#61](https://sourceforge.net/p/podofo/tickets/61/); [#62](https://sourceforge.net/p/podofo/tickets/62/)
8. [gpac](https://github.com/gpac/gpac): [#1263](https://github.com/gpac/gpac/issues/1263) -- [[patch]](https://github.com/gpac/gpac/commit/6170024568f4dda310e98ef7508477b425c58d09); [#1264](https://github.com/gpac/gpac/issues/1264), [#1265](https://github.com/gpac/gpac/issues/1265) -- [[patch]](https://github.com/gpac/gpac/commit/2320eb73afba753b39b7147be91f7be7afc0eeb7); [#1266](https://github.com/gpac/gpac/issues/1266), [#1267](https://github.com/gpac/gpac/issues/1267) -- [[patch]](https://github.com/gpac/gpac/commit/f0af02425883b2e1c651c6d0c602e1259b67a6b6); [#1268](https://github.com/gpac/gpac/issues/1268), [#1269](https://github.com/gpac/gpac/issues/1269), [#1270](https://github.com/gpac/gpac/issues/1270), [#1271](https://github.com/gpac/gpac/issues/1271) -- [[patch]](https://github.com/gpac/gpac/commit/1ab4860609f2e7a35634930571e7d0531297e090)
9. [tinyexr](https://github.com/syoyo/tinyexr): [#124](https://github.com/syoyo/tinyexr/issues/124) -- [[patch]](https://github.com/syoyo/tinyexr/commit/a685e3332f61cd4e59324bf3f669d36973d64270)
10. [ngiflib](https://github.com/miniupnp/ngiflib): [#13](https://github.com/miniupnp/ngiflib/issues/13); [#14](https://github.com/miniupnp/ngiflib/issues/14)
11. [sam2p](https://github.com/pts/sam2p): [#66](https://github.com/pts/sam2p/issues/66) -- [[patch]](https://github.com/pts/sam2p/commit/b953f63307c4a83fa4615a4863e3fb250205cd98); [#67](https://github.com/pts/sam2p/issues/67) -- [[patch]](https://github.com/pts/sam2p/commit/1d62cf8964bfcafa6561c4c3bb66d4aa4c529a73)
12. [openexr](https://github.com/openexr/openexr): [#491](https://github.com/openexr/openexr/issues/491) -- [[patch]](https://github.com/openexr/openexr/commit/8b5370c688a7362673c3a5256d93695617a4cd9a); [#493](https://github.com/openexr/openexr/issues/493) -- [[patch]](https://github.com/openexr/openexr/commit/74504503cff86e986bac441213c403b0ba28d58f); [#494](https://github.com/openexr/openexr/issues/494) -- [[patch]](https://github.com/openexr/openexr/commit/6bb36714528a9563dd3b92720c5063a1284b86f8)
13. [libsixel](https://github.com/saitoha/libsixel): [#97](https://github.com/saitoha/libsixel/issues/97)
14. [libofx](https://github.com/libofx/libofx): [#24](https://github.com/libofx/libofx/issues/24) -- [[patch]](https://github.com/libofx/libofx/commit/6ff3282d001436b606510894bf8c2c05776bd7f8)
15. [pdfalto](https://github.com/kermitt2/pdfalto): [#63](https://github.com/kermitt2/pdfalto/issues/63); [#64](https://github.com/kermitt2/pdfalto/issues/64); [#65](https://github.com/kermitt2/pdfalto/issues/65); [#66](https://github.com/kermitt2/pdfalto/issues/66)
16. [matio](https://github.com/tbeu/matio): [#121](https://github.com/tbeu/matio/issues/121) -- [[patch]](https://github.com/tbeu/matio/commit/5fa49ef9fc4368fe3d19b5fdaa36d8fa5e7f4606)
17. [vcftools](https://github.com/vcftools/vcftools): [#140](https://github.com/vcftools/vcftools/issues/140) -- [[patch]](https://github.com/vcftools/vcftools/commit/954e607474d11c7b09bc330454c4cac2c18b8ac4)
18. [<span style="color:red">**GNU patch**</span>](http://git.savannah.gnu.org/cgit/patch.git): [#56681](https://savannah.gnu.org/bugs/index.php?56681); [#56683](https://savannah.gnu.org/bugs/index.php?56683); [#56684](https://savannah.gnu.org/bugs/index.php?56684)
19. [<span style="color:red">**GNU LibreDWG**</span>](https://github.com/LibreDWG/libredwg): [#126 (18 bugs)](https://github.com/LibreDWG/libredwg/issues/126) (all bugs will be fixed in the next release 0.9)
20. [libheif](https://github.com/strukturag/libheif): [#138](https://github.com/strukturag/libheif/issues/138); [#139](https://github.com/strukturag/libheif/issues/139)
21. [lepton](https://github.com/dropbox/lepton): [#101](https://github.com/dropbox/lepton/issues/101#issuecomment-510860651)
22. [<span style="color:red">**libsass**</span>](https://github.com/sass/libsass): [#2955](https://github.com/sass/libsass/issues/2955); [#2956](https://github.com/sass/libsass/issues/2956)
23. [<span style="color:red">**Perl**</span>](https://www.cpan.org/src/README.html): [#134322](https://rt.perl.org/Ticket/Display.html?id=134322); [#134324](https://rt.perl.org/Ticket/Display.html?id=134324); [#134325](https://rt.perl.org/Ticket/Display.html?id=134325); [#134326](https://rt.perl.org/Ticket/Display.html?id=134326)