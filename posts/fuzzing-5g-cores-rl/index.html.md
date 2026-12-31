---
title: "From Prior Vulnerabilities to 5G Fuzzing Scenarios"
slug: fuzzing-5g-cores-rl
canonical_url: https://strongcourage.github.io/posts/fuzzing-5g-cores-rl/
collection: Posts
published_at: 2026-12-30T00:00:00.000Z
updated_at: 2026-12-30T00:00:00.000Z
tags: []
excerpt: "How earlier vulnerability reports can guide reinforcement-learning fuzzing of 5G cores: from one AUSF fix to a reusable scenario, and to an unauthenticated denial of service in the Open5GS SMF (CVE-2026-78810)."
author: "Manh-Dung Nguyen"
---

## Navigation Context

- Canonical URL: https://strongcourage.github.io/posts/fuzzing-5g-cores-rl/
- You are here: Home > Posts > Posts > From Prior Vulnerabilities to 5G Fuzzing Scenarios

### Useful Next Links
- [Home](https://strongcourage.github.io/)
- [News](https://strongcourage.github.io/news/)
- [Travel](https://strongcourage.github.io/travel/)
- [Posts](https://strongcourage.github.io/posts/)

> This is a follow-up to [Fuzzing 5G Cores and DICOM Servers with NetworkFuzzer](https://strongcourage.github.io/posts/networkfuzzer-5g-dicom/), which covers setup and use. Here I ask how earlier vulnerability reports and fixes can guide fuzzing of a 5G core. The case study is an unauthenticated denial-of-service in the Open5GS SMF, tracked as [CVE-2026-78810](https://www.cve.org/CVERecord?id=CVE-2026-78810) (reserved, details not yet published). Setup and commands are in the [NetworkFuzzer README](https://github.com/Montimage/NetworkFuzzer).

A single HTTP/2 request with an empty subscriber identifier can terminate the Open5GS Session Management Function (SMF). NetworkFuzzer v1.1.0 reproduced the issue deterministically and rediscovered it with an RL-guided campaign in about 50 seconds. The broader research question is how to turn prior reports into reusable scenarios that test the same failure pattern across handlers and network functions.

[![Figure 1 — One missing length check, fixed three times. AUSF (PR #3742, Feb 2025) → SMF (#4532 / CVE-2026-78810, fixed in v2.8.0) → the same class finally swept across seven NFs (#4994, Nov 2026).](https://strongcourage.github.io/_astro/nf-timeline.B__YVVXT_Z1oNaDw.webp)](https://strongcourage.github.io/_astro/nf-timeline.B__YVVXT_Z1oNaDw.webp)

Figure 1 — One missing length check, fixed three times. AUSF (PR #3742, Feb 2025) → SMF (#4532 / CVE-2026-78810, fixed in v2.8.0) → the same class finally swept across seven NFs (#4994, Nov 2026).

### Why 5G cores are hard to fuzz

A 5G core is not one service but a mesh of network functions (NFs) talking over a handful of very different protocols at once:

-   **NGAP over SCTP** (N2, gNB ↔ AMF) — a binary ASN.1/APER protocol.
-   **PFCP and GTP-U over UDP** (N4/N3, around the UPF) — connectionless, no handshake that tells you the peer is alive.
-   **SBI over HTTP/2** (service-based interfaces) — JSON bodies described by OpenAPI, request/response between NFs.

Unstructured byte mutation is unlikely to reach the logic of interest. Three properties of the system shape the design:

1.  **Statefulness.** Much of the interesting logic sits behind an established context, for example after a PDU session is created or a UE context exists. A fuzzer that only mutates the opening message rarely reaches the handler for the fifth.
2.  **Validity.** A mutation rejected at the parser never exercises the logic behind it. You want inputs _valid enough to be accepted and wrong enough to break something_, a narrow band that differs per protocol. Many requests still bounce with `400 Bad Request` (130 of the 203 executions in the run shown in Figure 3); the whole game is widening the thin slice that reaches deep code.
3.  **Heterogeneous "did it crash?"** TCP/SCTP give you a connection to probe. UDP NFs give you nothing: a dead process can look identical to a healthy one. Get crash detection wrong and you get a fuzzer that reports hundreds of "crashes" that don't reproduce, or misses the one that matters.

### The approach: reinforcement learning over a protocol-aware action space

We model a fuzzing campaign as a Markov decision process, 𝑀 = (𝒮, 𝒜, 𝒯, ℛ, γ). At each step, the agent observes a summary of the target’s recent behaviour, chooses a mutation action, and receives a reward after the environment sends the request and observes the result. The discount factor γ < 1 keeps the agent’s planning horizon aligned with the short episodes used in a fuzzing campaign.

The key design choice is what the agent can act on. Rather than treating every possible byte string as an action, NetworkFuzzer builds a protocol-aware action space from specifications and vulnerability reports. The paper’s architecture is shown below.

[![Figure 2 — NetworkFuzzer's RL-guided traffic generator. Offline knowledge extraction (3GPP OpenAPI specs and previously reported issues) populates the action space; the RL agent selects a mutation; the environment sends it to the live 5G core and derives the next state and reward from responses, logs, and coverage; crash, hang, and leak inputs are de-duplicated into a reproducible corpus.](https://strongcourage.github.io/_astro/nf-arch-paper-white.DSkGgUuj_Z12zgWw.webp)](https://strongcourage.github.io/_astro/nf-arch-paper-white.DSkGgUuj_Z12zgWw.webp)

Figure 2 — NetworkFuzzer's RL-guided traffic generator. Offline knowledge extraction (3GPP OpenAPI specs and previously reported issues) populates the action space; the RL agent selects a mutation; the environment sends it to the live 5G core and derives the next state and reward from responses, logs, and coverage; crash, hang, and leak inputs are de-duplicated into a reproducible corpus.

Before a campaign starts, two sources shape what the fuzzer can try. The 3GPP OpenAPI definitions describe message structures and field constraints; their operation dependencies also let the fuzzer build producer→consumer sequences instead of testing every request in isolation. Earlier vulnerability reports contribute reusable patterns, such as missing fields, type confusion, boundary violations, and identifiers used as hash keys. Reports are considered only when they predate the release being tested.

Each action combines an operator, a target field, and (when needed) a sequence context. The five action families cover specification-derived mutations, generic payload injection, 5G-specific values such as SUPI/SUCI and S-NSSAI, report-derived scenarios, and stateful producer→consumer actions. A pre-execution probe removes unreachable endpoints. In the SMF/SBI configuration, this produced 2,892 actions. The agent can choose targeted mutations while the request retains enough valid structure to reach deeper handlers.

The agent’s observation describes how the target responds: recent response classes, a response histogram, response diversity, episode progress, crash and hang counters, and selected semantic field values. PPO or DQN, through Stable-Baselines3, chooses the next action from this behavioural state.

After execution, the environment observes the response, logs, process liveness, and line or function coverage. The reward combines confirmed failures, exploration, and weaker behavioural signals. New source lines and novel protocol-state sequences reward exploration; crash signatures are de-duplicated so the same defect does not earn repeated reward. A per-protocol adapter supplies fields, templates, transitions, and dependencies, while the shared engine runs the policy and records the corpus. Confirmed failures can become regression cases, and campaign outcomes can refine scenarios and actions for later runs.

### Case study: CVE-2026-78810 — from prior reports to a reusable scenario

This case illustrates a method for using prior vulnerability knowledge in fuzzing: abstract a reported defect into a failure pattern, then encode that pattern as a reusable scenario. Applied across handlers, the scenario can rediscover an unpatched instance, expose a related defect, and add useful actions to later campaigns.

In February 2025, Open5GS fixed an empty `supi`/`suci` crash in the AUSF with [PR #3742](https://github.com/open5gs/open5gs/pull/3742). The fix added a `strlen()` guard at that entry point. That report suggested a broader test hypothesis: subscriber identifiers used as hash keys may fail when empty, null-like, or malformed. In the failure path, `strlen(id) == 0` produces `klen = 0`, and `ogs_assert(klen)` aborts the network function.

Two UDR reports, filed in April 2026 after v2.7.7 was released, show related boundary cases: a malformed `pei` ([#4411](https://github.com/open5gs/open5gs/issues/4411)) and a prefix-only `supi` ([#4412](https://github.com/open5gs/open5gs/issues/4412)). Both abort on a different assertion, so they are not the same root cause, but they suggest that weak identifier validation extends to other fields and handlers.

We turned the hypothesis into a reusable action named `scenario:supi`. The label identifies the procedure below; this is schematic pseudocode, not NetworkFuzzer's literal API. During a campaign the agent picks one value per step; the loop spells out the space it picks from:

```
# action: scenario:supi
reachable = preflight_sbi_endpoints()
operations = [op for op in reachable if op.request_has_field("supi")]
values = ["", "\x00\x01\x02", "imsi-0", "A" * 256]  # excerpt

for operation in operations:
    baseline = valid_request(operation)
    for value in values:
        candidate = set_field(baseline, "supi", value)
        result = send(candidate)
        if process_died():
            save_trigger_and_signature(candidate, result)
```

var e=\[\];function t(t){if(t.dataset.htmlFrameAuto===\`done\`)return;t.dataset.htmlFrameAuto=\`done\`;let n=t.getAttribute(\`style\`)||\`\`;if(t.classList.contains(\`code-rendered-aspect\`)||n.includes(\`--html-frame-height\`)||n.includes(\`--html-frame-aspect-ratio\`))return;let r=t.querySelector(\`iframe.code-iframe\`);if(!r)return;let i=()=>{try{let e=r.contentDocument;if(!e||!e.body)return;let n=Math.max(e.body.scrollHeight,e.body.offsetHeight);if(!n)return;let i=Math.round(window.innerHeight\*.95),a=Math.min(Math.max(n+12,96),i);t.style.setProperty(\`--html-frame-height\`,\`${a}px\`)}catch{}};e.push(i);let a=()=>{i();try{let e=r.contentDocument;e&&e.body&&\`ResizeObserver\`in window&&new ResizeObserver(()=>i()).observe(e.body)}catch{}};r.contentDocument&&r.contentDocument.readyState===\`complete\`?a():r.addEventListener(\`load\`,a)}function n(){let e=document.querySelectorAll(\`\[data-html-frame\]\`);if(!e.length)return;if(!(\`IntersectionObserver\`in window)){e.forEach(t);return}let n=new IntersectionObserver((e,n)=>{for(let r of e)r.isIntersecting&&(n.unobserve(r.target),t(r.target))},{rootMargin:\`250px 0px\`});e.forEach(e=>n.observe(e))}var r=()=>\`requestIdleCallback\`in window?window.requestIdleCallback(n,{timeout:2e3}):setTimeout(n,200);document.readyState===\`complete\`?r():window.addEventListener(\`load\`,r,{once:!0});var i=0;window.addEventListener(\`resize\`,()=>{i&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>e.forEach(e=>e()))});

The first line represents the pre-execution probe that removes unreachable endpoints before the scenario is applied. That is a reachability check, not a setup sequence: this SMF create operation reproduced the bug in one request, with no prior UE or session required. The baseline keeps the request structure valid and carries forward any resource IDs when a sequence does require them. A `400` response or stream reset by itself is not a crash; the oracle confirms process liveness independently. In this case, the operation was `POST /nsmf-pdusession/v1/sm-contexts`, and the empty-string and null-byte variants reached the same hash-key assertion. The scenario can be reused across handlers rather than tied to one proof-of-concept request.

We confirmed CVE-2026-78810 in two ways on Open5GS v2.7.7. First, a single unauthenticated `POST /nsmf-pdusession/v1/sm-contexts` with an empty `supi` aborted the SMF. Then an RL-guided SBI campaign rediscovered the failure in about 50 seconds (execution #92): `scenario:supi` mutated the field to `\x00\x01\x02` and reached the same assertion. The deterministic request establishes the minimal condition; the campaign shows the generalized scenario reaching the same path through a boundary variant. A run this short says little about the learned policy, which was still exploring (exploit fraction 0% in Figure 3). What it shows is the value of having the scenario in the action space.

The SMF looks up a UE by SUPI in a hash table. With an empty value, `strlen("")` returns zero, and the zero-length key triggers the assertion in `ogs-hash.c:316`:

```
[core] FATAL: ogs_hash_get_debug: Assertion `klen' failed. (../lib/core/ogs-hash.c:316)
[core] FATAL: backtrace() returned 11 addresses (../lib/core/ogs-abort.c:37)
    libogscore.so.2(ogs_hash_get_debug+0x183)
    open5gs-smfd(+0xfaeab)   # smf_ue_find_by_supi / sm-context create
    open5gs-smfd(+0x102068)  # nsmf-pdusession sm-contexts create handler
    libogscore.so.2(ogs_fsm_dispatch+0x1ad)
```

[![Figure 3 — A live SMF/SBI campaign in which the agent rediscovered the CVE in about 50 seconds (exec #92) through scenario:supi. The frame shows 203 executions over 73 seconds, four crash detections (three unique), and three saved corpus entries; the scenario action is associated with one crash.](https://strongcourage.github.io/_astro/nf-dashboard-real.C3KgNKib_Z1RrEf4.webp)](https://strongcourage.github.io/_astro/nf-dashboard-real.C3KgNKib_Z1RrEf4.webp)

Figure 3 — A live SMF/SBI campaign in which the agent rediscovered the CVE in about 50 seconds (exec #92) through `scenario:supi`. The frame shows 203 executions over 73 seconds, four crash detections (three unique), and three saved corpus entries; the scenario action is associated with one crash.

The SMF process aborts without authentication or a prior session. The public issue ([open5gs#4532](https://github.com/open5gs/open5gs/issues/4532)) and the README contain the reproduction details.

**A local fix can leave the broader class untested.** The 2025 AUSF guard applied at that entry point. The SMF, AMF, UDM, and PCF reach subscriber hash lookups through their own SBI handlers, so each path requires its own validation. In this case, the fix was local while the underlying failure pattern crossed network functions. Running `scenario:supi` against the SMF exposed an unguarded instance of the failure pattern (our report [#4532](https://github.com/open5gs/open5gs/issues/4532)); a later PCF report documented another issue in the same broad class ([#4994](https://github.com/open5gs/open5gs/issues/4994)). Figure 1 summarises the result: guarded in the AUSF in Feb 2025, still crashing the SMF in May 2026 (fixed in v2.8.0, 20 June 2026), and not validated across all seven NFs until a sweep on `main` in November 2026.

**Outcome.** Assigned **CVE-2026-78810** (CVSS 3.1 **8.6 High**), an unauthenticated remote DoS. **CVE status: RESERVED** as of 30 December 2026. The ID has been assigned to this issue, but the [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-78810) has not been published yet, so it shows no details. Until then, [open5gs#4532](https://github.com/open5gs/open5gs/issues/4532) is the public reference. Fixed in Open5GS v2.8.0 by rejecting empty SUPI at the SMF entry points (and validating the PDU session ID before the lookup); the broader cross-NF validation landed later on `main`.