[← Josh Ibitoye](https://github.com/jsibitoye) &nbsp; / &nbsp; [Projects and research](./work.md)

# Open-source contributions

My work on security tools often starts with a small detail that changes what an investigator sees. A repeated event can hide a login sequence. An empty timestamp can look like a real date.

**[Merged pull requests](https://github.com/search?q=author%3Ajsibitoye+is%3Apr+is%3Apublic+is%3Amerged&type=pullrequests)** &nbsp; · &nbsp; **[Open proposals](https://github.com/search?q=author%3Ajsibitoye+is%3Apr+is%3Apublic+is%3Aopen+-user%3Ajsibitoye&type=pullrequests)** &nbsp; · &nbsp; **[Issue reports](https://github.com/search?q=author%3Ajsibitoye+is%3Aissue+is%3Apublic+-user%3Ajsibitoye&type=issues)**

## Merged into security tools

### Detection and threat intelligence

- **[SigmaHQ / pySigma #686](https://github.com/SigmaHQ/pySigma/pull/686)** · A successful login early in a time window could hide a later failed login followed by a success. I changed ordered matching to consider later occurrences.
- **[MISP / PyMISP #1529](https://github.com/MISP/PyMISP/pull/1529)** · Encoded CSV attachments so names with accents and other Unicode characters no longer interrupt delivery of emailed statistics.

### Digital forensics

- **[Velocidex / evtx #46](https://github.com/Velocidex/evtx/pull/46)** · Added JSON Lines output so tools can read Windows event logs one record at a time.
- **[Eric Zimmerman / evtx #282](https://github.com/EricZimmerman/evtx/pull/282)** · Corrected the Windows event parser to read all four bytes of a Boolean. A zero in the first byte alone could turn a true value into false.
- **[Forensic Artifacts #694](https://github.com/ForensicArtifacts/artifacts/pull/694)** · Added a separate definition for collecting managed macOS privacy permission overrides.

### Vulnerability management and software supply chains

- **[CERT/CC SSVC #1285](https://github.com/CERTCC/SSVC/pull/1285)** · Rejected timestamps without a time zone offset so consumers can determine the intended instant.
- **[CERT/CC SSVC #1290](https://github.com/CERTCC/SSVC/pull/1290)** · [Reported a missing build artifact](https://github.com/CERTCC/SSVC/issues/1288), fixed the upload path and made the workflow fail if it cannot find the Python source package.
- **[ZLint #1141](https://github.com/zmap/zlint/pull/1141)** · Corrected how the certificate linter identifies v2 onion service names with a wildcard or subdomain.
- **[protobom / storage #146](https://github.com/protobom/storage/pull/146)** · Batched component inserts so large software bills of materials fit within SQLite’s per-statement limit.

## Co-authorship and reports

**[Velociraptor · co-authored commit](https://github.com/Velocidex/velociraptor/commit/f00e754ba6ffce16fe5ac25a486e69c043e7a9ee)**  
A running process could appear to have ended in the year 1. The interface now leaves an unset end time blank and retains the raw value for inspection. The maintainer continued [my original change](https://github.com/Velocidex/velociraptor/pull/5225) in [the merged follow-up](https://github.com/Velocidex/velociraptor/pull/5226).

**CISA · Common Security Advisory Framework**  
I reported two validation problems. The maintainers implemented the fixes.

- A valid sector name containing commas was split into separate names. [Report #531](https://github.com/cisagov/CSAF/issues/531) · [Maintainer fix #543](https://github.com/cisagov/CSAF/pull/543)
- A missing mandatory CVSSv3 entry could pass validation. [Maintainer acknowledgment](https://github.com/cisagov/CSAF/pull/537#issuecomment-7714005560) · [Published fix](https://github.com/cisagov/CSAF/commit/bda02e141f7f3b2bd1b6c491f37a681cfde0ae43)

## Changes in my own repositories

### Fraud Intelligence Lab

- **[Case review #1](https://github.com/jsibitoye/cc_fraud_detection/pull/1)** · Kept exported decisions and event counts consistent. Prevented an older response from replacing the case an analyst selected.
- **[Source verification #2](https://github.com/jsibitoye/cc_fraud_detection/pull/2)** and **[replay #3](https://github.com/jsibitoye/cc_fraud_detection/pull/3)** · Made evaluation and replay use the same data that passed verification.
- **[Review capacity #4](https://github.com/jsibitoye/cc_fraud_detection/pull/4)** · Added an offline lab and a comparison of how many additional fraud cases a larger review budget identifies.
- **[Reproducibility #5](https://github.com/jsibitoye/cc_fraud_detection/pull/5)** and **[prediction checks #6](https://github.com/jsibitoye/cc_fraud_detection/pull/6)** · Required every expected model and baseline in the report. Added checks for invalid predictions and incorrect ordering of unsigned values.

### Research center

**[Independent evaluation center #3](https://github.com/jsibitoye/jsibitoye/pull/3)** · Built [guided evaluations](https://jsibitoye-portfolio.onrender.com/research/) for Trail and Fraud Intelligence Lab, with research sources and a way to record independent findings.

## Early collaborations

- **SEMO** · Java progress display and interface work. [Output correction](https://github.com/BlankTyler/SEMO/pull/1), [progress bar](https://github.com/BlankTyler/SEMO/pull/2), [class moves](https://github.com/BlankTyler/SEMO/pull/3) and [follow-up](https://github.com/BlankTyler/SEMO/pull/4), [JFrame test](https://github.com/BlankTyler/SEMO/pull/5) and [GUI integration](https://github.com/BlankTyler/SEMO/pull/6). [Fork sync](https://github.com/jsibitoye/SEMO/pull/1)
- **[New-project-2](https://github.com/oyewaleoyebode/New-project-2/pull/1)** · An early HTML and JavaScript collaboration.

---

This index covers public work through December 15, 2026. [GitHub’s live history](https://github.com/search?q=author%3Ajsibitoye+is%3Apr+is%3Apublic&type=pullrequests) also includes proposals under review and changes closed without merging.
