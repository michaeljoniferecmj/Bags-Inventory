import { supabase } from "../lib/supabase";

export async function getBags() {
  const { data, error } = await supabase.from("bags_inventory").select("*");
  if (error) throw error;
  return data;
}

export async function addBag(bag) {
  const { data, error } = await supabase
    .from("bags_inventory")
    .insert([bag])
    .select();
  if (error) throw error;
  return data;
}

export async function updateBag(id, updates) {
  const { data, error } = await supabase
    .from("bags_inventory")
    .update(updates)
    .eq("id", id)
    .select();
  if (error) throw error;
  return data;
}

export async function deleteBag(id) {
  const { error } = await supabase.from("bags_inventory").delete().eq("id", id);
  if (error) throw error;
  return true;
}
