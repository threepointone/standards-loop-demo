# Standards
site: https://standards-loop-demo.YOUR-SUBDOMAIN.workers.dev

## Pages load fast
Pages load in under 600 ms.
- pages: /, /pricing, /slow
- measure: LCP, p75 of 5 runs, mobile profile
- every: 6h
- on-fail: pr

## Dependencies stay patched
Watch OSV for advisories on our dependencies and ship patches as soon as they land.
- feed: osv
- severity: high and up
- on-fail: pr, auto-merge patch releases when CI is green

## Pages stay accessible
No serious or critical axe violations on any page.
- pages: sitemap
- also-on: every PR preview
- on-fail: pr
