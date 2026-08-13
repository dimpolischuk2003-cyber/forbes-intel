# Forbes Intel architecture

## Principle
Ads Library / spy services / website crawlers are **providers**, never the product data model. Every provider is normalized before entering the Forbes Intel DB.

```
Meta / Spy / Google / Manual
          ↓
       Provider adapters
          ↓
       Normalizer
          ↓
       Postgres / Supabase
          ↓
   AI analysis + clustering
          ↓
       Next.js app
          ↓
  Alerts / weekly digest
```

## MVP product
Digital Subscription only. Core set: Ukrainian Pravda, NV, The Economist, LIGA.net, Mind.ua. Financial Times is a global reference competitor.

## Later products already modeled
Magazine + subscription; Forum Promyslovtsiv; CEO Summit; Energy; Private Investments; Forbes Health.

## Creative score
It is a **proxy confidence score**, never a performance/ROAS claim. Initial weights: longevity 30, replication 20, offer persistence 15, recurrence 15, format expansion 10, landing persistence 10.
