---
title: "How to fuzz with AFLGo"
slug: aflgo
canonical_url: https://strongcourage.github.io/posts/aflgo/
collection: Posts
published_at: 2019-06-20T00:00:00.000Z
updated_at: 2019-06-20T00:00:00.000Z
tags: []
excerpt: "A step-by-step guide to building AFLGo, the directed greybox fuzzer, and using it to fuzz real programs."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/aflgo/
- You are here: Home > Posts > Posts > How to fuzz with AFLGo

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

**Update (Jun 27, 2019)**: Add more fuzzing scripts.

**Update (Aug 08, 2019)**: My changes have been merged into the main repo [AFLGo](https://github.com/aflgo/aflgo) where I am a maintainer.

**TODO**: App 3 about Static analysis (Clang Static Analyzer) report verification.

Bonjour! There were quite [a lot of questions](https://github.com/aflgo/aflgo/issues) on how to build AFLGo -- the state-of-the-art directed greybox fuzzing (DGF) and how to fuzz different programs using this tool. Therefore, I decide to write this blog to address these issues. Shoutout to my friends **Marcel**, **Thuan** and **Toan**.

You could use the original AFLGo [v2.49b](https://github.com/aflgo/aflgo) or checkout [my forked project](https://github.com/strongcourage/aflgo) (at your own risk) where I've made some tiny update: (1) [upgrade to v2.52b](https://github.com/strongcourage/aflgo/commit/173f86e90de69e0fdc920e0756dcffb544b8b782) (no technical improvements though); (2) get [the time](https://github.com/strongcourage/aflgo/commit/d73133e900f47542e9a725617d3df8edd6418476) when an input is generated and (3) add some [scripts](https://github.com/strongcourage/aflgo/tree/master/scripts) that you could be interested in.

Please use the [build script](https://github.com/strongcourage/aflgo/blob/master/scripts/build/aflgo-build.sh) to install clang v4.0.0, LLVM, the plugin LLVMgold and AFLGo. Note that I use Ubuntu 16.04 (64-bit) and gcc v4.9.4. Make sure that you install everything correctly as follows:

```
$ clang --version
clang version 4.0.0 (tags/RELEASE_400/final)
Target: x86_64-unknown-linux-gnu
Thread model: posix
InstalledDir: /usr/local/bin

$ ls /usr/lib/bfd-plugins
libLTO.so  LLVMgold.so
```

var e=\[\];function t(t){if(t.dataset.htmlFrameAuto===\`done\`)return;t.dataset.htmlFrameAuto=\`done\`;let n=t.getAttribute(\`style\`)||\`\`;if(t.classList.contains(\`code-rendered-aspect\`)||n.includes(\`--html-frame-height\`)||n.includes(\`--html-frame-aspect-ratio\`))return;let r=t.querySelector(\`iframe.code-iframe\`);if(!r)return;let i=()=>{try{let e=r.contentDocument;if(!e||!e.body)return;let n=Math.max(e.body.scrollHeight,e.body.offsetHeight);if(!n)return;let i=Math.round(window.innerHeight\*.95),a=Math.min(Math.max(n+12,96),i);t.style.setProperty(\`--html-frame-height\`,\`${a}px\`)}catch{}};e.push(i);let a=()=>{i();try{let e=r.contentDocument;e&&e.body&&\`ResizeObserver\`in window&&new ResizeObserver(()=>i()).observe(e.body)}catch{}};r.contentDocument&&r.contentDocument.readyState===\`complete\`?a():r.addEventListener(\`load\`,a)}function n(){let e=document.querySelectorAll(\`\[data-html-frame\]\`);if(!e.length)return;if(!(\`IntersectionObserver\`in window)){e.forEach(t);return}let n=new IntersectionObserver((e,n)=>{for(let r of e)r.isIntersecting&&(n.unobserve(r.target),t(r.target))},{rootMargin:\`250px 0px\`});e.forEach(e=>n.observe(e))}var r=()=>\`requestIdleCallback\`in window?window.requestIdleCallback(n,{timeout:2e3}):setTimeout(n,200);document.readyState===\`complete\`?r():window.addEventListener(\`load\`,r,{once:!0});var i=0;window.addEventListener(\`resize\`,()=>{i&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>e.forEach(e=>e()))});

#### App 1: Reproduce known bugs

In this case, targets could be extracted from the bug report. For example, you can use AFLGo to fuzz the [lrzip](https://github.com/ckolivas/lrzip) to reproduce CVE-2018-11496 as follows using this [script](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/lrzip-CVE-2018-11496.sh). Please modify _your own AFLGO_. I use the default fuzzing configuration: empty seed, exponential power schedule and 45 mins of exploration.

```
# prepare dirs
git clone https://github.com/ckolivas/lrzip.git lrzip-CVE-2018-11496
cd lrzip-CVE-2018-11496/; git checkout ed51e14
mkdir obj-aflgo; mkdir obj-aflgo/temp
# some env variables
export AFLGO=/home/dungnguyen/aflgo
export SUBJECT=$PWD; export TMP_DIR=$PWD/obj-aflgo/temp
export CC=$AFLGO/afl-clang-fast; export CXX=$AFLGO/afl-clang-fast++
export LDFLAGS=-lpthread
export ADDITIONAL="-targets=$TMP_DIR/BBtargets.txt -outdir=$TMP_DIR -flto -fuse-ld=gold -Wl,-plugin-opt=save-temps"
# identify BB targets from backtrace
echo $'stream.c:1756' > $TMP_DIR/BBtargets.txt
# first build
./autogen.sh; make distclean
cd obj-aflgo; CFLAGS="$ADDITIONAL" CXXFLAGS="$ADDITIONAL" ../configure --prefix=`pwd`
make clean; make -j4
# clean up
cat $TMP_DIR/BBnames.txt | rev | cut -d: -f2- | rev | sort | uniq > $TMP_DIR/BBnames2.txt && mv $TMP_DIR/BBnames2.txt $TMP_DIR/BBnames.txt
cat $TMP_DIR/BBcalls.txt | sort | uniq > $TMP_DIR/BBcalls2.txt && mv $TMP_DIR/BBcalls2.txt $TMP_DIR/BBcalls.txt
# gen distances
$AFLGO/scripts/genDistance.sh $SUBJECT $TMP_DIR lrzip
# second build
CFLAGS="-distance=$TMP_DIR/distance.cfg.txt" CXXFLAGS="-distance=$TMP_DIR/distance.cfg.txt" ../configure --prefix=`pwd`
make clean; make -j4
# create empty seed
mkdir in; echo "" > in/in
# fuzz
$AFLGO/afl-fuzz -m none -z exp -c 45m -i in -o out ./lrzip -t @@
```

#### App 2: Patch testing

DGF could be used to stress testing on developer's patch, thus we extract targets from the patch. You can run [this script](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/libxml2-ef709ce2.sh) to fuzz the libxml2 as discussed in README. The main difference between two applications comes from the target identification step as the following.

```
# identify BB targets from patch
git diff -U0 HEAD^ HEAD > $TMP_DIR/commit.diff
wget https://raw.githubusercontent.com/jay/showlinenum/develop/showlinenum.awk
chmod +x showlinenum.awk
mv showlinenum.awk $TMP_DIR
cat $TMP_DIR/commit.diff |  $TMP_DIR/showlinenum.awk show_header=0 path=1 | grep -e "\.[ch]:[0-9]*:+" -e "\.cpp:[0-9]*:+" -e "\.cc:[0-9]*:+" | cut -d+ -f1 | rev | cut -c2- | rev > $TMP_DIR/BBtargets.txt
```

To sum up, you have a good template to write your own script to fuzz other programs (by modifying predefined targets, adding specific values to CFLAGS ...) using AFLGo. Checkout more fuzzing scripts (stay tuned I will add more):

1.  jasper: [CVE-2015-5221](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/jasper-CVE-2015-5221.sh)
2.  mjs (used in another DGF [Hawkeye](https://sites.google.com/view/ccs2018-fuzz/home?authuser=0)): [issues-57](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/mjs-issues-57.sh), [issues-78](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/mjs-issues-78.sh)
3.  GIFLIB: [bugs-74](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/giflib-bugs-74.sh)
4.  libming: [CVE-2018-8962](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/libming-CVE-2018-8962.sh), [CVE-2018-8807](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/libming-CVE-2018-8807.sh)
5.  binutils: [CVE-2016-{4487,4488}](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/cxxfilt-CVE-2016-4487.sh)
6.  DARPA CGC: [Palindrome](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/Palindrome.sh), [KTY\_Pretty\_Printer](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/KTY_Pretty_Printer.sh), [LMS](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/LMS.sh)
7.  libxml2: [ef709ce2](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/libxml2-ef709ce2.sh)
8.  lrzip: [CVE-2017-8846](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/lrzip-CVE-2017-8846.sh), [CVE-2018-11496](https://github.com/strongcourage/aflgo/blob/master/scripts/fuzz/lrzip-CVE-2018-11496.sh)

Happy fuzzing :-P