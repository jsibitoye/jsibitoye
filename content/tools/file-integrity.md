---
layout: handbook
title: File integrity workbench
description: Check file and text hashes, verify a trusted checksum, find duplicate files and compare two files byte for byte. Free, with no uploads.
topic: File verification
category: Verification & forensics
weight: 5
---

## Verify a download

Use the algorithm and checksum published by the trusted software publisher. Choose the downloaded file, paste the expected checksum, and calculate. A match means the bytes produce that checksum; it does not independently establish that the publisher or file is trustworthy.

## Compare files

Choose two files to compare their exact bytes. The first difference is reported as a zero-based offset. Identical bytes do not establish provenance. The comparison reads small blocks rather than loading both entire files.

## Limits and privacy

SHA-256, SHA-384 and SHA-512 use the browser's native cryptographic implementation. Hash up to 20 files at once, 128 MiB each and 512 MiB total. Compare files up to 2 GiB each. Text is encoded as UTF-8, up to 200,000 characters. No input is sent to a server or saved by this tool. Copying a report places its file names and results on your clipboard.

For the algorithm definition, see [NIST FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final). For evidence timestamps, use the [forensic timestamp converter](/tools/timestamp/).
