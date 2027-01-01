<h1 align="center">go-net-dns</h1>
<p align="center"><strong>DNS in Go: an authoritative server, its client, and the rules for host names.</strong></p>
<p align="center"><a href="https://go-net-dns.github.io/">go-net-dns.github.io</a></p>

## Repositories

| Repo | What it is |
|------|------------|
| [**dnsname**](https://github.com/go-net-dns/dnsname) | a library that checks and normalises host names and service names, with internationalised names in a separate package |
| [**dnsd**](https://github.com/go-net-dns/dnsd) | an authoritative DNS server configured with HCL files, with signed dynamic updates over gRPC, zone transfers and an ACME DNS-01 endpoint; it can forward other queries to upstream servers |
| [**dnsctl**](https://github.com/go-net-dns/dnsctl) | the command-line client of `dnsd`: dynamic records and ACME tokens |
| [**libdnsd**](https://github.com/go-net-dns/libdnsd) | the code `dnsd` and `dnsctl` share: SSH signing, ACME tokens, gRPC helpers |

`dnsd`, `dnsctl` and `libdnsd` come from the `nano-container-linux`
organisation. GitHub redirects their old addresses. A version of `libdnsd`
from before the move declares its old module path and can only be required
under that path.
