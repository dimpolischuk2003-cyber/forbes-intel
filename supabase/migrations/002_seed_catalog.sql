-- Forbes Intel: initial product and competitor catalog
-- Safe to re-run: uses ON CONFLICT updates / DO NOTHING.

insert into products (slug, name, url, kind)
values
  ('digital-subscription', 'Digital Subscription', 'https://forbes.ua/subscribe', 'subscription'),
  ('magazine', 'Magazine + передплата на журнал', 'https://forbes.ua/magazine', 'magazine'),
  ('forum-promyslovtsiv-2026', 'Форум Промисловців', 'https://forbes.ua/events/forum-promyslovtsiv-2026', 'event'),
  ('summit-ceo-2026', 'Саміт CEO', 'https://forbes.ua/events/summit-ceo-2026', 'event'),
  ('forbes-energy-2026', 'Енергія Бізнесу', 'https://forbes.ua/events/forbes-energy-2026', 'event'),
  ('pryvatni-investytsii-2026', 'Приватні інвестиції', 'https://forbes.ua/events/pryvatni-investytsii-2026', 'event'),
  ('forbes-health-2026', 'Forbes Health', 'https://forbes.ua/events/forbes-health-2026', 'event')
on conflict (slug) do update set
  name = excluded.name,
  url = excluded.url,
  kind = excluded.kind;

insert into competitors (name, domain, market, tier)
values
  ('Українська правда', 'pravda.com.ua', 'UA', 'core'),
  ('NV', 'nv.ua', 'UA', 'core'),
  ('The Economist', 'economist.com', 'Global / UA reference', 'core'),
  ('LIGA.net', 'liga.net', 'UA', 'core'),
  ('Mind.ua', 'mind.ua', 'UA', 'core'),
  ('Financial Times', 'ft.com', 'Global reference', 'global_reference')
on conflict (domain) do update set
  name = excluded.name,
  market = excluded.market,
  tier = excluded.tier;

-- Link the first competitive universe: Digital Subscription.
insert into competitor_products (competitor_id, product_id, is_active)
select c.id, p.id, true
from competitors c
cross join products p
where p.slug = 'digital-subscription'
  and c.domain in (
    'pravda.com.ua',
    'nv.ua',
    'economist.com',
    'liga.net',
    'mind.ua',
    'ft.com'
  )
on conflict (competitor_id, product_id) do update set
  is_active = excluded.is_active;

-- Forbes-owned landing pages. competitor_id intentionally remains NULL.
insert into landing_pages (competitor_id, product_id, url, is_forbes)
select null, p.id, p.url, true
from products p
where p.url is not null
on conflict (product_id, url) do update set
  is_forbes = true;

-- Known Digital Subscription competitor landings supplied during product discovery.
insert into landing_pages (competitor_id, product_id, url, is_forbes)
select c.id, p.id, v.url, false
from (
  values
    ('pravda.com.ua', 'https://www.pravda.com.ua/paywall/'),
    ('nv.ua', 'https://nv.ua/nv_premium'),
    ('economist.com', 'https://www.economist.com/subscribe?country=UA')
) as v(domain, url)
join competitors c on c.domain = v.domain
join products p on p.slug = 'digital-subscription'
on conflict (product_id, url) do update set
  competitor_id = excluded.competitor_id,
  is_forbes = false;
