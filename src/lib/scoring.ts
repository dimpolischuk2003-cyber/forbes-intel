export function creativeScore(x:{activeDays:number;variants:number;formatsUsed:number;recurring:boolean;landingStable:boolean}) {
  const longevity=Math.min(30,(x.activeDays/60)*30);
  const replication=Math.min(20,(x.variants/8)*20);
  const offerPersistence=Math.min(15,(x.activeDays/45)*15);
  const recurrence=x.recurring?15:0;
  const expansion=Math.min(10,(x.formatsUsed/3)*10);
  const landing=x.landingStable?10:0;
  return Math.round(longevity+replication+offerPersistence+recurrence+expansion+landing);
}
