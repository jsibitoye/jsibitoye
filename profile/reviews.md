[← Profile](https://github.com/jsibitoye) · [Contributions](./contributions.md) · [Projects](./work.md) · [Live reviews](https://github.com/search?q=is%3Apr+is%3Apublic+reviewed-by%3Ajsibitoye+-author%3Ajsibitoye+-user%3Ajsibitoye&type=pullrequests)

# Open-source code reviews

I reviewed **111 pull requests across 66 public repositories**. For 35 of those reviews, authors documented changes to code, tests, schemas or documentation in response to my findings.

- **Microsoft SARIF Tools** — A major finding appeared as informational in the export. [I reproduced the mismatch](https://github.com/microsoft/sarif-tools/pull/119#pullrequestreview-6320366065) with a file that passed schema validation. [The author corrected the rule lookup and added regression tests.](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695)
- **CycloneDX** — [I showed that a proposed timestamp rule accepted February 29, 2023.](https://github.com/CycloneDX/specification/pull/1231#pullrequestreview-6321147163) The author restored calendar validation and [added two regression tests](https://github.com/CycloneDX/specification/pull/1231#issuecomment-7727792519) before the change merged.
- **NIST OSCAL** — [I demonstrated how a test runner could report success after an evaluation error.](https://github.com/usnistgov/OSCAL/pull/2298#issuecomment-7514275497) The [follow-up included my test case](https://github.com/usnistgov/OSCAL/pull/2298#issuecomment-7515921522). [I verified the correction across 36 CLI runs.](https://github.com/usnistgov/OSCAL/pull/2316#pullrequestreview-6243364112)

[Security tools](#security-tools) · [Standards and compliance](#standards-and-compliance) · [Software supply chain](#software-supply-chain) · [Detection and forensics](#detection-and-forensics) · [Monitoring and infrastructure](#monitoring-and-infrastructure)

Each project entry links to my review. **Author update** links to a change the author described. **Retest** opens my follow-up checks.

## Security tools

**Microsoft · SARIF Tools**

- [#119 · Rule identity and severity in Code Climate exports](https://github.com/microsoft/sarif-tools/pull/119#pullrequestreview-6320366065) · [Author update](https://github.com/microsoft/sarif-tools/pull/119#issuecomment-7685977695)

**Microsoft · MSTICPy**

- [#978 · Zero anomaly score for the first point added to a tree](https://github.com/microsoft/msticpy/pull/978#pullrequestreview-6362344788) · [Author update](https://github.com/microsoft/msticpy/pull/978#issuecomment-7786212822) · [Credited fix](https://github.com/microsoft/msticpy/commit/918335961e93c3caf828a0440d3f31dbd172cc96) · [Regression test](https://github.com/microsoft/msticpy/commit/74e56761807d1b65958a23dec23a3bcd7eaa0fcd)

**Anchore · Grype**

- [#3954 · Duplicate CVSS vectors and lost ratings](https://github.com/anchore/grype/pull/3954#pullrequestreview-6293200115) · [Retest](https://github.com/anchore/grype/pull/3954#pullrequestreview-6302881850)
- [#3876 · VEX applicability and restored findings](https://github.com/anchore/grype/pull/3876#pullrequestreview-6283320438)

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
- [#2470 · Filtering controls with missing implementation status](https://github.com/oscal-compass/compliance-trestle/pull/2470#pullrequestreview-6364082765)

**CycloneDX · Specification**

- [#1231 · Impossible calendar dates in UTC timestamps](https://github.com/CycloneDX/specification/pull/1231#pullrequestreview-6321147163) · [Author update](https://github.com/CycloneDX/specification/pull/1231#issuecomment-7683327675)
- [#1246 · Custom task output validation](https://github.com/CycloneDX/specification/pull/1246#pullrequestreview-6336184164) · [Author update](https://github.com/CycloneDX/specification/pull/1246#issuecomment-7709744280)
- [#1193 · Conditional rules in behavior graphs](https://github.com/CycloneDX/specification/pull/1193#pullrequestreview-6322943946)

**OCSF · Schema**

- [#1872 · When an attestation closes an event chain](https://github.com/ocsf/ocsf-schema/pull/1872#pullrequestreview-6370603450) · [Author update](https://github.com/ocsf/ocsf-schema/pull/1872#issuecomment-7779974526)
- [#1869 · Authorization decisions and their numeric IDs](https://github.com/ocsf/ocsf-schema/pull/1869#pullrequestreview-6370602320) · [Author update](https://github.com/ocsf/ocsf-schema/pull/1869#issuecomment-7779975780)

**CVE Program · CVE schema**

- [#477 · Reference tags in a sample of 6,647 CVE references](https://github.com/CVEProject/cve-schema/pull/477#pullrequestreview-6322007760)

**ICANN · Registry System Testing API**

- [#101 · Validation of nested RDAP base URLs](https://github.com/icann/rst-api-spec/pull/101#pullrequestreview-6402653218)
- [#97 · Missing request body for an IDN table update](https://github.com/icann/rst-api-spec/pull/97#pullrequestreview-6323894322) · [Follow-up issue](https://github.com/icann/rst-api-spec/issues/102) · [Author update](https://github.com/icann/rst-api-spec/pull/103)
- [#103 · Request bodies across nine API operations](https://github.com/icann/rst-api-spec/pull/103#pullrequestreview-6356873568)

**SPDX · Python tools**

- [#925 · Repeated license terms in RDF round trips](https://github.com/spdx/tools-python/pull/925#pullrequestreview-6339208340) · [Author update](https://github.com/spdx/tools-python/pull/925#issuecomment-7714191661)

**YANG models**

- [#1779 · Conflicting IEEE validation paths in overlapping pull requests](https://github.com/YangModels/yang/pull/1779#pullrequestreview-6402653587)
- [#1776 · Stale validation paths for IEEE 802.1X modules](https://github.com/YangModels/yang/pull/1776#pullrequestreview-6323183718) · [Author update](https://github.com/YangModels/yang/pull/1776#issuecomment-7785369645) · [Follow-up change](https://github.com/YangModels/yang/pull/1779/files)

## Software supply chain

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

**SigmaHQ · pySigma**

- [#698 · Case sensitivity across expanding modifiers](https://github.com/SigmaHQ/pySigma/pull/698#pullrequestreview-6373852325) · [Author update](https://github.com/SigmaHQ/pySigma/pull/698#issuecomment-7864956979)
- [#690 · Log source fields lost during a partial update](https://github.com/SigmaHQ/pySigma/pull/690#pullrequestreview-6339209722) · [Author update](https://github.com/SigmaHQ/pySigma/pull/690#issuecomment-7731302511)
- [#634 · Correlation rules with mixed IDs and names](https://github.com/SigmaHQ/pySigma/pull/634#pullrequestreview-6343542142) · [Author update](https://github.com/SigmaHQ/pySigma/pull/695)

**SigmaHQ · Elasticsearch**

- [#313 · Zeek field mappings in Lucene, EQL and ES|QL](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/313#pullrequestreview-6365610732) · [Follow-up issue](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/issues/314)
- [#296 · Threat metadata on rules that generate multiple queries](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/296#pullrequestreview-6367635577)

**SigmaHQ · OpenSearch**

- [#115 · Temporary field names that collide with correlation rule fields](https://github.com/SigmaHQ/pySigma-backend-opensearch/pull/115#pullrequestreview-6404419241)
- [#117 · Overlapping field aliases in correlation rules](https://github.com/SigmaHQ/pySigma-backend-opensearch/pull/117#pullrequestreview-6353671698)

**OpenSearch · Security Analytics**

- [#1877 · Matching search results to the right rules after a failed query](https://github.com/opensearch-project/security-analytics/pull/1877#pullrequestreview-6424135728) · [Author update](https://github.com/opensearch-project/security-analytics/pull/1877#issuecomment-7909548074)

**SigmaHQ · Sigma specification**

- [#225 · Splunk field selection after a schema rename](https://github.com/SigmaHQ/sigma-specification/pull/225#pullrequestreview-6322153894)
- [#217 · EVTX test settings that the runner ignores](https://github.com/SigmaHQ/sigma-specification/pull/217#pullrequestreview-6350363529)

**ElastAlert 2**

- [#1790 · A mapping error blocking audit writes for unrelated chats](https://github.com/jertel/elastalert2/pull/1790#pullrequestreview-6440516027)

**Elastic · Integrations**

- [#23035 · Unread indicators after a TAXII feed restart](https://github.com/elastic/integrations/pull/23035#pullrequestreview-6373626457)

**OpenCTI · Recorded Future**

- [#9044 · Alert checkpoints advancing after an unexpected empty page](https://github.com/OpenCTI-Platform/connectors/pull/9044#pullrequestreview-6438140354)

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

**MISP · PyMISP**

- [#1304 · Date filters across client time zones](https://github.com/MISP/PyMISP/pull/1304#pullrequestreview-6321140797)

**OASIS · STIX Python**

- [#644 · Nested selectors for granular markings](https://github.com/oasis-open/cti-python-stix2/pull/644#pullrequestreview-6238690233)

**OASIS · STIX validator**

- [#267 · Interaction between disabled checks and rule groups](https://github.com/oasis-open/cti-stix-validator/pull/267#pullrequestreview-6341711964)

**Dissect · FAT**

- [#52 · Short filename fallback when a long filename fails its checksum](https://github.com/fox-it/dissect.fat/pull/52#pullrequestreview-6433600696)

**Dissect · NTFS**

- [#72 · Named data streams near the end of an NTFS file record](https://github.com/fox-it/dissect.ntfs/pull/72#pullrequestreview-6431889833)

**Dissect · Target**

- [#1999 · Missing registry values and Windows 7 USB timestamps](https://github.com/fox-it/dissect.target/pull/1999#pullrequestreview-6404419011) · [Author update](https://github.com/fox-it/dissect.target/pull/1999#issuecomment-7873406720)
- [#2017 · Amcache installation dates and MSI package codes](https://github.com/fox-it/dissect.target/pull/2017#pullrequestreview-6416204747)

**Plaso**

- [#5555 · Duplicate paths and dates in trash metadata](https://github.com/log2timeline/plaso/pull/5555#pullrequestreview-6336185576)
- [#5516 · Event ordering during the repeated hour](https://github.com/log2timeline/plaso/pull/5516#pullrequestreview-6343526790)

## Monitoring and infrastructure

**AWS Lambda Powertools · Python**

- [#8903 · Metric timestamps carried into the next invocation after a flush](https://github.com/aws-powertools/powertools-lambda-python/pull/8903#pullrequestreview-6418598603)

**Fluent Bit**

- [#12890 · Testing nanosecond ordering when recovering stored chunks](https://github.com/fluent/fluent-bit/pull/12890#pullrequestreview-6440410985)

**Grafana · Alerting**

- [#800 · Resolving and reopening Jira alerts without creating duplicate issues](https://github.com/grafana/alerting/pull/800#pullrequestreview-6434647014)

**Prometheus**

- [#20890 · Histogram bucket assignment for out-of-order and NaN exemplars](https://github.com/prometheus/prometheus/pull/20890#pullrequestreview-6402802792)
- [#20233 · Time picker behavior when clocks roll back](https://github.com/prometheus/prometheus/pull/20233#pullrequestreview-6323949481)

**Prometheus · Alertmanager**

- [#5868 · Receiver names in webhooks and dashboard links](https://github.com/prometheus/alertmanager/pull/5868#pullrequestreview-6370737706)
- [#5866 · Literal and templated OpsGenie responder types](https://github.com/prometheus/alertmanager/pull/5866#pullrequestreview-6370600593) · [Author update](https://github.com/prometheus/alertmanager/pull/5866#issuecomment-7770165535)
- [#5775 · Webhook cancellation and dropped events](https://github.com/prometheus/alertmanager/pull/5775#pullrequestreview-6343428098)

**Prometheus · Python client**

- [#1307 · Histogram timestamps across OpenMetrics label groups](https://github.com/prometheus/client_python/pull/1307#pullrequestreview-6429887408)
- [#1300 · Worker IDs with underscores in multiprocess gauges](https://github.com/prometheus/client_python/pull/1300#pullrequestreview-6422119793)
- [#1266 · Timestamp ordering at nanosecond precision](https://github.com/prometheus/client_python/pull/1266#pullrequestreview-6322155617) · [Author update](https://github.com/prometheus/client_python/pull/1266#issuecomment-7680316403) · [Retest](https://github.com/prometheus/client_python/pull/1266#pullrequestreview-6322212610)
- [#1280 · Metric context in histogram exceptions](https://github.com/prometheus/client_python/pull/1280#pullrequestreview-6332592313) · [Author update](https://github.com/prometheus/client_python/pull/1280#issuecomment-7703283174)
- [#1265 · Path objects in multiprocess metrics collection](https://github.com/prometheus/client_python/pull/1265#pullrequestreview-6339207286) · [Author update](https://github.com/prometheus/client_python/pull/1265#issuecomment-7773757272)

**Prometheus · Common**

- [#1058 · Alert ordering when timestamps tie](https://github.com/prometheus/common/pull/1058#pullrequestreview-6418599587)
- [#1075 · Exemplar label names after OpenMetrics encoding and decoding](https://github.com/prometheus/common/pull/1075#pullrequestreview-6418600553)

**Prometheus · Node Exporter**

- [#3952 · Collector flags required for systemd alerts](https://github.com/prometheus/node_exporter/pull/3952#pullrequestreview-6353672618)

**Prometheus · OTLP translator**

- [#100 · Counter names and OpenMetrics migration](https://github.com/prometheus/otlptranslator/pull/100#pullrequestreview-6365610710) · [Author update](https://github.com/prometheus/otlptranslator/pull/100#issuecomment-7863680265)
- [#93 · Unit renaming and existing alert queries](https://github.com/prometheus/otlptranslator/pull/93#pullrequestreview-6336186932)

**Prometheus Community · JSON Exporter**

- [#455 · Numeric IDs, null labels and missing readings](https://github.com/prometheus-community/json_exporter/pull/455#pullrequestreview-6322923068) · [Author update](https://github.com/prometheus-community/json_exporter/pull/455#issuecomment-7701352966)

**Prometheus Community · PostgreSQL Exporter**

- [#1502 · Distinguishing long-running transaction alerts from different servers](https://github.com/prometheus-community/postgres_exporter/pull/1502#pullrequestreview-6421357616)

**Prometheus Community · rsyslog Exporter**

- [#29 · Percentile records overwriting action counters](https://github.com/prometheus-community/rsyslog_exporter/pull/29#pullrequestreview-6345224358) · [Author update](https://github.com/prometheus-community/rsyslog_exporter/pull/29#issuecomment-7726910055)

**DNSControl**

- [#5212 · Missing DNS glue warnings and ignore rules](https://github.com/DNSControl/dnscontrol/pull/5212#pullrequestreview-6347347504)

**Gatus**

- [#1929 · Testing when a suite timeout stops the remaining checks](https://github.com/TwiN/gatus/pull/1929#pullrequestreview-6420446431)
- [#1973 · Certificate expiry calculations on slow responses](https://github.com/TwiN/gatus/pull/1973#pullrequestreview-6350364613) · [Author update](https://github.com/TwiN/gatus/pull/1973#issuecomment-7762290677)
- [#1791 · Alert counters after maintenance and reload](https://github.com/TwiN/gatus/pull/1791#pullrequestreview-6364059585) · [Author update](https://github.com/TwiN/gatus/pull/1791#issuecomment-7762336428)

**Backrest**

- [#1521 · Invalid end hours in backup schedules with large cron steps](https://github.com/garethgeorge/backrest/pull/1521#pullrequestreview-6440354278)

**Kopia**

- [#5872 · Snapshots scheduled in a skipped hour](https://github.com/kopia/kopia/pull/5872#pullrequestreview-6323118802) · [Author update](https://github.com/kopia/kopia/pull/5872#issuecomment-7684930643)

**restic**

- [#22281 · Repeated time units in retention periods](https://github.com/restic/restic/pull/22281#pullrequestreview-6404419456)
- [#21921 · Missing snapshot summaries after copying](https://github.com/restic/restic/pull/21921#pullrequestreview-6341953515) · [Author reply](https://github.com/restic/restic/pull/21921#issuecomment-7727682231) · [Author update](https://github.com/restic/restic/commit/31d9b29ddea14f7678d483437423f010735f2b64) · [Retest](https://github.com/restic/restic/pull/21921#issuecomment-7898190477)
- [#21982 · Missing snapshots and duplicate listings during repository checks](https://github.com/restic/restic/pull/21982#pullrequestreview-6359997010) · [Author reply](https://github.com/restic/restic/pull/21982#issuecomment-7834842901) · [Retest](https://github.com/restic/restic/pull/21982#issuecomment-7868729181) · [Author update](https://github.com/restic/restic/pull/21982#issuecomment-7904973756) · [Implementation](https://github.com/restic/restic/commit/87fb7334d83765381a0d9c6ecfa07a204f9fe06f)

<!-- recent-reviews -->

## Additional reviews

- [cloudevents/spec #1419](https://github.com/cloudevents/spec/pull/1419)
- [duplicati/duplicati #8450](https://github.com/duplicati/duplicati/pull/8450)
- [fox-it/dissect.target #1973](https://github.com/fox-it/dissect.target/pull/1973)
- [google/cloud-forensics-utils #565](https://github.com/google/cloud-forensics-utils/pull/565)
- [google/timesketch #3927](https://github.com/google/timesketch/pull/3927)
- [icann/rst-api-spec #91](https://github.com/icann/rst-api-spec/pull/91)
- [keephq/keep #7041](https://github.com/keephq/keep/pull/7041)
- [kopia/kopia #5930](https://github.com/kopia/kopia/pull/5930)
- [opensearch-project/opensearch-py #1125](https://github.com/opensearch-project/opensearch-py/pull/1125)
- [prometheus/alertmanager #5813](https://github.com/prometheus/alertmanager/pull/5813)
- [SigmaHQ/pySigma #704](https://github.com/SigmaHQ/pySigma/pull/704)
- [SigmaHQ/pySigma-backend-elasticsearch #319](https://github.com/SigmaHQ/pySigma-backend-elasticsearch/pull/319)

<!-- /recent-reviews -->

---

[Back to top](#open-source-code-reviews) · [Profile](https://github.com/jsibitoye)
