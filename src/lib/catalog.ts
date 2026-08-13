import { getSupabaseAdmin } from "@/lib/supabase-server";

export type DigitalCompetitor = {
  name: string;
  domain: string;
  market: string | null;
  tier: string | null;
  isActive: boolean;
};

export async function getDigitalSubscriptionCompetitors(): Promise<DigitalCompetitor[]> {
  const supabase = getSupabaseAdmin();

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("id")
    .eq("slug", "digital-subscription")
    .single();

  if (productError) throw productError;

  const { data, error } = await supabase
    .from("competitor_products")
    .select(`
      is_active,
      competitors!inner (
        name,
        domain,
        market,
        tier
      )
    `)
    .eq("product_id", product.id)
    .eq("is_active", true);

  if (error) throw error;

  return (data ?? [])
    .map((row: any) => ({
      name: row.competitors.name,
      domain: row.competitors.domain,
      market: row.competitors.market,
      tier: row.competitors.tier,
      isActive: row.is_active,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "uk"));
}
