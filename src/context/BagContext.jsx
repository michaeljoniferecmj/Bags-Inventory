import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase.js";

const BagContext = createContext();

export function BagProvider({ children }) {
  const [bags, setBags] = useState([]);

  // Fetch bags from Supabase
  async function fetchBags() {
    const { data, error } = await supabase
      .from("bags_inventory")
      .select("*")
      .order("date", { ascending: true });

    if (error) {
      console.error("Fetch error:", error);
      return;
    }

    setBags(data || []);
  }

  // Realtime listener for auto-sync
  useEffect(() => {
    const channel = supabase
      .channel("bags-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bags_inventory" },
        (payload) => {
          console.log("Realtime update received!", payload);

          if (payload.eventType === "INSERT") {
            setBags((prev) => [...prev, payload.new]);
          }

          if (payload.eventType === "UPDATE") {
            setBags((prev) =>
              prev.map((b) => (b.id === payload.new.id ? payload.new : b))
            );
          }

          if (payload.eventType === "DELETE") {
            setBags((prev) => prev.filter((b) => b.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Initial load fetch when provider mounts
  useEffect(() => {
    fetchBags();
  }, []);

  // Other bag actions remain untouched ✔
  function addBag(bag) {
    setBags((prev) => [...prev, bag]);
  }

  function removeBag(id) {
    setBags((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <BagContext.Provider
      value={{ bags, setBags, addBag, removeBag, fetchBags }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBags() {
  return useContext(BagContext);
}
