# Attack Taxonomy Mapping Decisions & Rationales

## Overview
This document details the exact rationale behind every raw label mapping in `configs/taxonomy.yaml`.
In accordance with the **Zero Hallucination Contract (H1 & H5)**, no default fallback is permitted.

## Unified Canonical Families
`benign`, `dos_ddos`, `brute_force`, `bot`, `infiltration`, `web_attack`, `reconnaissance`, `exploit`, `fuzzer`, `backdoor`, `worms`, `shellcode`, `generic`, `analysis`, `other_attack`

## Detailed Mappings & Rationales
| Raw Label | Mapped Binary | Canonical Family | Severity Weight | Rationale / Source |
| :--- | :--- | :--- | :--- | :--- |
| `benign` | `benign` | `benign` | 0/100 | Standard benign baseline network flow traffic. |
| `normal` | `benign` | `benign` | 0/100 | UNSW-NB15 designation for clean network traffic. |
| `bot` | `attack` | `bot` | 85/100 | CSE-CIC-IDS2018 Ares Botnet traffic (command and control / DDoS client). |
| `brute force -web` | `attack` | `web_attack` | 85/100 | HTTP basic/form web authentication brute force attack. |
| `brute force -xss` | `attack` | `web_attack` | 85/100 | Cross-Site Scripting automated exploitation attempts mapped to web_attack family. |
| `sql injection` | `attack` | `web_attack` | 85/100 | SQL injection web exploit payloads targeting database backend. |
| `ddos attacks-loic-http` | `attack` | `dos_ddos` | 75/100 | Low Orbit Ion Cannon HTTP flooding DDoS. |
| `ddos attack-loic-udp` | `attack` | `dos_ddos` | 75/100 | Low Orbit Ion Cannon UDP volumetric flooding DDoS. |
| `ddos attack-hoic` | `attack` | `dos_ddos` | 75/100 | High Orbit Ion Cannon HTTP volumetric DDoS. |
| `dos attacks-goldeneye` | `attack` | `dos_ddos` | 75/100 | GoldenEye Layer 7 HTTP keep-alive DoS tool. |
| `dos attacks-hulk` | `attack` | `dos_ddos` | 75/100 | HTTP Unbearable Load King (HULK) obfuscated request DoS. |
| `dos attacks-slowhttptest` | `attack` | `dos_ddos` | 75/100 | Slow HTTP Test application-layer starvation DoS. |
| `dos attacks-slowloris` | `attack` | `dos_ddos` | 75/100 | Slowloris persistent concurrent connection starvation DoS. |
| `ftp-bruteforce` | `attack` | `brute_force` | 60/100 | Automated dictionary attack on FTP service (Port 21). |
| `ssh-bruteforce` | `attack` | `brute_force` | 60/100 | Automated dictionary attack on OpenSSH service (Port 22). |
| `infiltration` | `attack` | `infiltration` | 95/100 | Explicit domain mapping per security taxonomy standards. |
| `infilteration` | `attack` | `infiltration` | 95/100 | Raw spelling in CSE-CIC-IDS2018 dataset for internal network pivot/infiltration. |
| `ddos` | `attack` | `dos_ddos` | 75/100 | Explicit domain mapping per security taxonomy standards. |
| `dos` | `attack` | `dos_ddos` | 75/100 | Explicit domain mapping per security taxonomy standards. |
| `ftp-patator` | `attack` | `brute_force` | 60/100 | Explicit domain mapping per security taxonomy standards. |
| `ssh-patator` | `attack` | `brute_force` | 60/100 | Explicit domain mapping per security taxonomy standards. |
| `portscan` | `attack` | `reconnaissance` | 30/100 | Explicit domain mapping per security taxonomy standards. |
| `heartbleed` | `attack` | `exploit` | 80/100 | Explicit domain mapping per security taxonomy standards. |
| `reconnaissance` | `attack` | `reconnaissance` | 30/100 | UNSW-NB15 port scans and network enumeration probes. |
| `backdoor` | `attack` | `backdoor` | 95/100 | UNSW-NB15 unauthorized remote access backdoor communication. |
| `backdoors` | `attack` | `backdoor` | 95/100 | Explicit domain mapping per security taxonomy standards. |
| `exploits` | `attack` | `exploit` | 80/100 | UNSW-NB15 vulnerability exploit execution flows. |
| `exploit` | `attack` | `exploit` | 80/100 | Explicit domain mapping per security taxonomy standards. |
| `analysis` | `attack` | `analysis` | 45/100 | UNSW-NB15 port-scan and spam/HTML script analyzer probes. |
| `fuzzers` | `attack` | `fuzzer` | 40/100 | UNSW-NB15 automated fuzzing test vectors looking for protocol crashes. |
| `fuzzer` | `attack` | `fuzzer` | 40/100 | Explicit domain mapping per security taxonomy standards. |
| `worms` | `attack` | `worms` | 95/100 | UNSW-NB15 self-replicating network worm propagation. |
| `worm` | `attack` | `worms` | 95/100 | Explicit domain mapping per security taxonomy standards. |
| `shellcode` | `attack` | `shellcode` | 95/100 | UNSW-NB15 executable shellcode payload delivery. |
| `generic` | `attack` | `generic` | 40/100 | UNSW-NB15 generic algorithmic attacks. |