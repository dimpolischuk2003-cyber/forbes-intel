import { Competitor, Creative, Product } from "@/lib/types";

export const products:Product[]=[
{id:"p1",slug:"digital-subscription",name:"Digital Subscription",url:"https://forbes.ua/subscribe",kind:"subscription"},
{id:"p2",slug:"magazine",name:"Magazine + передплата",url:"https://forbes.ua/magazine",kind:"magazine"},
{id:"p3",slug:"forum-promyslovtsiv",name:"Форум Промисловців",url:"https://forbes.ua/events/forum-promyslovtsiv-2026",kind:"event"},
{id:"p4",slug:"summit-ceo",name:"Саміт CEO",url:"https://forbes.ua/events/summit-ceo-2026",kind:"event"},
{id:"p5",slug:"energy",name:"Енергія Бізнесу",url:"https://forbes.ua/events/forbes-energy-2026",kind:"event"},
{id:"p6",slug:"private-investments",name:"Приватні інвестиції",url:"https://forbes.ua/events/pryvatni-investytsii-2026",kind:"event"},
{id:"p7",slug:"health",name:"Forbes Health",url:"https://forbes.ua/events/forbes-health-2026",kind:"event"}
];

export const competitors:Competitor[]=[
{id:"c1",name:"Українська правда",domain:"pravda.com.ua",market:"UA",tier:"core",subscriptionUrl:"https://www.pravda.com.ua/paywall/"},
{id:"c2",name:"NV",domain:"nv.ua",market:"UA",tier:"core",subscriptionUrl:"https://nv.ua/nv_premium"},
{id:"c3",name:"The Economist",domain:"economist.com",market:"Global / UA offer",tier:"core",subscriptionUrl:"https://www.economist.com/subscribe?country=UA"},
{id:"c4",name:"LIGA.net",domain:"liga.net",market:"UA",tier:"core"},
{id:"c5",name:"Mind.ua",domain:"mind.ua",market:"UA",tier:"core"},
{id:"c6",name:"Financial Times",domain:"ft.com",market:"Global reference",tier:"reference"}
];

export const creatives:Creative[]=[
{id:"a1",competitorId:"c2",productSlug:"digital-subscription",format:"video",title:"NV Premium — trial",hook:"Спробуйте Premium за символічну ціну",angle:"Price / Trial",offer:"Trial → monthly",cta:"Оформити",activeDays:54,variants:8,formatsUsed:3,recurring:true,landingStable:true,startedAt:"2026-06-20",status:"likely_winner",score:93},
{id:"a2",competitorId:"c1",productSlug:"digital-subscription",format:"static",title:"Клуб УП — незалежна журналістика",hook:"Підтримайте незалежну журналістику",angle:"Mission / Community",offer:"Monthly / annual",cta:"Приєднатися",activeDays:39,variants:5,formatsUsed:2,recurring:true,landingStable:true,startedAt:"2026-07-05",status:"stable",score:76},
{id:"a3",competitorId:"c3",productSlug:"digital-subscription",format:"video",title:"Understand what matters",hook:"See the forces shaping the world",angle:"Intellectual advantage",offer:"Annual subscription",cta:"Subscribe",activeDays:72,variants:7,formatsUsed:3,recurring:true,landingStable:true,startedAt:"2026-06-02",status:"likely_winner",score:96},
{id:"a4",competitorId:"c6",productSlug:"digital-subscription",format:"static",title:"FT global markets",hook:"Stay ahead of global markets",angle:"Decision utility",offer:"Digital access",cta:"Subscribe",activeDays:6,variants:2,formatsUsed:1,recurring:false,landingStable:true,startedAt:"2026-08-07",status:"new",score:28},
{id:"a5",competitorId:"c2",productSlug:"digital-subscription",format:"carousel",title:"Premium features",hook:"Читайте, слухайте, зберігайте",angle:"Feature bundle",offer:"Premium",cta:"Спробувати",activeDays:18,variants:4,formatsUsed:2,recurring:false,landingStable:true,startedAt:"2026-07-26",status:"testing",score:49}
];
