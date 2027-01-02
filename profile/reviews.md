[← Profile](https://github.com/jsibitoye) · [Contributions](./contributions.md) · [Projects](./work.md) · [Live reviews](https://github.com/search?q=is%3Apr+is%3Apublic+reviewed-by%3Ajsibitoye+-author%3Ajsibitoye+-user%3Ajsibitoye&type=pullrequests)

# Open-source code reviews

I reviewed **217 pull requests across 106 public repositories**. For 97 of those reviews, authors documented changes to code, tests, schemas or documentation in response to my findings.

- **Microsoft SARIF Tools** — A major finding appeared as informational in the export. [I reproduced the mismatch](https://github.com/microsoft/sarif-tools/pull/119#pullrequestreview-6320366065) with a file that passed schema validation. [The author corrected the rule lookup and added regression tests.](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695)
- **CycloneDX** — [I showed that a proposed timestamp rule accepted February 29, 2023.](https://github.com/CycloneDX/specification/pull/1231#pullrequestreview-6321147163) The author restored calendar validation and [added two regression tests](https://github.com/CycloneDX/specification/pull/1231#issuecomment-7727792519) before the change merged.
- **NIST OSCAL** — [I demonstrated how a test runner could report success after an evaluation error.](https://github.com/usnistgov/OSCAL/pull/2298#issuecomment-7514275497) The [follow-up included my test case](https://github.com/usnistgov/OSCAL/pull/2298#issuecomment-7515921522). [I verified the correction across 36 CLI runs.](https://github.com/usnistgov/OSCAL/pull/2316#pullrequestreview-6243364112)

[Security tools](#security-tools) · [Standards and compliance](#standards-and-compliance) · [Software supply chain](#software-supply-chain) · [Detection and forensics](#detection-and-forensics) · [Monitoring and infrastructure](#monitoring-and-infrastructure)

Each project entry links to my review. **Author update** links to a change the author described. **Retest** opens my follow-up checks.

## Security tools

**Microsoft · SARIF Tools**

- [#119 · Rule identity and severity in Code Climate exports](https://github.com/microsoft/sarif-tools/pull/119#pullrequestreview-6320366065) · [Author update](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695)

**Microsoft · MSTICPy**

- [#982 · Building incident graphs with missing or empty alert lists](https://github.com/microsoft/msticpy/pull/982#pullrequestreview-6484365428) · [Author update](https://github.com/microsoft/msticpy/pull/982#issuecomment-8003658631) · [Merged fix](https://github.com/microsoft/msticpy/pull/982)

**Earlier review · MSTICPy #978** · The [author’s commit](https://github.com/microsoft/msticpy/commit/918335961e93c3caf828a0440d3f31dbd172cc96) credits my finding that the first point in a tree always scored zero. The [regression test](https://github.com/microsoft/msticpy/commit/74e56761807d1b65958a23dec23a3bcd7eaa0fcd) is still public. GitHub no longer lists the PR, so it is separate from the totals above.

**Anchore · Grype**

- [#3954 · Duplicate CVSS vectors and lost ratings](https://github.com/anchore/grype/pull/3954#pullrequestreview-6293200115) · [Retest](https://github.com/anchore/grype/pull/3954#pullrequestreview-6302881850)
- [#3876 · VEX applicability and restored findings](https://github.com/anchore/grype/pull/3876#pullrequestreview-6283320438)

**Anchore · Syft**

- [#5799 · Duplicate .NET packages when scanning from the publish directory](https://github.com/anchore/syft/pull/5799#pullrequestreview-6506783304) · [Author update](https://github.com/anchore/syft/pull/5799#issuecomment-8073291325) · [Retest](https://github.com/anchore/syft/pull/5799#issuecomment-8101080993)

**GUAC**

- [#3329 · Advisories for scoped npm packages and Go modules](https://github.com/guacsec/guac/pull/3329#pullrequestreview-6255302987) · [Author update](https://github.com/guacsec/guac/pull/3329#issuecomment-7574003858) · [Retest](https://github.com/guacsec/guac/pull/3329#pullrequestreview-6282413280)

**OpenSSF · OSV schema**

- [#686 · Release tags on static Git servers](https://github.com/ossf/osv-schema/pull/686#pullrequestreview-6316860157) · [Author update](https://github.com/ossf/osv-schema/pull/686#issuecomment-7664530645) · [Retest](https://github.com/ossf/osv-schema/pull/686#issuecomment-7665574718)
- [#673 · Git range limits in the schema and linter](https://github.com/ossf/osv-schema/pull/673#pullrequestreview-6360009573)

**OWASP · pytm**

- [#400 · Stored and transient data in a single flow](https://github.com/OWASP/pytm/pull/400#pullrequestreview-6245289635)

**PyCQA · Bandit**

- [#1451 · Archive extraction filter identification](https://github.com/PyCQA/bandit/pull/1451#pullrequestreview-6239040166)
- [#1411 · TLS checks on HTTP client methods](https://github.com/PyCQA/bandit/pull/1411#pullrequestreview-6255068469)

**PyPA · pip-audit**

- [#1147 · Fix selection across release branches](https://github.com/pypa/pip-audit/pull/1147#pullrequestreview-6293190918)

**Red Hat · CVSS**

- [#76 · CVSS 4.0 output across 230 JSON exports](https://github.com/RedHatProductSecurity/cvss/pull/76#pullrequestreview-6322008554)

## Standards and compliance

**NIST · OSCAL**

- [#2298 · Evaluation errors counted as passing tests](https://github.com/usnistgov/OSCAL/pull/2298#pullrequestreview-6237969832) · [Author update](https://github.com/usnistgov/OSCAL/pull/2298#issuecomment-7515921522)
- [#2316 · Verification of the revised constraint runner](https://github.com/usnistgov/OSCAL/pull/2316#pullrequestreview-6243364112)
- [#2300 · Added parameters during profile resolution](https://github.com/usnistgov/OSCAL/pull/2300#pullrequestreview-6356990633)
- [#2319 · Capability migration in XML and JSON](https://github.com/usnistgov/OSCAL/pull/2319#pullrequestreview-6362473586)

**OSCAL Compass · Compliance Trestle**

- [#2467 · Property placement against NIST’s reference resolver](https://github.com/oscal-compass/compliance-trestle/pull/2467#pullrequestreview-6316019684) · [Author update](https://github.com/oscal-compass/compliance-trestle/pull/2467#issuecomment-7662508415) · [Retest](https://github.com/oscal-compass/compliance-trestle/pull/2467#issuecomment-7663956484)
- [#2470 · Filtering controls with missing implementation status](https://github.com/oscal-compass/compliance-trestle/pull/2470#pullrequestreview-6364082765) · [Credited report](https://github.com/oscal-compass/compliance-trestle/issues/2512) · [Follow-up PR](https://github.com/oscal-compass/compliance-trestle/pull/2513)
- [#2513 · Preserving previous output when combined filters match no controls](https://github.com/oscal-compass/compliance-trestle/pull/2513#pullrequestreview-6516579628) · [Author update](https://github.com/oscal-compass/compliance-trestle/pull/2513#issuecomment-8205591917) · [Regression test](https://github.com/oscal-compass/compliance-trestle/commit/ce167e24c6600534a1063d25d5838997f193722b)

**CycloneDX · Specification**

- [#1231 · Impossible calendar dates in UTC timestamps](https://github.com/CycloneDX/specification/pull/1231#pullrequestreview-6321147163) · [Author update](https://github.com/CycloneDX/specification/pull/1231#issuecomment-7683327675)
- [#1246 · Custom task output validation](https://github.com/CycloneDX/specification/pull/1246#pullrequestreview-6336184164) · [Author update](https://github.com/CycloneDX/specification/pull/1246#issuecomment-7709744280)
- [#1193 · Conditional rules in behavior graphs](https://github.com/CycloneDX/specification/pull/1193#pullrequestreview-6322943946)

**CycloneDX · JavaScript**

- [#1540 · Preserving license text for unknown SPDX identifiers in JSON and XML](https://github.com/CycloneDX/cyclonedx-javascript-library/pull/1540#pullrequestreview-6506626069)

**CycloneDX · Go**

- [#323 · Repeated license properties during XML round trips](https://github.com/CycloneDX/cyclonedx-go/pull/323#pullrequestreview-6502696205)

**CloudEvents · Specification**

- [#1419 · OPC UA version numbers beyond the event attribute limit](https://github.com/cloudevents/spec/pull/1419#pullrequestreview-6451218937) · [Author update](https://github.com/cloudevents/spec/pull/1419#issuecomment-7950044705)
- [#1423 · Schema identifiers rewritten by JSON-LD prefix expansion](https://github.com/cloudevents/spec/pull/1423#pullrequestreview-6465513362)

**CloudEvents · Python SDK**

- [#336 · Distinguishing standard and URL-safe Base64 in binary extensions](https://github.com/cloudevents/sdk-python/pull/336#pullrequestreview-6472398953) · [Author update](https://github.com/cloudevents/sdk-python/pull/336#issuecomment-7988220564)

**JSON Schema · Test Suite**

- [#1364 · Minute carry when converting a half-hour time zone offset to UTC](https://github.com/json-schema-org/JSON-Schema-Test-Suite/pull/1364#pullrequestreview-6470676281)

**Pydantic**

- [#14577 · Keeping omitted fields out of JSON when a field name matches a discriminator alias](https://github.com/pydantic/pydantic/pull/14577#pullrequestreview-6582493390)

**Pydantic · Extra Types**

- [#547 · Strict-mode error codes for boolean timestamps in Python and JSON](https://github.com/pydantic/pydantic-extra-types/pull/547#pullrequestreview-6523877275)

**OCSF · Schema**

- [#1872 · When an attestation closes an event chain](https://github.com/ocsf/ocsf-schema/pull/1872#pullrequestreview-6370603450) · [Author update](https://github.com/ocsf/ocsf-schema/pull/1872#issuecomment-7779974526)
- [#1869 · Authorization decisions and their numeric IDs](https://github.com/ocsf/ocsf-schema/pull/1869#pullrequestreview-6370602320) · [Author update](https://github.com/ocsf/ocsf-schema/pull/1869#issuecomment-7779975780)
- [#1876 · AI agent fields and actor requirements in class 6005](https://github.com/ocsf/ocsf-schema/pull/1876#pullrequestreview-6452788576) · [Author reply](https://github.com/ocsf/ocsf-schema/pull/1876#issuecomment-8153442128)

**OCSF · Examples**

- [#117 · Distinguishing a DNS query flag from a truncated response](https://github.com/ocsf/examples/pull/117#pullrequestreview-6479679677) · [Author update](https://github.com/ocsf/examples/pull/117#issuecomment-7997337908)
- [#119 · Why two Zeek file IDs and one filename need a lookup in `files.log`](https://github.com/ocsf/examples/pull/119#pullrequestreview-6545583083) · [Author update](https://github.com/ocsf/examples/pull/119#issuecomment-8192190945) · [Examples and documentation](https://github.com/ocsf/examples/commit/7959c17fd34515d75ea1f69a9cb9996d70a788b6)
- [#125 · Session start times across a daylight saving transition](https://github.com/ocsf/examples/pull/125#pullrequestreview-6502170145) · [Author update](https://github.com/ocsf/examples/pull/125#issuecomment-8132061904) · [Revised guidance](https://github.com/ocsf/examples/commit/f2aab5321d740761754974469c333aee1a3e8d6c)

**CVE Program · CVE schema**

- [#477 · Reference tags in a sample of 6,647 CVE references](https://github.com/CVEProject/cve-schema/pull/477#pullrequestreview-6322007760)

**ICANN · Registry System Testing API**

- [#101 · Validation of nested RDAP base URLs](https://github.com/icann/rst-api-spec/pull/101#pullrequestreview-6402653218)
- [#97 · Missing request body for an IDN table update](https://github.com/icann/rst-api-spec/pull/97#pullrequestreview-6323894322) · [Follow-up issue](https://github.com/icann/rst-api-spec/issues/102) · [Author update](https://github.com/icann/rst-api-spec/pull/103)
- [#103 · Request bodies across nine API operations](https://github.com/icann/rst-api-spec/pull/103#pullrequestreview-6356873568)
- [#91 · Updating client IDs without supplying a due date](https://github.com/icann/rst-api-spec/pull/91#pullrequestreview-6451014808)
- [#79 · Conflicting registry data models in submitted test requests](https://github.com/icann/rst-api-spec/pull/79#pullrequestreview-6516611900)
- [#95 · How user management tags change generated Java and Python clients](https://github.com/icann/rst-api-spec/pull/95#pullrequestreview-6580990444)

**ICANN · Registry System Testing specifications**

- [#270 · Clarifying when an optional EPP client certificate triggers a connection error](https://github.com/icann/rst-test-specs/pull/270#pullrequestreview-6581022470)

**ICANN · RDAP**

- [#311 · Catching failed autonomous system number lookups in offline RDAP tests](https://github.com/icann/icann-rdap/pull/311#pullrequestreview-6581548956)

**SPDX · Python tools**

- [#925 · Repeated license terms in RDF round trips](https://github.com/spdx/tools-python/pull/925#pullrequestreview-6339208340) · [Author update](https://github.com/spdx/tools-python/pull/925#issuecomment-7714191661)
- [#927 · Distinguishing SPDX homepage markers from literal URLs in RDF](https://github.com/spdx/tools-python/pull/927#pullrequestreview-6517904622) · [Author update](https://github.com/spdx/tools-python/pull/927#issuecomment-8114110179) · [Regression test](https://github.com/spdx/tools-python/commit/e32ff32e206726caa0b9e0a04063af6318cf759c)

**SPDX · Go tools**

- [#333 · Empty package verification codes after two JSON round trips in SPDX 2.1–2.3](https://github.com/spdx/tools-golang/pull/333#pullrequestreview-6528998168)
- [#334 · Nested license alternatives in RDF across different read orders](https://github.com/spdx/tools-golang/pull/334#pullrequestreview-6488775867) · [Author update](https://github.com/spdx/tools-golang/pull/334#issuecomment-8014609333)
- [#336 · Keeping repeated annotations attached to the right packages and files](https://github.com/spdx/tools-golang/pull/336#pullrequestreview-6517614556)
- [#337 · Preserving external document IDs with plus signs across JSON and tag-value conversions](https://github.com/spdx/tools-golang/pull/337#pullrequestreview-6527194677) · [Author update](https://github.com/spdx/tools-golang/pull/337#issuecomment-8143419856) · [Round-trip tests](https://github.com/spdx/tools-golang/commit/4eaa2cb07f67fb2e11e77739026027c529083582)

**YANG models**

- [#1779 · Conflicting IEEE validation paths in overlapping pull requests](https://github.com/YangModels/yang/pull/1779#pullrequestreview-6402653587)
- [#1776 · Stale validation paths for IEEE 802.1X modules](https://github.com/YangModels/yang/pull/1776#pullrequestreview-6323183718) · [Author update](https://github.com/YangModels/yang/pull/1776#issuecomment-7785369645) · [Follow-up change](https://github.com/YangModels/yang/pull/1779/files)

## Software supply chain

**Protobom**

- [#525 · Preventing containment links from becoming circular dependencies](https://github.com/protobom/protobom/pull/525#pullrequestreview-6491858591) · [Author update](https://github.com/protobom/protobom/pull/525#issuecomment-8036024532)

**OpenSSF · Scorecard**

- [#5548 · Dry runs classified as publishing workflows](https://github.com/ossf/scorecard/pull/5548#pullrequestreview-6238475006) · [Author update](https://github.com/ossf/scorecard/pull/5548#issuecomment-7515130675) · [Retest](https://github.com/ossf/scorecard/pull/5548#pullrequestreview-6243305018)
- [#5535 · Dependency checks for jobs without OS labels](https://github.com/ossf/scorecard/pull/5535#pullrequestreview-6254383087) · [Author update](https://github.com/ossf/scorecard/pull/5535#issuecomment-7578697948) · [Retest](https://github.com/ossf/scorecard/pull/5535#pullrequestreview-6282473351)

**SPIFFE · Go**

- [#467 · Test cleanup after a connection deadline](https://github.com/spiffe/go-spiffe/pull/467#pullrequestreview-6238876003) · [Author update](https://github.com/spiffe/go-spiffe/pull/467#issuecomment-7514868620) · [Retest](https://github.com/spiffe/go-spiffe/pull/467#pullrequestreview-6243306365)

**in-toto**

- [#961 · Output buffered after process exit](https://github.com/in-toto/in-toto/pull/961#pullrequestreview-6243708475)

**Sigstore · Python**

- [#2000 · Matching signing identity and issuer as a pair](https://github.com/sigstore/sigstore-python/pull/2000#pullrequestreview-6243907145)

**Sigstore · Python fork by romilp619**

- [#1 · OIDC issuer encoding and error handling](https://github.com/romilp619/sigstore-python/pull/1#pullrequestreview-6238009447)

**The Update Framework · Go**

- [#851 · Exact integers in signed metadata](https://github.com/theupdateframework/go-tuf/pull/851#pullrequestreview-6293543008)
- [#850 · RSA signature and hash combinations](https://github.com/theupdateframework/go-tuf/pull/850#pullrequestreview-6293594221)
- [#848 · Windows filename limits in the target cache](https://github.com/theupdateframework/go-tuf/pull/848#pullrequestreview-6238713153)

**The Update Framework · Python**

- [#3063 · Connection reuse after interrupted downloads](https://github.com/theupdateframework/python-tuf/pull/3063#pullrequestreview-6245157010)

## Detection and forensics

**SigmaHQ · Detection rules**

- [#6870 · Distinguishing Kubernetes service account creation from token requests](https://github.com/SigmaHQ/sigma/pull/6870#pullrequestreview-6528991821) · [Author reply](https://github.com/SigmaHQ/sigma/pull/6870#issuecomment-8147442727)

**SigmaHQ · pySigma**

- [#698 · Case sensitivity across expanding modifiers](https://github.com/SigmaHQ/pySigma/pull/698#pullrequestreview-6373852325) · [Author update](https://github.com/SigmaHQ/pySigma/pull/698#issuecomment-7864956979)
- [#690 · Log source fields lost during a partial update](https://github.com/SigmaHQ/pySigma/pull/690#pullrequestreview-6339209722) · [Author update](https://github.com/SigmaHQ/pySigma/pull/690#issuecomment-7731302511)
- [#634 · Correlation rules with mixed IDs and names](https://github.com/SigmaHQ/pySigma/pull/634#pullrequestreview-6343542142) · [Author update](https://github.com/SigmaHQ/pySigma/pull/695)
- [#626 · Preserving large integer counters written with a decimal suffix](https://github.com/SigmaHQ/pySigma/pull/626#pullrequestreview-6468243260) · [Author update](https://github.com/SigmaHQ/pySigma/pull/626#issuecomment-7983329356) · [Merged fix](https://github.com/SigmaHQ/pySigma/commit/5b7a3d126e5cb543cd33a865528d0f76ec05a15d)
- [#702 · Preserving taxonomy strings and relationship order in YAML](https://github.com/SigmaHQ/pySigma/pull/702#pullrequestreview-6486989981) · [Author update](https://github.com/SigmaHQ/pySigma/pull/702#issuecomment-8013650415)
- [#704 · Grouping logons by user and workstation aliases](https://github.com/SigmaHQ/pySigma/pull/704#pullrequestreview-6443781238)
- [#705 · Nested conditions when exporting multi-field exclusions](https://github.com/SigmaHQ/pySigma/pull/705#pullrequestreview-6481541331)
- [#706 · Conflicting aliases for a rule referenced by both ID and name](https://github.com/SigmaHQ/pySigma/pull/706#pullrequestreview-6498413088) · [Author update](https://github.com/SigmaHQ/pySigma/pull/706#issuecomment-8039718040) · [Merged fix](https://github.com/SigmaHQ/pySigma/commit/bf427ea301c8b4caac10c3312fd14183b7bd5540)
- [#710 · Reporting field and condition errors together in one rule](https://github.com/SigmaHQ/pySigma/pull/710#pullrequestreview-6516723740) · [Author update](https://github.com/SigmaHQ/pySigma/pull/710#issuecomment-8115699101) · [Regression test](https://github.com/SigmaHQ/pySigma/commit/71ec2da4e4a46f242dce2520e68b62ede4ac07c6)
- [#720 · Preserving empty lists and null values when reloading YAML rules](https://github.com/SigmaHQ/pySigma/pull/720#pullrequestreview-6517578630) · [Author update](https://github.com/SigmaHQ/pySigma/pull/720#issuecomment-8109064610) · [Regression test](https://github.com/SigmaHQ/pySigma/commit/a4db0becd785b45ace9b9a978a47110afda8d465)
- [#723 · Preserving valid queries when one rule has an invalid attribute type](https://github.com/SigmaHQ/pySigma/pull/723#pullrequestreview-6521655171) · [Author update](https://github.com/SigmaHQ/pySigma/pull/723#issuecomment-8126910164) · [Regression test](https://github.com/SigmaHQ/pySigma/commit/540bea004ebbb21359cdefe503b7dc54f7e9499d) · [Merged via #743](https://github.com/SigmaHQ/pySigma/pull/743)
- [#721 · Grouping events by tenant and service across nested lists and flat fields](https://github.com/SigmaHQ/pySigma/pull/721#pullrequestreview-6527199968) · [Author update](https://github.com/SigmaHQ/pySigma/pull/721#issuecomment-8147737528) · [Regression test](https://github.com/SigmaHQ/pySigma/commit/28b7a94fdad43a28773da987197485341107c4bf)
- [#724 · Preserving case-sensitive matches when mapping and reloading rule values](https://github.com/SigmaHQ/pySigma/pull/724#pullrequestreview-6530945101)
- [#732 · Keeping the code filter active when matching hours across midnight](https://github.com/SigmaHQ/pySigma/pull/732#pullrequestreview-6527186598)
- [#745 · Preventing repeated rules from changing shared selection data after a reset](https://github.com/SigmaHQ/pySigma/pull/745#pullrequestreview-6540049959)
- [#747 · Case-sensitive matching after placeholder expansion and regular expression conversion](https://github.com/SigmaHQ/pySigma/pull/747#pullrequestreview-6541521309) · [Author reply](https://github.com/SigmaHQ/pySigma/pull/747#issuecomment-8178157899) · [Author update](https://github.com/SigmaHQ/pySigma/pull/766) · [Regression test](https://github.com/SigmaHQ/pySigma/commit/e58ef4d57188fc13d9e4ae17ffa5e691815fdd5b)
- [#749 · Avoiding repeated JSON decoding for rules that do not use keywords](https://github.com/SigmaHQ/pySigma/pull/749#pullrequestreview-6580993178) · [Author update](https://github.com/SigmaHQ/pySigma/pull/749#issuecomment-8279022993) · [Lookup table](https://github.com/SigmaHQ/pySigma/commit/53575e0de1dafa048a948da11bff4e1e8c4855b3)
- [#753 · Rounding errors when converting large decimal strings to integer byte counts](https://github.com/SigmaHQ/pySigma/pull/753#pullrequestreview-6581550856) · [Author update](https://github.com/SigmaHQ/pySigma/pull/753#issuecomment-8283232446) · [Fix and regression tests](https://github.com/SigmaHQ/pySigma/commit/5fda2a5650e6fb5af61cf6d767600c7353c17539)

**SigmaHQ · Elasticsearch**

- [#313 · Zeek field mappings in Lucene, EQL and ES|QL](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/313#pullrequestreview-6365610732) · [Follow-up issue](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/issues/314) · [Merged follow-up](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/319)
- [#296 · Threat metadata on rules that generate multiple queries](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/296#pullrequestreview-6367635577)
- [#319 · Timestamp comparisons in date and keyword fields](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/319#pullrequestreview-6451310887) · [Author reply](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/319#issuecomment-8090242824)
- [#320 · Preserving index exclusion order in ElastAlert queries](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/320#pullrequestreview-6496474505) · [Author update](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/320#issuecomment-8034048254)
- [#322 · Converting Boolean values in mixed Windows Signed lists for Elasticsearch](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/322#pullrequestreview-6537313002) · [Author update](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/322#issuecomment-8167136297) · [Fix and regression tests](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/commit/f88baff25b81fd5f5f31fb727d700885eb08db21)
- [#323 · Preserving an explicit PowerShell channel filter when expanding log sources](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/323#pullrequestreview-6580995548)

**SigmaHQ · OpenSearch**

- [#115 · Temporary field names that collide with correlation rule fields](https://github.com/SigmaHQ/pySigma-backend-opensearch/pull/115#pullrequestreview-6404419241)
- [#117 · Overlapping field aliases in correlation rules](https://github.com/SigmaHQ/pySigma-backend-opensearch/pull/117#pullrequestreview-6353671698)
- [#116 · A two-of-three correlation requiring all three rules](https://github.com/SigmaHQ/pySigma-backend-opensearch/pull/116#pullrequestreview-6502216987)

**SigmaHQ · Athena**

- [#21 · Numeric and mixed event IDs in SQL comparisons](https://github.com/SigmaHQ/pySigma-backend-athena/pull/21#pullrequestreview-6502708582) · [Follow-up PR](https://github.com/SigmaHQ/pySigma-backend-athena/pull/28) · [Merged change](https://github.com/SigmaHQ/pySigma-backend-athena/commit/63974c96c61d349e9f3e46c2d247f38c18624989)
- [#26 · DNS and network queries on typed data with missing fields](https://github.com/SigmaHQ/pySigma-backend-athena/pull/26#pullrequestreview-6502732435) · [Author reply](https://github.com/SigmaHQ/pySigma-backend-athena/pull/26#issuecomment-8203469774)

**SigmaHQ · OCSF pipeline**

- [#53 · Contradictory presence and absence checks for DNS transaction IDs](https://github.com/SigmaHQ/pySigma-pipeline-ocsf/pull/53#pullrequestreview-6500063972) · [Author update](https://github.com/SigmaHQ/pySigma-pipeline-ocsf/pull/53#issuecomment-8132061629) · [Code and tests](https://github.com/SigmaHQ/pySigma-pipeline-ocsf/commit/579b4ad2de8303c80294e446b062add6f06883d2)
- [#54 · Distinguishing successful and failed Windows logons without a category](https://github.com/SigmaHQ/pySigma-pipeline-ocsf/pull/54#pullrequestreview-6465065645)

**OpenSearch · Python client**

- [#1125 · Serializing timestamps in zero-dimensional NumPy arrays](https://github.com/opensearch-project/opensearch-py/pull/1125#pullrequestreview-6446620034) · [Author update](https://github.com/opensearch-project/opensearch-py/pull/1125#issuecomment-8090679365) · [Implementation](https://github.com/opensearch-project/opensearch-py/commit/69ba03973ca1ac7cc5720bfe504ba7624e653f9f)
- [#1132 · Keeping documents paired with the right errors when bulk retries mix deletes and updates](https://github.com/opensearch-project/opensearch-py/pull/1132#pullrequestreview-6540052552) · [Author update](https://github.com/opensearch-project/opensearch-py/pull/1132#issuecomment-8179245283) · [Regression test](https://github.com/opensearch-project/opensearch-py/commit/fc4d6892513c9bc6f53849baea476688676c805f)

**OpenSearch · Security Analytics**

- [#1877 · Matching search results to the right rules after a failed query](https://github.com/opensearch-project/security-analytics/pull/1877#pullrequestreview-6424135728) · [Author update](https://github.com/opensearch-project/security-analytics/pull/1877#issuecomment-7909548074)

**SigmaHQ · Sigma specification**

- [#225 · Splunk field selection after a schema rename](https://github.com/SigmaHQ/sigma-specification/pull/225#pullrequestreview-6322153894)
- [#217 · EVTX test settings that the runner ignores](https://github.com/SigmaHQ/sigma-specification/pull/217#pullrequestreview-6350363529)

**ElastAlert 2**

- [#1790 · A mapping error blocking audit writes for unrelated chats](https://github.com/jertel/elastalert2/pull/1790#pullrequestreview-6440516027) · [Author update](https://github.com/jertel/elastalert2/pull/1790#issuecomment-8003440715)
- [#1796 · Array indexes applied to strings in alert templates](https://github.com/jertel/elastalert2/pull/1796#pullrequestreview-6472392551) · [Author update](https://github.com/jertel/elastalert2/pull/1796#issuecomment-7978099188)

**Elastic · Integrations**

- [#23035 · Unread indicators after a TAXII feed restart](https://github.com/elastic/integrations/pull/23035#pullrequestreview-6373626457) · [Author update](https://github.com/elastic/integrations/pull/23035#issuecomment-8035957724)

**MITRE ATT&CK · Python**

- [#253 · Partial CSV exports and blank rows when redirecting output on Windows](https://github.com/mitre-attack/mitreattack-python/pull/253#pullrequestreview-6535302007)

**OpenCTI · CPE**

- [#9178 · Changes to software IDs when reimporting CPE names with escaped colons](https://github.com/OpenCTI-Platform/connectors/pull/9178#pullrequestreview-6533203576)

**OpenCTI · MITRE ATT&CK**

- [#9103 · ATT&CK detection links to techniques missing from the imported bundle](https://github.com/OpenCTI-Platform/connectors/pull/9103#pullrequestreview-6523891478) · [Author update](https://github.com/OpenCTI-Platform/connectors/pull/9103#issuecomment-8179896203) · [Fix and regression test](https://github.com/OpenCTI-Platform/connectors/commit/fb004213f21fb9f1e7de8c31de3c8980bd32a9c3)

**OpenCTI · Recorded Future**

- [#9044 · Alert checkpoints advancing after an unexpected empty page](https://github.com/OpenCTI-Platform/connectors/pull/9044#pullrequestreview-6438140354) · [Author reply](https://github.com/OpenCTI-Platform/connectors/pull/9044#issuecomment-7944614260)

**DFIR-IRIS · Backend**

- [#7 · Backup and restore compatibility with PostgreSQL 17 and 18](https://github.com/dfir-iris/iris-backend/pull/7#pullrequestreview-6431004558)
- [#15 · Alert sources with overlapping names and the same reference](https://github.com/dfir-iris/iris-backend/pull/15#pullrequestreview-6429901789)
- [#18 · Grouping alerts by asset name and IP address](https://github.com/dfir-iris/iris-backend/pull/18#pullrequestreview-6367701734) · [Author update](https://github.com/dfir-iris/iris-backend/pull/18#issuecomment-7765581035)

**IntelOwl**

- [#4261 · Repeated parsing of Spamhaus IP ranges](https://github.com/intelowlproject/IntelOwl/pull/4261#pullrequestreview-6421366938) · [Author update](https://github.com/intelowlproject/IntelOwl/pull/4261#issuecomment-7862140584) · [Implementation](https://github.com/intelowlproject/IntelOwl/commit/c7024fd074e1b1788b4cfd1270aade54965bd1bd)

**IntelMQ**

- [#2733 · Removing nested fields from event records](https://github.com/certtools/intelmq/pull/2733#pullrequestreview-6370601421)
- [#2729 · Large autonomous system numbers in PostgreSQL](https://github.com/certtools/intelmq/pull/2729#pullrequestreview-6308045365)

**MISP · Object templates**

- [#571 · Software inventory records without a BOM identifier](https://github.com/MISP/misp-objects/pull/571#pullrequestreview-6318791690)

**MISP · STIX**

- [#154 · Keeping the latest STIX relationship revision in galaxy notes](https://github.com/MISP/misp-stix/pull/154#pullrequestreview-6500020652)
- [#151 · Keeping each actor’s links to shared tools exactly once during STIX imports](https://github.com/MISP/misp-stix/pull/151#pullrequestreview-6523890473)

**MISP · PyMISP**

- [#1304 · Date filters across client time zones](https://github.com/MISP/PyMISP/pull/1304#pullrequestreview-6321140797)

**OASIS · STIX Python**

- [#644 · Nested selectors for granular markings](https://github.com/oasis-open/cti-python-stix2/pull/644#pullrequestreview-6238690233)

**OASIS · STIX validator**

- [#267 · Interaction between disabled checks and rule groups](https://github.com/oasis-open/cti-stix-validator/pull/267#pullrequestreview-6341711964)

**Google · Cloud Forensics Utils**

- [#565 · Checking free space in the actual download directory](https://github.com/google/cloud-forensics-utils/pull/565#pullrequestreview-6443753805)

**Google · Timesketch**

- [#3927 · Two workers requesting analysis for the same timeline despite a row lock](https://github.com/google/timesketch/pull/3927#pullrequestreview-6446752074) · [Author reply](https://github.com/google/timesketch/pull/3927#issuecomment-8224989209) · [Credited report](https://github.com/google/timesketch/issues/3970#issuecomment-8224988585)

**Dissect · FAT**

- [#52 · Short filename fallback when a long filename fails its checksum](https://github.com/fox-it/dissect.fat/pull/52#pullrequestreview-6433600696) · [Author reply](https://github.com/fox-it/dissect.fat/pull/52#issuecomment-7991177571)

**Dissect · NTFS**

- [#72 · Named data streams near the end of an NTFS file record](https://github.com/fox-it/dissect.ntfs/pull/72#pullrequestreview-6431889833)

**Dissect · Target**

- [#1999 · Missing registry values and Windows 7 USB timestamps](https://github.com/fox-it/dissect.target/pull/1999#pullrequestreview-6404419011) · [Author update](https://github.com/fox-it/dissect.target/pull/1999#issuecomment-7873406720)
- [#2017 · Amcache installation dates and MSI package codes](https://github.com/fox-it/dissect.target/pull/2017#pullrequestreview-6416204747)
- [#1973 · Recovering rotated authentication logs after a parsing error](https://github.com/fox-it/dissect.target/pull/1973#pullrequestreview-6443755687)
- [#2036 · Preserving nonbreaking spaces in IIS log paths without shifting later fields](https://github.com/fox-it/dissect.target/pull/2036#pullrequestreview-6528995036)
- [#2037 · Finding mounted files while preserving virtual files with the same name](https://github.com/fox-it/dissect.target/pull/2037#pullrequestreview-6523073483) · [Author update](https://github.com/fox-it/dissect.target/pull/2037#issuecomment-8268885970) · [Regression test](https://github.com/fox-it/dissect.target/commit/e7f09c2f2e5f9ec5b963adfb3b661e09a5164c17)

**Forensic Artifacts**

- [#703 · Missing recursive wildcard warnings for Linux paths in cross-platform definitions](https://github.com/ForensicArtifacts/artifacts/pull/703#pullrequestreview-6535295779) · [Author update](https://github.com/ForensicArtifacts/artifacts/pull/703#issuecomment-8169645363) · [Fix and regression tests](https://github.com/ForensicArtifacts/artifacts/commit/99f7575d852615a2ada1bbe0341b8d4db9da9808)
- [#704 · Missing SQLite write-ahead logs in roaming Firefox profiles](https://github.com/ForensicArtifacts/artifacts/pull/704#pullrequestreview-6521598342) · [Author update](https://github.com/ForensicArtifacts/artifacts/pull/704#issuecomment-8122984203) · [Validator check moved to](https://github.com/ForensicArtifacts/artifacts/pull/704#issuecomment-8123750258) [follow-up #705](https://github.com/ForensicArtifacts/artifacts/pull/705) · [Merged Firefox paths](https://github.com/ForensicArtifacts/artifacts/commit/5b46193fe9081ac9874afe825b8e725291f855b9)

**Yamato Security · Hayabusa EVTX**

- [#117 · Keeping XML attributes with the correct value when sibling elements share a name](https://github.com/Yamato-Security/hayabusa-evtx/pull/117#pullrequestreview-6586355500) · [Author update](https://github.com/Yamato-Security/hayabusa-evtx/pull/117#issuecomment-8299866879) · [Fix and regression test](https://github.com/Yamato-Security/hayabusa-evtx/commit/5c78450f3aadc66568b8ab1246b7c05de386e056)

**Plaso**

- [#5555 · Duplicate paths and dates in trash metadata](https://github.com/log2timeline/plaso/pull/5555#pullrequestreview-6336185576) · [Author update](https://github.com/log2timeline/plaso/pull/5555#issuecomment-8048050275)
- [#5516 · Event ordering during the repeated hour](https://github.com/log2timeline/plaso/pull/5516#pullrequestreview-6343526790) · [Author reply](https://github.com/log2timeline/plaso/pull/5516#issuecomment-8048053331)
- [#5508 · Inclusive start and end dates in file filters](https://github.com/log2timeline/plaso/pull/5508#pullrequestreview-6476129215) · [Author update](https://github.com/log2timeline/plaso/pull/5508#issuecomment-8048048270) · [Merged wording and tests](https://github.com/log2timeline/plaso/commit/ed78e1e2e8f01010fe1015a2a61ce0e2048dc67b)
- [#5618 · Event ordering across the repeated hour in dynamic exports](https://github.com/log2timeline/plaso/pull/5618#pullrequestreview-6490222416) · [Author update](https://github.com/log2timeline/plaso/pull/5618#issuecomment-8041981774) · [Closed in favor of](https://github.com/log2timeline/plaso/pull/5618#issuecomment-8115288432) [#5642](https://github.com/log2timeline/plaso/pull/5642)
- [#5596 · Preserving YARN caller signatures without carrying them into the next audit record](https://github.com/log2timeline/plaso/pull/5596#pullrequestreview-6543552141) · [Author update](https://github.com/log2timeline/plaso/pull/5596#issuecomment-8209567270) · [Regression test](https://github.com/log2timeline/plaso/commit/8aec08941a471d8a80deb07355199696542785b1)
- [#5605 · NGINX error log events lost during export when timestamps fail to serialize](https://github.com/log2timeline/plaso/pull/5605#pullrequestreview-6580997954)

## Monitoring and infrastructure

**Apache · Otava**

- [#229 · Handling null metrics at SQL import window boundaries](https://github.com/apache/otava/pull/229#pullrequestreview-6523876267) · [Author reply](https://github.com/apache/otava/pull/229#issuecomment-8131068187)

**AWS Lambda Powertools · Python**

- [#8903 · Metric timestamps carried into the next invocation after a flush](https://github.com/aws-powertools/powertools-lambda-python/pull/8903#pullrequestreview-6418598603)
- [#8956 · Closing trace segments when an async iterator stops early](https://github.com/aws-powertools/powertools-lambda-python/pull/8956#pullrequestreview-6479680720)
- [#8957 · Concurrent calls during a failed circuit breaker election](https://github.com/aws-powertools/powertools-lambda-python/pull/8957#pullrequestreview-6484406576)

**Azure CLI**

- [#34588 · Checking namespace and metadata flags independently in Azure Monitor requests](https://github.com/Azure/azure-cli/pull/34588#pullrequestreview-6517908887)

**Boto · S3 Transfer**

- [#446 · Duplicate bytes after retries on a non-seekable download stream](https://github.com/boto/s3transfer/pull/446#pullrequestreview-6528983095)
- [#449 · Concurrent range downloads stalling when the request queue fills](https://github.com/boto/s3transfer/pull/449#pullrequestreview-6528986432)
- [#454 · Which transfer error surfaces at shutdown when requests finish out of order](https://github.com/boto/s3transfer/pull/454#pullrequestreview-6530952948)

**Coroot**

- [#1099 · Alert timing after a missing PostgreSQL report](https://github.com/coroot/coroot/pull/1099#pullrequestreview-6488759823)

**Datadog · Python client**

- [#1033 · Timestamped and ordinary counts sharing a metric name](https://github.com/DataDog/datadogpy/pull/1033#pullrequestreview-6473994230) · [Author update](https://github.com/DataDog/datadogpy/pull/1033#issuecomment-7987319638)

**Datadog · Serverless Functions**

- [#1302 · Skipped and failed logs in the forwarded log count](https://github.com/DataDog/datadog-serverless-functions/pull/1302#pullrequestreview-6481510767) · [Author reply](https://github.com/DataDog/datadog-serverless-functions/pull/1302#issuecomment-7997774659) · [My follow-up PR](https://github.com/DataDog/datadog-serverless-functions/pull/1303)

**Django Simple History**

- [#1664 · Duplicate history records exactly at the cleanup cutoff](https://github.com/django-commons/django-simple-history/pull/1664#pullrequestreview-6465066823)

**Evidently**

- [#1970 · How reusing a reference sample can make false alarms cluster across batches](https://github.com/evidentlyai/evidently/pull/1970#pullrequestreview-6581000188)

**Fluent Bit**

- [#12890 · Testing nanosecond ordering when recovering stored chunks](https://github.com/fluent/fluent-bit/pull/12890#pullrequestreview-6440410985)

**Google Cloud · GCE Rescue**

- [#355 · Distinguishing a disk mount timeout from a confirmed mount in JSON output](https://github.com/GoogleCloudPlatform/gce-rescue/pull/355#pullrequestreview-6523875160) · [Author reply](https://github.com/GoogleCloudPlatform/gce-rescue/pull/355#issuecomment-8131059937) · [Maintainer credit](https://github.com/GoogleCloudPlatform/gce-rescue/pull/355#issuecomment-8143975500) · [Request in #357](https://github.com/GoogleCloudPlatform/gce-rescue/pull/357#issuecomment-8143976080) · [Author update](https://github.com/GoogleCloudPlatform/gce-rescue/pull/357#issuecomment-8253521960) · [Merged change](https://github.com/GoogleCloudPlatform/gce-rescue/pull/357)

**Google Cloud · Python**

- [#19151 · Reusing a multi-stream downloader after a batch timeout](https://github.com/googleapis/google-cloud-python/pull/19151#pullrequestreview-6517911250)
- [#19726 · Skipped bytes when retrying a raw gzip download from Cloud Storage](https://github.com/googleapis/google-cloud-python/pull/19726#pullrequestreview-6537318750)
- [#19735 · Preserving distinct UTC timestamps when the local hour repeats](https://github.com/googleapis/google-cloud-python/pull/19735#pullrequestreview-6523882238) · [Author update](https://github.com/googleapis/google-cloud-python/pull/19735#issuecomment-8141956891) · [Regression test](https://github.com/googleapis/google-cloud-python/commit/2e041dc77aa2f1d050d9723ebc730e66935f646b)

**Grafana · Alerting**

- [#800 · Resolving and reopening Jira alerts without creating duplicate issues](https://github.com/grafana/alerting/pull/800#pullrequestreview-6434647014)
- [#810 · Retrying Jira transitions after a successful issue update](https://github.com/grafana/alerting/pull/810#pullrequestreview-6452813833) · [Author update](https://github.com/grafana/alerting/pull/810#issuecomment-7944610958)

**Grafana · MCP server**

- [#1999 · Distinguishing a failed page request from the end of an OnCall alert list](https://github.com/grafana/mcp-grafana/pull/1999#pullrequestreview-6523077046) · [Author update](https://github.com/grafana/mcp-grafana/pull/1999#issuecomment-8142694671) · [Regression test](https://github.com/grafana/mcp-grafana/commit/9b9263f9a0a49561fbe2df294a07da1661853bfd)

**Helm**

- [#33200 · Preserving earlier assignments when a later value fails to parse](https://github.com/helm/helm/pull/33200#pullrequestreview-6517856961) · [Author clarification](https://github.com/helm/helm/pull/33200#issuecomment-8106269616)

**Keep**

- [#7041 · Zabbix suppression messages that include a duration](https://github.com/keephq/keep/pull/7041#pullrequestreview-6443556286) · [Author update](https://github.com/keephq/keep/pull/7041#issuecomment-7918564790)

**Pandera**

- [#2892 · Applying defaults before missing values become true in Boolean columns matched by regex](https://github.com/unionai-oss/pandera/pull/2892#pullrequestreview-6581553867) · [Author update](https://github.com/unionai-oss/pandera/pull/2892#issuecomment-8280025043) · [Fix and regression tests](https://github.com/unionai-oss/pandera/commit/ec3f9825505658697cca11c476f72845b8330dfb)

**Prometheus**

- [#20890 · Histogram bucket assignment for out-of-order and NaN exemplars](https://github.com/prometheus/prometheus/pull/20890#pullrequestreview-6402802792)
- [#20233 · Time picker behavior when clocks roll back](https://github.com/prometheus/prometheus/pull/20233#pullrequestreview-6323949481)
- [#21021 · Stale series after consecutive reloads of duplicate alert rules](https://github.com/prometheus/prometheus/pull/21021#pullrequestreview-6506744707) · [Closed as a duplicate](https://github.com/prometheus/prometheus/pull/21021#issuecomment-8186031151) of [#20383](https://github.com/prometheus/prometheus/pull/20383)

**Prometheus · Alertmanager**

- [#5868 · Receiver names in webhooks and dashboard links](https://github.com/prometheus/alertmanager/pull/5868#pullrequestreview-6370737706) · [Author update](https://github.com/prometheus/alertmanager/pull/5868#issuecomment-8282474940) · [Regression test](https://github.com/prometheus/alertmanager/commit/8e3926b6efb917eb3fd5cbaa174f7bf1d0c96868)
- [#5866 · Literal and templated OpsGenie responder types](https://github.com/prometheus/alertmanager/pull/5866#pullrequestreview-6370600593) · [Author update](https://github.com/prometheus/alertmanager/pull/5866#issuecomment-7770165535)
- [#5775 · Webhook cancellation and dropped events](https://github.com/prometheus/alertmanager/pull/5775#pullrequestreview-6343428098)
- [#5813 · Duplicate mute intervals in incident timelines](https://github.com/prometheus/alertmanager/pull/5813#pullrequestreview-6446662840) · [Author reply](https://github.com/prometheus/alertmanager/pull/5813#issuecomment-8061643573)
- [#5879 · Receiver names in recorded alert inhibition events](https://github.com/prometheus/alertmanager/pull/5879#pullrequestreview-6476128517) · [Author update](https://github.com/prometheus/alertmanager/pull/5879#issuecomment-7987251950)

**Prometheus · Python client**

- [#1307 · Histogram timestamps across OpenMetrics label groups](https://github.com/prometheus/client_python/pull/1307#pullrequestreview-6429887408)
- [#1300 · Worker IDs with underscores in multiprocess gauges](https://github.com/prometheus/client_python/pull/1300#pullrequestreview-6422119793) · [Author update](https://github.com/prometheus/client_python/pull/1300#pullrequestreview-6472398193) · [Follow-up review](https://github.com/prometheus/client_python/pull/1300#issuecomment-8105338728)
- [#1266 · Timestamp ordering at nanosecond precision](https://github.com/prometheus/client_python/pull/1266#pullrequestreview-6322155617) · [Author update](https://github.com/prometheus/client_python/pull/1266#issuecomment-7680316403) · [Retest](https://github.com/prometheus/client_python/pull/1266#pullrequestreview-6322212610)
- [#1280 · Metric context in histogram exceptions](https://github.com/prometheus/client_python/pull/1280#pullrequestreview-6332592313) · [Author update](https://github.com/prometheus/client_python/pull/1280#issuecomment-7703283174)
- [#1265 · Path objects in multiprocess metrics collection](https://github.com/prometheus/client_python/pull/1265#pullrequestreview-6339207286) · [Author update](https://github.com/prometheus/client_python/pull/1265#issuecomment-7773757272)
- [#1308 · Exemplar labels changing the parsed histogram count](https://github.com/prometheus/client_python/pull/1308#pullrequestreview-6486982453) · [Author update](https://github.com/prometheus/client_python/pull/1308#issuecomment-8028728531)
- [#1320 · Missing separators after labels in OpenMetrics native histograms](https://github.com/prometheus/client_python/pull/1320#pullrequestreview-6533207249) · [Author update](https://github.com/prometheus/client_python/pull/1320#issuecomment-8166560995) · [Fix and regression tests](https://github.com/prometheus/client_python/commit/d21fc9e5948cdc168c7353dbe6cbb698e3f0b91c)
- [#1321 · Keeping histogram sums and counts consistent when bucket bounds change](https://github.com/prometheus/client_python/pull/1321#pullrequestreview-6527177349) · [Author update](https://github.com/prometheus/client_python/pull/1321#issuecomment-8158515231) · [Regression test](https://github.com/prometheus/client_python/commit/074a614638a58b43ec878601cceded99fbd2b5d8)
- [#1322 · Millisecond truncation at nanosecond boundaries in text exports](https://github.com/prometheus/client_python/pull/1322#pullrequestreview-6527252175)
- [#1325 · Checking the OpenMetrics response body when the 2.0 writer is disabled](https://github.com/prometheus/client_python/pull/1325#pullrequestreview-6541529354) · [Author update](https://github.com/prometheus/client_python/pull/1325#issuecomment-8192246981) · [Regression test](https://github.com/prometheus/client_python/commit/aeab46461c53d11b9d7c640e303cf5b5cb9ab070)
- [#1328 · Consistent quoting of dotted metric names with and without labels](https://github.com/prometheus/client_python/pull/1328#pullrequestreview-6545588720)
- [#1336 · Reusing escaped label names during collision checks and text export](https://github.com/prometheus/client_python/pull/1336#pullrequestreview-6582451377)

**Prometheus · Common**

- [#1058 · Alert ordering when timestamps tie](https://github.com/prometheus/common/pull/1058#pullrequestreview-6418599587)
- [#1075 · Exemplar label names after OpenMetrics encoding and decoding](https://github.com/prometheus/common/pull/1075#pullrequestreview-6418600553) · [Author reply](https://github.com/prometheus/common/pull/1075#issuecomment-8124297689) · [Regression test](https://github.com/prometheus/common/commit/4c0332496e2e6a7557e856d40e70a7fafeb313c7)

**Prometheus · Node Exporter**

- [#3952 · Collector flags required for systemd alerts](https://github.com/prometheus/node_exporter/pull/3952#pullrequestreview-6353672618)

**Prometheus · OTLP translator**

- [#100 · Counter names and OpenMetrics migration](https://github.com/prometheus/otlptranslator/pull/100#pullrequestreview-6365610710) · [Author update](https://github.com/prometheus/otlptranslator/pull/100#issuecomment-7863680265) · [Retest](https://github.com/prometheus/otlptranslator/pull/100#pullrequestreview-6481509683)
- [#93 · Unit renaming and existing alert queries](https://github.com/prometheus/otlptranslator/pull/93#pullrequestreview-6336186932)

**Prometheus Community · JSON Exporter**

- [#455 · Numeric IDs, null labels and missing readings](https://github.com/prometheus-community/json_exporter/pull/455#pullrequestreview-6322923068) · [Author update](https://github.com/prometheus-community/json_exporter/pull/455#issuecomment-7701352966) · [Follow-up review](https://github.com/prometheus-community/json_exporter/pull/455#issuecomment-8105687420)
- [#498 · Distinguishing JSON null from the string “null”](https://github.com/prometheus-community/json_exporter/pull/498#pullrequestreview-6491862247) · [Author update](https://github.com/prometheus-community/json_exporter/pull/498#issuecomment-8032385957)

**Prometheus Community · PostgreSQL Exporter**

- [#1502 · Distinguishing long-running transaction alerts from different servers](https://github.com/prometheus-community/postgres_exporter/pull/1502#pullrequestreview-6421357616)
- [#1519 · PostgreSQL 18 autovacuum limits in overdue vacuum alerts](https://github.com/prometheus-community/postgres_exporter/pull/1519#pullrequestreview-6500021168) · [Author reply](https://github.com/prometheus-community/postgres_exporter/pull/1519#issuecomment-8048306005)

**Prometheus Community · rsyslog Exporter**

- [#29 · Percentile records overwriting action counters](https://github.com/prometheus-community/rsyslog_exporter/pull/29#pullrequestreview-6345224358) · [Author update](https://github.com/prometheus-community/rsyslog_exporter/pull/29#issuecomment-7726910055)

**Prometheus · StatsD Exporter**

- [#768 · Set gauges expiring before the first flush](https://github.com/prometheus/statsd_exporter/pull/768#pullrequestreview-6454582517) · [Author update](https://github.com/prometheus/statsd_exporter/pull/768#issuecomment-7976190112)

**Prometheus Community · smartctl Exporter**

- [#412 · A failing drive status returned alongside a log read error](https://github.com/prometheus-community/smartctl_exporter/pull/412#pullrequestreview-6490222979) · [Author update](https://github.com/prometheus-community/smartctl_exporter/pull/412#issuecomment-8033624866)

**Prometheus Community · Yet Another CloudWatch Exporter**

- [#1966 · Missing CloudWatch samples and alerts that depend on an absent series](https://github.com/prometheus-community/yet-another-cloudwatch-exporter/pull/1966#pullrequestreview-6468320363)

**Prometheus Community · Pyrra**

- [#2091 · Label filters lost when listing different objective types together](https://github.com/prometheus-community/pyrra/pull/2091#pullrequestreview-6496471743)

**Thanos**

- [#9209 · Distinguishing a metric header without a sample from a zero value](https://github.com/thanos-io/thanos/pull/9209#pullrequestreview-6487104497)

**DNSControl**

- [#5212 · Missing DNS glue warnings and ignore rules](https://github.com/DNSControl/dnscontrol/pull/5212#pullrequestreview-6347347504)

**Gatus**

- [#1929 · Testing when a suite timeout stops the remaining checks](https://github.com/TwiN/gatus/pull/1929#pullrequestreview-6420446431) · [Author reply](https://github.com/TwiN/gatus/pull/1929#issuecomment-8149599495)
- [#1973 · Certificate expiry calculations on slow responses](https://github.com/TwiN/gatus/pull/1973#pullrequestreview-6350364613) · [Author update](https://github.com/TwiN/gatus/pull/1973#issuecomment-7762290677)
- [#1791 · Alert counters after maintenance and reload](https://github.com/TwiN/gatus/pull/1791#pullrequestreview-6364059585) · [Author update](https://github.com/TwiN/gatus/pull/1791#issuecomment-7762336428)
- [#1718 · A new heartbeat arriving before the startup timer expires](https://github.com/TwiN/gatus/pull/1718#pullrequestreview-6470704880)
- [#1914 · False alerts when a skipped step resumes](https://github.com/TwiN/gatus/pull/1914#pullrequestreview-6465509750) · [Author update](https://github.com/TwiN/gatus/pull/1914#issuecomment-7965227865)

**Backrest**

- [#1521 · Invalid end hours in backup schedules with large cron steps](https://github.com/garethgeorge/backrest/pull/1521#pullrequestreview-6440354278) · [Author update](https://github.com/garethgeorge/backrest/pull/1521#issuecomment-7935674872)
- [#1503 · Queued backup retries replaced during a schedule reset](https://github.com/garethgeorge/backrest/pull/1503#pullrequestreview-6516705339) · [Author update](https://github.com/garethgeorge/backrest/pull/1503#issuecomment-8158154453) · [Fix and regression test](https://github.com/garethgeorge/backrest/commit/f00194f53c9278a6b0d6507e83e9eb2b1ce984c8)

**Duplicati**

- [#8450 · Resetting reported transfer speed after a partial rewind](https://github.com/duplicati/duplicati/pull/8450#pullrequestreview-6451218229) · [Author update](https://github.com/duplicati/duplicati/pull/8450#issuecomment-7933741674)
- [#8486 · Misleading read totals after rewinding a stream](https://github.com/duplicati/duplicati/pull/8486#pullrequestreview-6465210964)

**K8up**

- [#1328 · Distinguishing snapshot listing failures from empty results](https://github.com/k8up-io/k8up/pull/1328#pullrequestreview-6491875993)

**Kopia**

- [#5872 · Snapshots scheduled in a skipped hour](https://github.com/kopia/kopia/pull/5872#pullrequestreview-6323118802) · [Author update](https://github.com/kopia/kopia/pull/5872#issuecomment-7684930643)
- [#5930 · Alerting when repeated snapshot attempts never finish](https://github.com/kopia/kopia/pull/5930#pullrequestreview-6449283090) · [Author update](https://github.com/kopia/kopia/pull/5930#issuecomment-7963697430)
- [#5957 · Windows timestamps and incremental restores by object ID](https://github.com/kopia/kopia/pull/5957#pullrequestreview-6517605682) · [Author update](https://github.com/kopia/kopia/pull/5957#issuecomment-8145072035) · [Windows test coverage](https://github.com/kopia/kopia/commit/7113fab882b4eb4dbfbc5722120bc81a468508b8)

**rdiff-backup**

- [#1165 · Verifying that rollback restores the correct hard-link pairs across directories](https://github.com/rdiff-backup/rdiff-backup/pull/1165#pullrequestreview-6545623232)

**resticprofile**

- [#732 · Backup freshness alerts after a failed retry](https://github.com/creativeprojects/resticprofile/pull/732#pullrequestreview-6490223542) · [Author update](https://github.com/creativeprojects/resticprofile/pull/732#issuecomment-8064265401) · [Retest](https://github.com/creativeprojects/resticprofile/pull/732#issuecomment-8067638029)

**restic**

- [#22281 · Repeated time units in retention periods](https://github.com/restic/restic/pull/22281#pullrequestreview-6404419456)
- [#21921 · Missing snapshot summaries after copying](https://github.com/restic/restic/pull/21921#pullrequestreview-6341953515) · [Author reply](https://github.com/restic/restic/pull/21921#issuecomment-7727682231) · [Author update](https://github.com/restic/restic/commit/31d9b29ddea14f7678d483437423f010735f2b64) · [Retest](https://github.com/restic/restic/pull/21921#issuecomment-7898190477)
- [#21982 · Missing snapshots and duplicate listings during repository checks](https://github.com/restic/restic/pull/21982#pullrequestreview-6359997010) · [Author reply](https://github.com/restic/restic/pull/21982#issuecomment-7834842901) · [Retest](https://github.com/restic/restic/pull/21982#issuecomment-7868729181) · [Author update](https://github.com/restic/restic/pull/21982#issuecomment-7904973756) · [Implementation](https://github.com/restic/restic/commit/87fb7334d83765381a0d9c6ecfa07a204f9fe06f)

<!-- recent-reviews -->
<!-- /recent-reviews -->

---

[Back to top](#open-source-code-reviews) · [Profile](https://github.com/jsibitoye)
