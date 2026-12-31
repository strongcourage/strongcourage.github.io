---
title: "Fuzzing 5G Cores and DICOM Servers with NetworkFuzzer"
slug: networkfuzzer-5g-dicom
canonical_url: https://strongcourage.github.io/posts/networkfuzzer-5g-dicom/
collection: Posts
published_at: 2026-05-15T00:00:00.000Z
updated_at: 2026-05-15T00:00:00.000Z
tags: []
excerpt: "Hands-on NetworkFuzzer: reproducing a known Open5GS crash, fuzzing a DICOM server with RL-guided modes and detecting attacks with MMT-Security, then RL-based SBI fuzzing that found 2 unique crashes in Open5GS v2.7.7."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/networkfuzzer-5g-dicom/
- You are here: Home > Posts > Posts > Fuzzing 5G Cores and DICOM Servers with NetworkFuzzer

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

[Local Installation (all on the same machine)](#local-installation-all-on-the-same-machine)[\[PUC1\] Fuzzing 5G - Reproducing a crash in open5GS previously found by 5Greplay](#puc1-fuzzing-5g---reproducing-a-crash-in-open5gs-previously-found-by-5greplay)[Install open5GS v2.3.2 (buggy version)](#install-open5gs-v2-3-2-buggy-version)[Replay 5G traffic using NetworkFuzzer](#replay-5g-traffic-using-networkfuzzer)[open5GS crash](#open5gs-crash)[\[PUC2\] Fuzzing DICOM](#puc2-fuzzing-dicom)[Install DICOM Orthanc server](#install-dicom-orthanc-server)[Replay DICOM traffic](#replay-dicom-traffic)[Detect anomalies by MMT-Security](#detect-anomalies-by-mmt-security)[Fuzzing DICOM using RL](#fuzzing-dicom-using-rl)[Adaptation for fuzzing 5G protocols](#adaptation-for-fuzzing-5g-protocols)[Current code](#current-code)[Setup open5GS (same for free5GC)](#setup-open5gs-same-for-free5gc)[Example of fuzzing SBI protocol](#example-of-fuzzing-sbi-protocol)[Confirm crashes](#confirm-crashes)

### Local Installation (all on the same machine)

-   MMT-DPI: [montimage/mmt-dpi](https://github.com/montimage/mmt-dpi)
-   MMT-Security: [Montimage/mmt-security](https://github.com/Montimage/mmt-security)
-   NetworkFuzzer: [Montimage/NetworkFuzzer](https://github.com/Montimage/NetworkFuzzer)
    -   5Greplay (optional): [Montimage/5greplay](https://github.com/Montimage/5greplay)
-   Tested on Ubuntu server 22.04.5

```
# Install MMT-DPI
$ sudo apt install build-essential git gcc g++ make libxml2-dev libpcap-dev libnghttp2-dev libconfuse-dev libsctp-dev
$ git clone https://github.com/Montimage/mmt-dpi.git
$ cd mmt-dpi/sdk && make -j$(nproc) && sudo make install && sudo ldconfig

# Build NetworkFuzzer
$ git clone https://github.com/Montimage/NetworkFuzzer.git
$ cd NetworkFuzzer
$ make -j$(nproc)
$ make sample-rules

# Install Python Dependencies
$ sudo apt install python3.10-venv
$ python3 -m venv venv
$ source venv/bin/activate
# PyTorch — CPU-only (avoids pulling ~2 GB of CUDA)                            
$ pip3 install torch --index-url https://download.pytorch.org/whl/cpu
$ pip3 install -r utils/requirements.txt

# Verify
$ ./networkfuzzer -h
networkfuzzer: NetworkFuzzer v0.0.8-2005a99 using DPI v1.7.10 (6b1c9f53) is running on pid 9749
Usage: ./networkfuzzer command [option]
 - command : is one of the following: compile, info, extract, replay, generate, fuzz
 - option  : run "./networkfuzzer command -h" to get option of each command

$ ls rules/*.so
rules/10.modify-ngap-procedure-code.so         rules/51.dicom_fuzz_abstract_syntax.so
rules/11.modify-sctp-params.so                 rules/52.dicom_fuzz_transfer_syntax.so
rules/13.flooding_post.so                      rules/53.dicom_fuzz_command_field_cancel.so
rules/14.forward-window-update.so              rules/54.dicom_fuzz_command_and_message_id.so
rules/15.fuzzing_payload.so                    rules/55.dicom_fuzz_both_syntaxes.so
rules/16.settings_attack.so                    rules/56.dicom_association_flood.so
rules/17.flooding_get.so                       rules/57.dicom_abort_during_transfer.so
...
```

var e=\[\];function t(t){if(t.dataset.htmlFrameAuto===\`done\`)return;t.dataset.htmlFrameAuto=\`done\`;let n=t.getAttribute(\`style\`)||\`\`;if(t.classList.contains(\`code-rendered-aspect\`)||n.includes(\`--html-frame-height\`)||n.includes(\`--html-frame-aspect-ratio\`))return;let r=t.querySelector(\`iframe.code-iframe\`);if(!r)return;let i=()=>{try{let e=r.contentDocument;if(!e||!e.body)return;let n=Math.max(e.body.scrollHeight,e.body.offsetHeight);if(!n)return;let i=Math.round(window.innerHeight\*.95),a=Math.min(Math.max(n+12,96),i);t.style.setProperty(\`--html-frame-height\`,\`${a}px\`)}catch{}};e.push(i);let a=()=>{i();try{let e=r.contentDocument;e&&e.body&&\`ResizeObserver\`in window&&new ResizeObserver(()=>i()).observe(e.body)}catch{}};r.contentDocument&&r.contentDocument.readyState===\`complete\`?a():r.addEventListener(\`load\`,a)}function n(){let e=document.querySelectorAll(\`\[data-html-frame\]\`);if(!e.length)return;if(!(\`IntersectionObserver\`in window)){e.forEach(t);return}let n=new IntersectionObserver((e,n)=>{for(let r of e)r.isIntersecting&&(n.unobserve(r.target),t(r.target))},{rootMargin:\`250px 0px\`});e.forEach(e=>n.observe(e))}var r=()=>\`requestIdleCallback\`in window?window.requestIdleCallback(n,{timeout:2e3}):setTimeout(n,200);document.readyState===\`complete\`?r():window.addEventListener(\`load\`,r,{once:!0});var i=0;window.addEventListener(\`resize\`,()=>{i&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>e.forEach(e=>e()))});

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.14.41.oBBxnUNL_Z20FFUB.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.14.41.oBBxnUNL_Z20FFUB.webp)

### \[PUC1\] Fuzzing 5G - Reproducing a crash in open5GS previously found by 5Greplay

-   [5Greplay Montimage EURL Replay 5G traffic against open5Gs](https://5greplay.org/docs/tutorial/replay-open5gs/)
-   [https://5greplay.org/docs/publications/ares2021-paper.pdf](https://5greplay.org/docs/publications/ares2021-paper.pdf) (Section 4.4)
-   [https://github.com/Montimage/5Greplay/issues/44#issuecomment-1859827177](https://github.com/Montimage/5Greplay/issues/44#issuecomment-1859827177)

#### Install open5GS v2.3.2 (buggy version)

```
$ sudo apt install python3-pip python3-setuptools python3-wheel ninja-build build-essential flex bison git cmake libsctp-dev libgnutls28-dev libgcrypt-dev libssl-dev libidn11-dev libmongoc-dev libbson-dev libyaml-dev libnghttp2-dev libmicrohttpd-dev libcurl4-gnutls-dev libnghttp2-dev libtins-dev libtalloc-dev meson
$ git clone https://github.com/open5gs/open5gs.git
$ cd open5gs
$ git checkout v2.3.2
$ meson build --prefix=`pwd`/install
$ ninja -C build
$ sudo ./build/tests/app/5gc
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.40.05.CikuQuZz_9cLc2.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.40.05.CikuQuZz_9cLc2.webp)

#### Replay 5G traffic using NetworkFuzzer

```
$ cd NetworkFuzzer
# Download pcap file
$ wget https://github.com/Montimage/5GReplay/raw/main/docs/docs/tutorial/replay-open5gs/5g-sa.pcap

$ sudo ./networkfuzzer replay -t 5g-sa.pcap -Xforward.nb-copies=2000 -Xforward.default=FORWARD -Xforward.target-protocols=SCTP -Xforward.target-hosts=127.0.0.5 -Xforward.target-ports=38412
networkfuzzer: NetworkFuzzer v0.0.8-2005a99 using DPI v1.7.10 (6b1c9f53) is running on pid 24643
networkfuzzer: Overridden value of configuration parameter 'forward.nb-copies' by '2000'
networkfuzzer: Overridden value of configuration parameter 'forward.default' by '0'
fuzz_dicom: loaded 19 entries from 'dictionaries/ae_titles.txt' for att_id 4
fuzz_dicom: loaded 12 entries from 'dictionaries/sop_class_uids.txt' for att_id 17
fuzz_dicom: loaded 37 entries from 'dictionaries/abstract_syntaxes.txt' for att_id 19
fuzz_dicom: loaded 37 entries from 'dictionaries/transfer_syntaxes.txt' for att_id 20
fuzz_dicom: loaded 37 entries from 'dictionaries/abstract_syntaxes.txt' for att_id 19
fuzz_dicom: loaded 37 entries from 'dictionaries/transfer_syntaxes.txt' for att_id 20
fuzz_dicom: loaded 10 entries from 'dictionaries/exploit_app_contexts.txt' for att_id 6
fuzz_dicom: loaded 10 entries from 'dictionaries/exploit_sop_uids.txt' for att_id 17
fuzz_dicom: loaded 6 entries from 'dictionaries/exploit_ae_titles.txt' for att_id 4
fuzz_dicom: loaded 42 entries from 'dictionaries/cfind_patient_wildcards.txt' for att_id 15
fuzz_dicom: loaded 8 entries from 'dictionaries/move_destinations.txt' for att_id 22
fuzz_dicom: loaded 11 entries from 'dictionaries/patient_ids.txt' for att_id 23
fuzz_dicom: loaded 8 entries from 'dictionaries/study_instance_uids.txt' for att_id 26
fuzz_dicom: loaded 11 entries from 'dictionaries/patient_ids.txt' for att_id 23
fuzz_dicom: loaded 8 entries from 'dictionaries/study_instance_uids.txt' for att_id 26
fuzz_dicom: loaded 13 entries from 'dictionaries/window_values.txt' for att_id 28
fuzz_dicom: loaded 13 entries from 'dictionaries/window_values.txt' for att_id 29
networkfuzzer: Binded successfully socket to 127.0.0.1:0 using SCTP.
networkfuzzer: NetworkFuzzer 0.0.8 (2005a99 - Apr 14 2026 08:26:48) is verifying 63 rules having 14 proto.atts using the main thread
networkfuzzer: Registered attribute to extract: 178.13
networkfuzzer: Registered attribute to extract: 304.2
networkfuzzer: Registered attribute to extract: 304.5
networkfuzzer: Registered attribute to extract: 376.2
networkfuzzer: Registered attribute to extract: 624.6
networkfuzzer: Registered attribute to extract: 700.2
networkfuzzer: Registered attribute to extract: 701.1
networkfuzzer: Registered attribute to extract: 701.12
networkfuzzer: Registered attribute to extract: 701.16
networkfuzzer: Registered attribute to extract: 903.1
networkfuzzer: Registered attribute to extract: 903.4
networkfuzzer: Registered attribute to extract: 903.4099
networkfuzzer: Registered attribute to extract: 904.2
networkfuzzer: Registered attribute to extract: 904.3
networkfuzzer: Analyzing pcap file 5g-sa.pcap
networkfuzzer: Failed to inject packet (proto_id = 0): Injection error
Failed to inject packet (proto_id = 0): Injection error
networkfuzzer: Statistics of forwarded packets 6000.00 pps (total: 6000 packets), 11072000.00 bps
networkfuzzer: Statistics of forwarded packets 6000.00 pps (total: 12000 packets), 5152000.00 bps
...
networkfuzzer: Statistics of forwarded packets 4000.00 pps (total: 312000 packets), 2112000.00 bps
networkfuzzer: SCTP error when injecting 3778-th packet -1: No such process (please check sctp parameters)
networkfuzzer: Binded successfully socket to 127.0.0.1:0 using SCTP.
networkfuzzer: Statistics of forwarded packets 249.88 pps (total: 313999 packets), 211894.00 bps
networkfuzzer: Statistics of forwarded packets 4000.00 pps (total: 317999 packets), 2848000.00 bps
networkfuzzer: Statistics of forwarded packets 6000.00 pps (total: 323999 packets), 5408000.00 bps
networkfuzzer: Statistics of forwarded packets 6000.00 pps (total: 329999 packets), 6624000.00 bps
networkfuzzer: Statistics of forwarded packets 8000.00 pps (total: 337999 packets), 7296000.00 bps
networkfuzzer: Statistics of forwarded packets 6000.00 pps (total: 343999 packets), 5728000.00 bps
networkfuzzer: Statistics of forwarded packets 4000.00 pps (total: 347999 packets), 3776000.00 bps
networkfuzzer: SCTP error when injecting 3999-th packet -1: Connection reset by peer (please check sctp parameters)
networkfuzzer: Binded successfully socket to 127.0.0.1:0 using SCTP.
networkfuzzer: Cannot connect to 127.0.0.5:38412 using SCTP: Connection refused. Try to reconnect in 10 seconds.
^Cnetworkfuzzer: Interrupted by signal 2
networkfuzzer: Releasing resource ... (press Ctrl+c again to exit immediately)
         177 packets received
         177 messages received
           0 alerts generated
networkfuzzer: Packets forwarded: 349999, dropped: 2
```

#### open5GS crash

```
$ sudo ./build/tests/app/5gc
...
04/14 09:35:36.234: [ngap] WARNING: Failed to decode NGAP-PDU (../lib/ngap/message.c:50)
04/14 09:35:36.234: [amf] ERROR: Cannot decode NGAP message (../src/amf/amf-sm.c:686)
04/14 09:35:36.234: [core] WARNING: Failed to decode ASN-PDU [code:2,consumed:0] (../lib/asn1c/util/message.c:66)
04/14 09:35:36.234: [ngap] WARNING: Failed to decode NGAP-PDU (../lib/ngap/message.c:50)
04/14 09:35:36.235: [amf] ERROR: Cannot decode NGAP message (../src/amf/amf-sm.c:686)
04/14 09:35:36.235: [mem] ERROR: cluster_alloc: Expectation `buffer' failed. (../lib/core/ogs-pkbuf.c:314)
04/14 09:35:36.235: [mem] ERROR: ogs_pkbuf_alloc() failed [size=8192] (../lib/core/ogs-pkbuf.c:198)
04/14 09:35:36.235: [core] ERROR: ogs_asn_encode: Expectation `pkbuf' failed. (../lib/asn1c/util/message.c:31)
04/14 09:35:36.235: [ngap] ERROR: ogs_ngap_encode: Expectation `pkbuf' failed. (../lib/ngap/message.c:34)
04/14 09:35:36.235: [amf] ERROR: ngap_send_error_indication: Expectation `ngapbuf' failed. (../src/amf/ngap-path.c:577)
04/14 09:35:36.235: [amf] FATAL: amf_state_operational: Assertion `OGS_OK == ngap_send_error_indication( gnb, NULL, NULL, NGAP_Cause_PR_protocol, NGAP_CauseProtocol_abstract_syntax_error_falsely_constructed_message)' failed. (../src/amf/amf-sm.c:687)
04/14 09:35:36.238: [core] FATAL: backtrace() returned 7 addresses (../lib/core/ogs-abort.c:37)
/home/strongcourage/open5gs/build/src/amf/open5gs-amfd(+0x2f86c) [0x55c7c713e86c]
/home/strongcourage/open5gs/build/src/amf/../../lib/core/libogscore.so.2(ogs_fsm_dispatch+0x4b) [0x7f8b142e0f77]
/home/strongcourage/open5gs/build/src/amf/open5gs-amfd(+0x7bc6) [0x55c7c7116bc6]
/home/strongcourage/open5gs/build/src/amf/../../lib/core/libogscore.so.2(+0x14c23) [0x7f8b142d3c23]
/lib/x86_64-linux-gnu/libc.so.6(+0x94ac3) [0x7f8b1392dac3]
/lib/x86_64-linux-gnu/libc.so.6(+0x1268d0) [0x7f8b139bf8d0]
04/14 09:35:36.508: [app] ERROR: Signal-NUM[17] received (Child status change) (../src/main.c:67)
04/14 09:35:39.475: [nrf] WARNING: [aac3c81e-37e4-41f1-88e9-dd002f9c3b39] No heartbeat (../src/nrf/nrf-sm.c:228)
04/14 09:35:39.475: [nrf] INFO: [aac3c81e-37e4-41f1-88e9-dd002f9c3b39] NF de-registered (../src/nrf/nf-sm.c:207)
04/14 09:35:39.646: [pfcp] WARNING: [25] LOCAL  No Reponse. Give up! for step 1 type 5 peer [127.0.0.4]:8805 (../lib/pfcp/xact.c:612)
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.35.55.CtnBBw-v_1dwgDr.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.35.55.CtnBBw-v_1dwgDr.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.36.25.Cif-4KUd_QKVqB.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_11.36.25.Cif-4KUd_QKVqB.webp)

### \[PUC2\] Fuzzing DICOM

#### Install DICOM Orthanc server

Orthanc is an open-source, lightweight DICOM server.

-   Official website: [https://www.orthanc-server.com/](https://www.orthanc-server.com/)
-   Documentation: [https://orthanc.uclouvain.be/book/index.html](https://orthanc.uclouvain.be/book/index.html)

```
# Install on Ubuntu
$ sudo apt install orthanc

# Verify status
$ sudo systemctl status orthanc.service
● orthanc.service - Lightweight, RESTful DICOM server for healthcare and medical research
     Loaded: loaded (/lib/systemd/system/orthanc.service; enabled; vendor preset: enabled)
     Active: active (running) since Tue 2026-04-14 10:00:21 UTC; 10s ago
       Docs: man:orthanc(8)
             https://book.orthanc-server.com/index.html
   Main PID: 25061 (Orthanc)
      Tasks: 66 (limit: 2216)
     Memory: 13.2M
        CPU: 115ms
     CGroup: /system.slice/orthanc.service
             └─25061 /usr/sbin/Orthanc --logdir=/var/log/orthanc /etc/orthanc

Apr 14 10:00:21 nf systemd[1]: Started Lightweight, RESTful DICOM server for healthcare and medical research.
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_12.01.46.CqeckDP__Zjj1oG.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_12.01.46.CqeckDP__Zjj1oG.webp)

#### Replay DICOM traffic

```
$ sudo ./networkfuzzer replay -t pcap/capture_echo.pcap -Xforward.target-hosts=127.0.0.1 -Xforward.target-ports=4242 -Xforward.output-nic=enp0s3 -Xforward.nb-copies=1
networkfuzzer: NetworkFuzzer v0.0.8-2005a99 using DPI v1.7.10 (6b1c9f53) is running on pid 27363
fuzz_dicom: loaded 19 entries from 'dictionaries/ae_titles.txt' for att_id 4
fuzz_dicom: loaded 12 entries from 'dictionaries/sop_class_uids.txt' for att_id 17
fuzz_dicom: loaded 37 entries from 'dictionaries/abstract_syntaxes.txt' for att_id 19
fuzz_dicom: loaded 37 entries from 'dictionaries/transfer_syntaxes.txt' for att_id 20
fuzz_dicom: loaded 37 entries from 'dictionaries/abstract_syntaxes.txt' for att_id 19
...
 - rule 67 generated 2 verdicts
 - rule 68 generated 2 verdicts
          17 packets received
          17 messages received
          82 alerts generated
networkfuzzer: Packets forwarded: 97, dropped: 1

========== DICOM FUZZING SUMMARY ==========
[+] Packets processed: 81, sent: 86, dropped: 0
[+] Association rejections/aborts: 15
[+] Last server response: Association accepted
==========================================
```

```
# Install tcpdump
$ sudo apt install tcpdump

# Capture injected traffic while generating malicious traffic with NetworkFuzzer
$ sudo tcpdump -i lo -w /tmp/dicom_fuzz_1.pcap -v port 4242
tcpdump: listening on lo, link-type EN10MB (Ethernet), snapshot length 262144 bytes
^C636 packets captured
1272 packets received by filter
0 packets dropped by kernel
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.45.19.BQ7rjyZO_Z1wl815.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.45.19.BQ7rjyZO_Z1wl815.webp)

#### Detect anomalies by MMT-Security

```
# Install MMT-Security
$ git clone https://github.com/Montimage/mmt-security.git
$ cd mmt-security
$ make
$ make sample_rules
$ sudo make install
```

```
# Detect anomalies in alerts_mmt-security-27395.csv
$ ./mmt_sec_standalone -t /tmp/dicom_fuzz_1.pcap -v -f alerts_
INFO_SEC: update "input.max_message_size" from 3000 to 32824
INFO_SEC: Rule 79.dtls_v12_ciphersuites: no value of MMT_SEC_DTLS_CIPHER_ALLOWLIST
INFO_SEC: Rule 95: no value of MMT_SEC_5G_DOS_NGAP_INITIALUEMESSAGE_MS_LIMIT
INFO_SEC: Rule 96: no value of MMT_SEC_5G_DOS_HTTP2_MS_LIMIT
INFO_SEC: Rule 96: set MMT_SEC_5G_DOS_HTTP2_MS_LIMIT=80
INFO_SEC: MMT-Security 1.2.19 (f13b147 - Apr 14 2026 10:10:47) is verifying 95 rules having 96 proto.atts using the main thread
INFO_SEC: Analyzing pcap file /tmp/dicom_fuzz_1.pcap
 - rule 201 generated 8 verdicts
 - rule 204 generated 1 verdicts
 - rule 206 generated 19 verdicts
 - rule 209 generated 19 verdicts
 - rule 211 generated 42 verdicts
 - rule 212 generated 2 verdicts
 - rule 213 generated 5 verdicts
 - rule 214 generated 44 verdicts
 - rule 220 generated 43 verdicts
 - rule 221 generated 4 verdicts
 - rule 229 generated 45 verdicts
 - rule 44 generated 8 verdicts
         636 messages received
         240 alerts generated
         
# Details of detected alerts
$ head -n 10 alerts_mmt-security-27395.csv
10,0,"",1776167192,214,"detected","attack","Detect unexpected DICOM A-ABORT PDU",{"event_1":{"timestamp":1776166982.279066,"counter":9,"attributes":[["ip.src","127.0.0.1"],["dicom.pdu_type",7]]},"event_2":{"timestamp":1776166982.279066,"counter":9,"attributes":[]}}
10,0,"",1776167192,209,"detected","attack","Detect invalid DICOM protocol version",{"event_1":{"timestamp":1776166982.380224,"counter":19,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.proto_version",65535]]},"event_2":{"timestamp":1776166982.380224,"counter":19,"attributes":[]}}
10,0,"",1776167192,214,"detected","attack","Detect unexpected DICOM A-ABORT PDU",{"event_1":{"timestamp":1776166982.380259,"counter":20,"attributes":[["ip.src","127.0.0.1"],["dicom.pdu_type",7]]},"event_2":{"timestamp":1776166982.380259,"counter":20,"attributes":[]}}
10,0,"",1776167192,209,"detected","attack","Detect invalid DICOM protocol version",{"event_1":{"timestamp":1776166982.480757,"counter":30,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.proto_version",65535]]},"event_2":{"timestamp":1776166982.480757,"counter":30,"attributes":[]}}
10,0,"",1776167192,221,"detected","attack","Detect suspicious DICOM Called AE Title (potential C-MOVE redirection or impersonation)",{"event_1":{"timestamp":1776166982.480757,"counter":30,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.called_ae_title","..._"]]},"event_2":{"timestamp":1776166982.480757,"counter":30,"attributes":[]}}
10,0,"",1776167192,214,"detected","attack","Detect unexpected DICOM A-ABORT PDU",{"event_1":{"timestamp":1776166982.480790,"counter":31,"attributes":[["ip.src","127.0.0.1"],["dicom.pdu_type",7]]},"event_2":{"timestamp":1776166982.480790,"counter":31,"attributes":[]}}
10,0,"",1776167192,209,"detected","attack","Detect invalid DICOM protocol version",{"event_1":{"timestamp":1776166982.581435,"counter":41,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.proto_version",65535]]},"event_2":{"timestamp":1776166982.581435,"counter":41,"attributes":[]}}
10,0,"",1776167192,221,"detected","attack","Detect suspicious DICOM Called AE Title (potential C-MOVE redirection or impersonation)",{"event_1":{"timestamp":1776166982.581435,"counter":41,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.called_ae_title","..._"]]},"event_2":{"timestamp":1776166982.581435,"counter":41,"attributes":[]}}
10,0,"",1776167192,214,"detected","attack","Detect unexpected DICOM A-ABORT PDU",{"event_1":{"timestamp":1776166982.581467,"counter":42,"attributes":[["ip.src","127.0.0.1"],["dicom.pdu_type",7]]},"event_2":{"timestamp":1776166982.581467,"counter":42,"attributes":[]}}
10,0,"",1776167192,209,"detected","attack","Detect invalid DICOM protocol version",{"event_1":{"timestamp":1776166982.682107,"counter":52,"attributes":[["meta.proto_hierarchy","."],["ip.src","127.0.0.1"],["dicom.pdu_type",1],["dicom.proto_version",65535]]},"event_2":{"timestamp":1776166982.682107,"counter":52,"attributes":[]}}
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.47.20.DnRDAUfb_Za4GUW.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.47.20.DnRDAUfb_Za4GUW.webp)

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.47.09.DkqkOYCQ_ZSNim3.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_13.47.09.DkqkOYCQ_ZSNim3.webp)

  

#### Fuzzing DICOM using RL

-   Semantic mode: This attack mode modifies key DICOM fields with valid and boundary values.
-   Aggressive mode: This attack mode injects attack payloads (e.g., format strings, path traversal, buffer overflow patterns) into DICOM fields.
-   State mode: This attack mode sends DICOM messages in unexpected orders (e.g., data before association, repeated connections, abort misuse).
-   Hybrid mode: This mode combines different mutation techniques used in the other modes.

> Note that it may take several hours to train RL-based fuzzing modes (depending on the number of timesteps) to detect crashes/hangs. However, if you only want to capture injected malicious traffic as shown above in “Replay DICOM traffic” section, you can let it run for a few minutes, then press Ctrl+C to stop the training process and detect by MMT-Security.

```
# Semantic mode
$ ./networkfuzzer fuzz --mode rl --fuzz-mode semantic --protocol dicom --target-host 127.0.0.1 --target-port 4242 --timesteps 20000 --test --pcap-output results/rl_semantic/
networkfuzzer: NetworkFuzzer v0.0.8-2005a99 using DPI v1.7.10 (6b1c9f53) is running on pid 27420
[networkfuzzer:fuzz] RL fuzzing: python3 -m fuzzer.rl.train_protocol --protocol dicom --mode semantic --timesteps 20000 --model-out fuzzer/data/models/rl_dicom_semantic --output-dir results/rl_semantic/ --target-host 127.0.0.1 --target-port 4242 --called-ae ORTHANC --calling-ae FUZZER --test --n-test 10

======================================================================
PROTOCOL-AGNOSTIC RL FUZZER
======================================================================
Protocol:    dicom
Mode:        semantic
Algorithm:   DQN
Timesteps:   20000
Max steps:   30
Target:      127.0.0.1:4242
DICOM AE:    Called=ORTHANC, Calling=FUZZER
======================================================================

Protocol capabilities:
  Semantic fields:    6
    - message_id: DIMSE Message ID (1-65535, 0 is invalid)
    - command_field: DIMSE Command Field
    - data_set_type: Data Set Type (0x0101=none, 0x0102=present)
    - context_id: Presentation Context ID (odd 1-255)
    - msg_control: PDV Message Control flags
  State transitions:  10
  Payload targets:    5

--- Initial Health Check ---
  Healthy:  True
  Latency:  1.4 ms
  association:  accepted
  c_echo:  success

2026-04-14 11:57:31,241 - INFO - Built action space with 63 actions for dicom
Environment created with 63 actions

2026-04-14 11:57:35,448 - INFO - generated new fontManager
Using cpu device
Wrapping the env with a `Monitor` wrapper
Wrapping the env in a DummyVecEnv.
2026-04-14 11:57:39,203 - INFO - Training for 20000 timesteps...
----------------------------------
| rollout/            |          |
|    ep_len_mean      | 30       |
|    ep_rew_mean      | 2.71e+03 |
|    exploration_rate | 0.973    |
| time/               |          |
|    episodes         | 10       |
|    fps              | 0        |
|    time_elapsed     | 589      |
|    total_timesteps  | 300      |
| train/              |          |
|    learning_rate    | 0.0001   |
|    loss             | 90       |
|    n_updates        | 24       |
----------------------------------
...
```

[![Image uploaded to Notion](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_14.13.50.ql6uU6Mm_aOzSF.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-04-14_at_14.13.50.ql6uU6Mm_aOzSF.webp)

```
# Aggressive mode
$ ./networkfuzzer fuzz --mode rl --fuzz-mode aggressive --protocol dicom --target-host 127.0.0.1 --target-port 4242 --timesteps 20000 --test --pcap-output results/rl_aggressive/

# State mode
$ ./networkfuzzer fuzz --mode rl --fuzz-mode state --protocol dicom --target-host 127.0.0.1 --target-port 4242 --timesteps 20000 --test --pcap-output results/rl_state/

# Hybrid mode
$ ./networkfuzzer fuzz --mode rl --fuzz-mode hybrid --protocol dicom --target-host 127.0.0.1 --target-port 4242 --timesteps 20000 --test --pcap-output results/rl_hybrid/
```

## Adaptation for fuzzing 5G protocols

#### Current code

-   NetworkFuzzer (branch 5G): [https://github.com/Montimage/NetworkFuzzer/tree/5G](https://github.com/Montimage/NetworkFuzzer/tree/5G)
    -   Checkout and install NetworkFuzzer as above
-   Protocol adapters for 5G protocols:
    -   **Next-Generation Application Protocol (NGAP)** is found on the N2 reference point between the gNB and the AMF (Access and Mobility management function). It is to support both UE and non-UE associated services.
    -   **Service Based Interface (SBI)** is based on HTTP/2 for the application layer, uses TCP for transport, JSON for serialization, and OpenAPI for Interface Description Language (IDL). A normal SBI communication starts with a HTTP/2 request message from client and server sends the response.
-   Target 5G servers
    -   open5GS: [open5gs/open5gs](https://github.com/open5gs/open5gs) (issues: [github.com/open5gs/open5gs/issues](https://github.com/open5gs/open5gs/issues))
    -   free5GC: [free5gc/free5gc](https://github.com/free5gc/free5gc) (issues: [github.com/free5gc/free5gc/issues](https://github.com/free5gc/free5gc/issues))
    -   ella core: [ellanetworks/core](https://github.com/ellanetworks/core) (issues: [github.com/ellanetworks/core/issues](https://github.com/ellanetworks/core/issues), security advisors: [![](https://github.com/fluidicon.png) GitHub](https://github.com/ellanetworks/core/security))
    -   Output of web scraping for recently reported issues in both Open5GS and free5GC: [github.com/Montimage/NetworkFuzzer/blob/5G/fuzzer/data/issues.json](https://github.com/Montimage/NetworkFuzzer/blob/5G/fuzzer/data/issues.json)

#### Setup open5GS (same for free5GC)

> Make sure you run `sudo` commands without being prompted for a password by editing the `sudoers` configuration using `visudo`.

```
# Check whether current user run sudo commands without being prompted for a password
strongcourage@nf:~/NetworkFuzzer$ sudo echo ok
ok

# Script for open5GS setup/(re)start/watch/status (same with ./scripts/free5GC.sh for free5GC)
strongcourage@nf:~/NetworkFuzzer$ sudo ./scripts/open5gs.sh -h
  Fetching latest open5GS version from GitHub ...
  Latest version: v2.7.7
Usage: ./scripts/open5gs.sh <command> [version] [--gcov]

Commands:
  setup        [version] [--gcov]  clone open5GS, checkout version, build
                                   default: ASAN+UBSan build
                                   --gcov:  gcov coverage build (no ASAN)
  start        [version] [--gcov]  start all NFs (requires root)
                                   --gcov: preload gcov_ctrl.so (SIGUSR1=reset, SIGUSR2=dump)
  stop         [version]           stop all NFs
  restart      [version] [--gcov]  stop then start
  status       [version]           show running/down status
  watch        [version] [--errors] tail all NF logs (Ctrl+C to stop)
  start-nf     <version> <nf> [--gcov]  restart a single NF
  gcov-report  [version]           generate lcov HTML report from accumulated .gcda data
  gcov-watch   [version] [nf] [interval]  live terminal coverage summary (Ctrl+C to stop)
                                   nf: nrf|amf|smf|udm|… (default: all)
                                   interval: seconds between refreshes (default: 10)

version defaults to the latest release on GitHub.  open5GS is cloned to /home/strongcourage/open5gs.

Examples:
  sudo ./scripts/open5gs.sh setup                          # ASAN build (default)
  sudo ./scripts/open5gs.sh setup v2.7.7 --gcov            # gcov coverage build
  sudo ./scripts/open5gs.sh start --gcov                   # start NFs with coverage instrumentation
  ./scripts/open5gs.sh gcov-report v2.7.7                  # generate HTML coverage report
  ./scripts/open5gs.sh gcov-watch  v2.7.7 nrf              # live NRF coverage in terminal
  ./scripts/open5gs.sh gcov-watch  v2.7.7 nrf 5           # refresh every 5 seconds
  ./scripts/open5gs.sh watch --errors
  ./scripts/open5gs.sh status
  sudo ./scripts/open5gs.sh start-nf v2.7.5 nrf
  
  
# Setup the latest version v2.7.7 of open5GS
sudo ./scripts/open5gs.sh setup v2.7.7

# Start open5GS
sudo ./scripts/open5gs.sh start v2.7.7

# Watch logs of open5GS
sudo ./scripts/open5gs.sh watch v2.7.7

# Watch logs (FATAL/ERROR/WARNING only) of open5GS
sudo ./scripts/open5gs.sh watch v2.7.7 --errors
```

[![Start open5GS NFs](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.50.16.DjtBXQgj_URNw.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.50.16.DjtBXQgj_URNw.webp)

Start open5GS NFs

[![Watch open5GS error logs](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.51.59.BKBT_r-x_1wwRj0.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.51.59.BKBT_r-x_1wwRj0.webp)

Watch open5GS error logs

#### Example of fuzzing SBI protocol

Run NetworkFuzzer to target the SMF at 127.0.0.4 (open5GS default), especially `POST /nsmf-pdusession/v1/sm-contexts` (the SM Context Creation request), as identified as vulnerable in [recent issues](https://github.com/open5gs/open5gs/issues?q=is%3Aissue%20state%3Aopen%20POST%20%2Fnsmf-pdusession%2Fv1%2Fsm-contexts). This is called by the AMF when a UE initiates a PDU session.

After the fuzzing campaign (4 hours), we triggered 2 unique crashes:

-   [open5gs/open5gs#4471](https://github.com/open5gs/open5gs/issues/4471)
-   [open5gs/open5gs#4532](https://github.com/open5gs/open5gs/issues/4532) (reported by us due to incomplete patch)

  

```
FuzzScenario(
      name        = 'smf_fuzz_ctx_create_fields',
      fuzz_message= 'smf_ctx_create',        # POST /nsmf-pdusession/v1/sm-contexts
      setup_messages = [],                   # no prerequisites
      relevant_fields = [
          'supi', 'dnn', 'snssai_sst', 'snssai_sd',
          'rat_type', 'access_type', 'plmn_mcc', 'plmn_mnc'
      ],
  )
```

  

```
(venv) strongcourage@nf:~/NetworkFuzzer$ python -m fuzzer.rl.train_protocol --protocol sbi --nf-type SMF --scenario smf_fuzz_ctx_create_fields --core open5gs --timesteps 50000 --restart-cmd "sudo scripts/open5gs.sh restart v2.7.7"

======================================================================
PROTOCOL-AGNOSTIC RL FUZZER
======================================================================
Protocol:    sbi
Core:        open5gs
Mode:        hybrid
Algorithm:   PPO
Timesteps:   50000
Max steps:   30
Target:      127.0.0.4:7777
SBI NF:      SMF  PLMN=999/70
======================================================================

Protocol capabilities:
  Semantic fields:    18
    - nf_type: NF type string in NF Profile and discovery queries
    - supi: Subscriber Permanent Identifier (IMSI format)
    - nf_instance_id: NF Instance ID (UUID format, RFC 4122)
    - pdu_session_id: PDU Session ID (valid range 1-15 per TS 29.502)
    - snssai_sst: S-NSSAI Slice/Service Type
  State transitions:  14
  Payload targets:    2

--- Initial Health Check ---
  Healthy:  True
  Latency:  8.2 ms
  status:  400
  frame_types:  [4, 4, 1, 0]
  process_alive:  True
  nf_errors:  ['\x1b[32m05/15 08:56:20.589\x1b[0m: [\x1b[33msmf\x1b[0m] \x1b[1;33mERROR\x1b[0m: Invalid HTTP method [GET] (../src/smf/smf-sm.c:580)', '05/15 08:56:20.593: [smf] ERROR: Invalid HTTP method [GET] (../src/smf/smf-sm.c:580)']

Action filter: scenarios=['smf_fuzz_ctx_create_fields']
2026-05-15 08:56:20,700 - INFO - Built action space: 1611 actions {'seq_payload': 72, 'seq_mutation': 696, 'state': 14, 'semantic': 161, 'payload': 16, 'combo': 108, 'scenario': 64, 'body_fuzz': 480} for sbi
Auto-restart: sudo scripts/open5gs.sh restart v2.7.7
Environment created with 1611 actions

Using cpu device
Wrapping the env with a `Monitor` wrapper
Wrapping the env in a DummyVecEnv.
2026-05-15 08:56:28,281 - INFO - Training for 50000 timesteps...
2026-05-15 08:56:56,211 - WARNING - Server down — process not running (crash). Waiting up to 15s for recovery…
2026-05-15 08:56:56,212 - WARNING - SERVER CRASH CONFIRMED: process not running
2026-05-15 08:56:56,212 - WARNING - Executing restart command: sudo scripts/open5gs.sh restart v2.7.7
2026-05-15 08:56:56,213 - INFO - Waiting for server to come back up…
2026-05-15 08:57:05,663 - INFO - Server healthy after restart.
2026-05-15 08:57:05,680 - WARNING - CRASH CORPUS saved: fuzzer/data/crashes/crash_1778835425674.json  (sig="ogs_hash_get_debug: Assertion `klen' failed. (../lib/core/ogs-hash.c:316)"  trigger=['smf_ctx_create']  detection=reset)

...

2026-05-15 12:34:38,855 - INFO - Waiting for server to come back up…
2026-05-15 12:34:52,757 - INFO - Server healthy after restart.
2026-05-15 12:34:52,767 - WARNING - Duplicate crash skipped (sig="smf_sess_find_by_psi: Assertion `psi != OGS_NAS_PDU_SESSION_IDENTITY_UNASSIGNED' failed. (../src/smf/context.c:2007)", seen=32×). Use replay_crash.py on the first saved corpus to reproduce.
2026-05-15 12:43:47,789 - INFO - Hangs: 0, Crashes: 88
2026-05-15 12:43:48,918 - INFO - Model saved to fuzzer/data/models/rl_fuzzer

Done.
```

  

[![Fuzz protocol SBI of SMF service](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.52.52.Mdavq0mv_Z19zkLI.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.52.52.Mdavq0mv_Z19zkLI.webp)

Fuzz protocol SBI of SMF service

#### Confirm crashes

[![Trigger 2 distinct crashes](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.52.23.Da_dmap-_Z1dzG4w.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_14.52.23.Da_dmap-_Z1dzG4w.webp)

Trigger 2 distinct crashes

  

```
# Crashing inputs are stored at fuzzer/data/crashes/
strongcourage@nf:~/NetworkFuzzer$ ls -lat fuzzer/data/crashes/*
-rw-rw-r-- 1 strongcourage strongcourage 12322 May 15 09:01 fuzzer/data/crashes/crash_1778835709645.json
-rw-rw-r-- 1 strongcourage strongcourage 10707 May 15 08:58 fuzzer/data/crashes/crash_1778835534261.json
-rw-rw-r-- 1 strongcourage strongcourage 30044 May 15 08:57 fuzzer/data/crashes/crash_1778835425674.json
...

# Details of a crashing input
strongcourage@nf:~/NetworkFuzzer$ cat fuzzer/data/crashes/crash_1778835425674.json
{
  "timestamp": 1778835425674,
  "target": "127.0.0.4:7777",
  "protocol": "sbi",
  "detection": "reset",
  "error": null,
  "crash_signature": "ogs_hash_get_debug: Assertion `klen' failed. (../lib/core/ogs-hash.c:316)",
  "stack_trace": [
    "05/15 08:56:54.131: [sbi] ERROR: [127.0.0.1]:53774 invalid frame (-505:Protocol error) (../lib/sbi/nghttp2-server.c:1552)",
    "05/15 08:56:54.131: [sbi] ERROR: [127.0.0.1]:53774 invalid frame (-505:Protocol error) (../lib/sbi/nghttp2-server.c:1552)",
    "05/15 08:56:54.262: [smf] ERROR: [imsi-001010000000001:1] No N1 SM Content [5gnas-sm] (../src/smf/nsmf-handler.c:82)",
    "05/15 08:56:54.262: [smf] ERROR: [imsi-001010000000001:1] No N1 SM Content [5gnas-sm] (../src/smf/nsmf-handler.c:82)",
    "05/15 08:56:54.262: [smf] ERROR: smf_nsmf_handle_create_sm_context() failed (../src/smf/gsm-sm.c:293)",
    "05/15 08:56:54.262: [smf] ERROR: smf_nsmf_handle_create_sm_context() failed (../src/smf/gsm-sm.c:293)",
    "05/15 08:56:54.262: [smf] ERROR: [imsi-001010000000001:1] State machine exception (../src/smf/gsm-sm.c:3953)",
    "05/15 08:56:54.262: [smf] ERROR: [imsi-001010000000001:1] State machine exception (../src/smf/gsm-sm.c:3953)",
    "05/15 08:56:54.427: [smf] ERROR: [imsi-001010000000001:1] No N1 SM Content [5gnas-sm] (../src/smf/nsmf-handler.c:82)",
    "05/15 08:56:54.427: [smf] ERROR: [imsi-001010000000001:1] No N1 SM Content [5gnas-sm] (../src/smf/nsmf-handler.c:82)",
    "05/15 08:56:54.427: [smf] ERROR: smf_nsmf_handle_create_sm_context() failed (../src/smf/gsm-sm.c:293)",
    "05/15 08:56:54.427: [smf] ERROR: smf_nsmf_handle_create_sm_context() failed (../src/smf/gsm-sm.c:293)",
    "05/15 08:56:54.427: [smf] ERROR: [imsi-001010000000001:1] State machine exception (../src/smf/gsm-sm.c:3953)",
    "05/15 08:56:54.427: [smf] ERROR: [imsi-001010000000001:1] State machine exception (../src/smf/gsm-sm.c:3953)",
    "05/15 08:56:54.736: [core] ERROR: OpenAPI_guami_parseFromJSON() failed [amf_id] (../lib/sbi/openapi/model/guami.c:98)",
    "05/15 08:56:54.736: [core] ERROR: OpenAPI_guami_parseFromJSON() failed [amf_id] (../lib/sbi/openapi/model/guami.c:98)",
    "05/15 08:56:54.736: [core] ERROR: OpenAPI_guami_parseFromJSON failed [guami] (../lib/sbi/openapi/model/sm_context_create_data.c:1673)",
    "05/15 08:56:54.736: [core] ERROR: OpenAPI_guami_parseFromJSON failed [guami] (../lib/sbi/openapi/model/sm_context_create_data.c:1673)",
    "05/15 08:56:54.736: [sbi] ERROR: JSON parse error (../lib/sbi/message.c:2443)",
    "05/15 08:56:54.736: [sbi] ERROR: JSON parse error (../lib/sbi/message.c:2443)",
    "05/15 08:56:54.736: [sbi] ERROR: parse_content() failed (../lib/sbi/message.c:1288)",
    "05/15 08:56:54.736: [sbi] ERROR: parse_content() failed (../lib/sbi/message.c:1288)",
    "05/15 08:56:54.736: [smf] ERROR: cannot parse HTTP sbi_message (../src/smf/smf-sm.c:475)",
    "05/15 08:56:54.736: [smf] ERROR: cannot parse HTTP sbi_message (../src/smf/smf-sm.c:475)",
    "05/15 08:56:54.871: [core] FATAL: ogs_hash_get_debug: Assertion `klen' failed. (../lib/core/ogs-hash.c:316)",
    "05/15 08:56:54.872: [core] FATAL: ogs_hash_get_debug: Assertion `klen' failed. (../lib/core/ogs-hash.c:316)",
    "05/15 08:56:54.887: [core] FATAL: backtrace() returned 10 addresses (../lib/core/ogs-abort.c:37)",
    "05/15 08:56:54.887: [core] FATAL: backtrace() returned 10 addresses (../lib/core/ogs-abort.c:37)",
    "05/15 08:57:05.534: [smf] ERROR: Invalid HTTP method [GET] (../src/smf/smf-sm.c:580)",
    "05/15 08:57:05.534: [smf] ERROR: Invalid HTTP method [GET] (../src/smf/smf-sm.c:580)"
  ],
  "crash_trigger": {
    "fields": {
      "nf_type": "NRF",
      "supi": "imsi-001010000000001",
      "nf_instance_id": "11111111-1111-1111-1111-111111111111",
      "pdu_session_id": 1,
      "snssai_sst": 1,
      "snssai_sd": "010203",
      "plmn_mcc": "001",
      "plmn_mnc": "01",
      "http_method": "POST",
      "content_type": "application/json",
      "stream_id": 1,
      "access_type": "3GPP_ACCESS",
      "rat_type": "NR",
      "dnn": "internet",
      "nf_status": "REGISTERED",
      "array_count": 1,
      "supi_path_variant": "valid",
      "gpsi": "msisdn-15550001234",
      "__body_fuzz_template__": "smf_ctx_create",
      "__body_fuzz_field__": "supi",
      "__body_fuzz_idx__": 3
    },
    ...
}
```

  

```
# Restart open5GS
strongcourage@nf:~/NetworkFuzzer$ sudo ./scripts/open5gs.sh restart
  Fetching latest open5GS version from GitHub ...
  Latest version: v2.7.7
=== Stopping open5GS v2.7.7 NFs ===
  [upf] stopped (pid 1405365)
  [smf] stopped (pid 1405237)
  [amf] stopped (pid 1405022)
  [nssf] stopped (pid 1404824)
  [pcf] stopped (pid 1404572)
  [bsf] stopped (pid 1404386)
  [ausf] stopped (pid 1404182)
  [udm] stopped (pid 1404054)
  [udr] stopped (pid 1403980)
  [nrf] stopped (pid 1403802)
=== Starting open5GS v2.7.7 NFs ===
  [nrf] started (pid 1872409)  log: /tmp/open5gs-v2.7.7-logs/nrf.log
  [udr] started (pid 1872500)  log: /tmp/open5gs-v2.7.7-logs/udr.log
  [udm] started (pid 1872653)  log: /tmp/open5gs-v2.7.7-logs/udm.log
  [ausf] started (pid 1872796)  log: /tmp/open5gs-v2.7.7-logs/ausf.log
  [bsf] started (pid 1872963)  log: /tmp/open5gs-v2.7.7-logs/bsf.log
  [pcf] started (pid 1873135)  log: /tmp/open5gs-v2.7.7-logs/pcf.log
  [nssf] started (pid 1873277)  log: /tmp/open5gs-v2.7.7-logs/nssf.log
  [amf] started (pid 1873435)  log: /tmp/open5gs-v2.7.7-logs/amf.log
  [smf] started (pid 1873550)  log: /tmp/open5gs-v2.7.7-logs/smf.log
  [upf] started (pid 1873664)  log: /tmp/open5gs-v2.7.7-logs/upf.log

=== open5GS v2.7.7 NF Status ===
  nrf     UP    pid=1872409   log=/tmp/open5gs-v2.7.7-logs/nrf.log
  udr     UP    pid=1872500   log=/tmp/open5gs-v2.7.7-logs/udr.log
  udm     UP    pid=1872653   log=/tmp/open5gs-v2.7.7-logs/udm.log
  ausf    UP    pid=1872796   log=/tmp/open5gs-v2.7.7-logs/ausf.log
  bsf     UP    pid=1872963   log=/tmp/open5gs-v2.7.7-logs/bsf.log
  pcf     UP    pid=1873135   log=/tmp/open5gs-v2.7.7-logs/pcf.log
  nssf    UP    pid=1873277   log=/tmp/open5gs-v2.7.7-logs/nssf.log
  amf     UP    pid=1873435   log=/tmp/open5gs-v2.7.7-logs/amf.log
  smf     UP    pid=1873550   log=/tmp/open5gs-v2.7.7-logs/smf.log
  upf     UP    pid=1873664   log=/tmp/open5gs-v2.7.7-logs/upf.log

# Run script to replay a crash
(venv) strongcourage@nf:~/NetworkFuzzer$ python -m fuzzer.rl.replay_crash fuzzer/data/crashes/crash_1778835425674.json --verbose
Replaying 1 crash file(s)

============================================================
File:      fuzzer/data/crashes/crash_1778835425674.json
Protocol:  sbi
Target:    127.0.0.4:7777  (recorded: 127.0.0.4:7777)
Detection: reset
Fields:    {'nf_type': 'NRF', 'supi': 'imsi-001010000000001', 'nf_instance_id': '11111111-1111-1111-1111-111111111111', 'pdu_session_id': 1, 'snssai_sst': 1, 'snssai_sd': '010203', 'plmn_mcc': '001', 'plmn_mnc': '01', 'http_method': 'POST', 'content_type': 'application/json', 'stream_id': 1, 'access_type': '3GPP_ACCESS', 'rat_type': 'NR', 'dnn': 'internet', 'nf_status': 'REGISTERED', 'array_count': 1, 'supi_path_variant': 'valid', 'gpsi': 'msisdn-15550001234', '__body_fuzz_template__': 'smf_ctx_create', '__body_fuzz_field__': 'supi', '__body_fuzz_idx__': 3}
Messages:  ['smf_ctx_create']
============================================================
  -> Sending smf_ctx_create (1128 bytes): 505249202a20485454502f322e300d0a0d0a534d0d0a0d0a00001e04000000000000030000006400040000ffff0001000010000002000000000006000007d000...
  <- Response (15 bytes, settings)
  Run 1/3: OK  |  responses=[settings]  |  smf_before=True after=True
  Run 2/3: CRASH CONFIRMED  |  responses=[none]  |  smf_before=False after=False
  *** TRUE POSITIVE — smf process died after replaying this sequence ***
  Root cause: check NF log for FATAL/assert lines near this timestamp
    sudo scripts/open5gs.sh watch v2.7.7 --errors
  Run 3/3: CRASH CONFIRMED  |  responses=[none]  |  smf_before=False after=False
  *** TRUE POSITIVE — smf process died after replaying this sequence ***
  Root cause: check NF log for FATAL/assert lines near this timestamp
    sudo scripts/open5gs.sh watch v2.7.7 --errors

============================================================
RESULT: 2/1 crash(es) confirmed as TRUE POSITIVES
============================================================
```

  

[![Replay crash](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.28.17.CDizbMuD_1q0ISi.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.28.17.CDizbMuD_1q0ISi.webp)

Replay crash

[![Restart open5GS first](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.23.28.Byf_mRn8_Z2eq9oe.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.23.28.Byf_mRn8_Z2eq9oe.webp)

Restart open5GS first

[![Watch open5GS’s logs and observe again crash](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.27.59.XMFmhC61_Vi8nM.webp)](https://strongcourage.github.io/_astro/Screenshot_2026-05-15_at_15.27.59.XMFmhC61_Vi8nM.webp)

Watch open5GS’s logs and observe again crash