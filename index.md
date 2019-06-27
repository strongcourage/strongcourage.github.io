---
# You don't need to edit this file, it's empty on purpose.
# Edit theme's home layout instead if you wanna make some changes
# See: https://jekyllrb.com/docs/themes/#overriding-theme-defaults
layout: home
---

Bonjour! I am a PhD student at the Université Grenoble Alpes, advised by Dr. Richard Bonichon (CEA LIST) and Prof. Roland Groz. I am currently a member of [BINSEC](https://binsec.github.io/) at CEA LIST. Previously, I was involved in [TSUNAMi](https://www.comp.nus.edu.sg/~tsunami/) under the supervision of Prof. Abhik Roychoudhury at National University of Singapore. My research interests lie in automatic bug finding and software repair, binary program analysis and machine learning in cybersecurity. [[My CV]]({{ site.url }}/pubs/resume.pdf)

### __Education__
<span style="color:blue">Nov, 2017 - now.</span>
PhD., Computer Science \\
<span style="color:grey">Université Grenoble Alpes, France \\
Laboratory for Integration of Systems and Technology (CEA LIST)</span>

<span style="color:blue">Sep, 2012 - Sep, 2013.</span>
MSc., Networking and Telecommunications \\
<span style="color:grey">Université Paris Sud, France \\
Diploma jointly accredited by École normale supérieure Cachan</span>

<span style="color:blue">Sep, 2007 - Jul, 2012.</span>
BS., Information Systems and Communication ([PFIEV](http://www.grenoble-inp.fr/reseaux-et-partenariats/le-programme-de-formation-d-ingenieurs-d-excellence-au-vietnam-pfiev--763587.kjsp)) \\
<span style="color:grey">Hanoi University of Science and Technology, Vietnam \\
Addendum to the diploma engineering from Université Grenoble Alpes</span>

### __News__
<span style="color:blue">Jun 20, 2018</span>. I start writing [technical blogs](http://strongcourage.github.io/blog/)\\
<span style="color:blue">Sep 05 - 07, 2018</span>. I serve as student volunteer at [ASE'18](http://ase2018.com/)\\
<span style="color:blue">Aug 27 - 31, 2018</span>. I got a travel grant to participate in [CISPA Summer School'18](https://cispa.saarland/summer-school/)\\
<span style="color:blue">Jul 09 - 13, 2018</span>. I got a travel grant to attend [ISSISP'18](https://cs.anu.edu.au/cybersec/issisp2018/)\\
<span style="color:blue">Dec 14, 2017</span>. Our paper on program repair using a reference implementation has been accepted to [ICSE'18](https://www.icse2018.org/)\\
<span style="color:blue">Aug 03, 2017</span>. Our paper on directed greybox fuzzing has been accepted to [CCS'17](https://ccs2017.sigsac.org/)\\
<span style="color:blue">Feb 19 - 20, 2017</span>. I participate in the workshop [Fuzz Testing for Finding Vulnerabilities](http://www.comp.nus.edu.sg/~tsunami/sg-crc17/program-camp-fuzzing.html) by [SG-CRC'17](http://www.comp.nus.edu.sg/~tsunami/sg-crc17/)

### __Publications__ [[Google Scholar]](https://scholar.google.fr/citations?user=PwFTpwMAAAAJ&hl=en&oi=ao)
Semantic Program Repair Using a Reference Implementation [[paper]]({{site.url}}/pubs/icse18-semgraft.pdf) [[slides]]({{site.url}}/slides/icse18-semgraft.pdf)\\
<span style="color:grey">Sergey Mechtaev\*, **Manh-Dung Nguyen\***, Yannic Noller, Lars Grunske and Abhik Roychoudhury \\
ICSE 2018 (\*joint first authors)</span>

Directed Greybox Fuzzing [[paper]]({{site.url}}/pubs/ccs17-dgf.pdf) [[artifact]](https://github.com/aflgo/aflgo) [[talk]](https://www.youtube.com/watch?v=jiECNix0HuQ) [[my post]](http://strongcourage.github.io/2019/06/20/aflgo.html) \\
<span style="color:grey">Marcel Böhme, Van-Thuan Pham, **Manh-Dung Nguyen** and Abhik Roychoudhury \\
CCS 2017</span>

Formal Security Analysis of Unmanned Aircraft Systems [[report]]({{site.url}}/pubs/secuav.pdf) \\
<span style="color:grey">**Manh-Dung Nguyen**, Naipeng Dong and Abhik Roychoudhury \\
Technical Report (in collaboration with Airbus)</span>

### __Bugs__

I found and reported the following bugs, some of them have been fixed. See more details in [my PoCs](https://github.com/strongcourage/PoCs).

1. [gif2png](https://gitlab.com/esr/gif2png): [#5](https://gitlab.com/esr/gif2png/issues/5), [#6](https://gitlab.com/esr/gif2png/issues/6) -- [awesome fix](https://gitlab.com/esr/gif2png/commit/a8a761561b2a071e7452a00868efd5bdf795c443) (see more [my post](http://strongcourage.github.io/2019/06/22/story.html))
2. [GIFLIB](https://sourceforge.net/projects/giflib/): [#135](https://sourceforge.net/p/giflib/bugs/135/) -- [fix](https://sourceforge.net/p/giflib/code/ci/46dc70610c99fa67889e57ab371babb021060cf7/tree/gifcolor.c?diff=acb416b93e5f5e9e9bac135a0b91f3155b6d6d77), [#136](https://sourceforge.net/p/giflib/bugs/136/) -- [fix](https://sourceforge.net/p/giflib/code/ci/edfa899492fd4edf5cda4949bb1daf453f609f7d/tree/gifbuild.c?diff=d5cd5d0d7db9fa1b138eb01c959c86cd83adbeb8)
3. [PHP](https://php.net/): [#78182](https://bugs.php.net/bug.php?id=78182) -- [fix](http://git.php.net/?p=php-src.git;a=commit;h=268b5fec8e42e82dce398b86a4970ad8875978d3)
4. [cmft](https://github.com/dariomanesku/cmft): [#{46 -- 54}](https://github.com/dariomanesku/cmft/issues/created_by/strongcourage) -- who cares ;)
5. [pdf2json](https://github.com/flexpaper/pdf2json): [#{24 -- 39}](https://github.com/flexpaper/pdf2json/issues/created_by/strongcourage) -- who cares ;)
6. [astc-encoder](https://github.com/ARM-software/astc-encoder): [#{35 -- 38}](https://github.com/ARM-software/astc-encoder/issues/created_by/strongcourage) -- who cares ;)

### __Experience__
<span style="color:blue">Aug, 2015 - Oct, 2017.</span>
Research Assistant \\
<span style="color:grey">TSUNAMi Research Lab, advised by Prof. Abhik Roychoudhury, National University of Singapore</span>

<span style="color:blue">Mar, 2015 - Jul, 2015.</span>
Research Intern \\
<span style="color:grey">TSUNAMi Research Lab, advised by Prof. Abhik Roychoudhury, National University of Singapore</span>

<span style="color:blue">Oct, 2014 - Feb, 2015.</span>
Research Intern \\
<span style="color:grey">PL & SE Research Lab, advised by Prof. Joxan Jaffar, National University of Singapore</span>

<span style="color:blue">Oct, 2013 - Sep, 2014.</span>
Software Engineer \\
<span style="color:grey">Toshiba Software Development, Vietnam</span>

<span style="color:blue">Apr, 2013 - Sep, 2013.</span>
Graduate Research Intern \\
<span style="color:grey">Orange Labs Product & Services, advised by Dr. Saïd Gharout and Dr. Jacques Traoré, France</span>

### __Teaching__
<span style="color:blue">Jan, 2017 - May, 2017.</span>
[CS1010E] Programming Methodology\\
<span style="color:grey">TD, 20h, National University of Singapore</span>\\
<span style="color:blue">Sep, 2019 - Jan, 2020.</span>
[M3101] Principes des systèmes d'exploitation\\
<span style="color:grey">TD & TP, 32h, IUT d'Orsay</span>\\
<span style="color:blue">Feb, 2020 - Jun, 2020.</span>
[M2103] Bases de la programmation orientée objets\\
<span style="color:grey">TP, 21h, IUT d'Orsay</span>
