# Provider adapter contract

A provider should return normalized records with:
- provider
- provider_ad_id
- advertiser_name / domain
- source_url
- started_at / ended_at / is_active
- media: [{kind, source_url, preview_url?}]
- copy / title / CTA where available
- landing_url
- raw payload

Do not couple UI code to Meta-specific field names. Media should be embedded from source when allowed; local caching must be enabled only when provider terms/licensing permit it.
