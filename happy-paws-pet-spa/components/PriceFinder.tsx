"use client";

import { useState } from "react";
import { business, catPrices, dogPriceGroups } from "@/lib/site-data";
import { trackAttrs } from "@/lib/track";
import { ChatIcon, PawIcon, PhoneIcon } from "./icons";

const dogAddOns = [
  { id: "teeth", label: "Teeth brushing", price: 5, text: "$5" },
  { id: "shampoo", label: "Specialty shampoo", price: 5, text: "$5" },
  { id: "co2", label: "NAGAYU CO2 spa bath", price: 5, text: "$5" },
  { id: "deshed", label: "De-shed brushout", price: 10, text: "$10–20+" },
] as const;

const pill = (active: boolean) =>
  `flex min-h-11 cursor-pointer items-center justify-center rounded-full border-2 px-4 py-2 text-sm font-bold transition select-none ${
    active ? "border-denim bg-denim text-white" : "border-line bg-paper text-ink hover:border-denim"
  }`;

// Pick a pet, a service and a size; see the listed starting price. Every
// number comes from the price list in lib/site-data.ts, and the full price
// tables are on the same page for anyone who would rather read them.
export function PriceFinder() {
  const [pet, setPet] = useState<"dog" | "cat">("dog");
  const [groupId, setGroupId] = useState(dogPriceGroups[0].id);
  const [rowIndex, setRowIndex] = useState(0);
  const [catIndex, setCatIndex] = useState(0);
  const [addOns, setAddOns] = useState<string[]>([]);

  const group = dogPriceGroups.find((g) => g.id === groupId) ?? dogPriceGroups[0];
  const row = pet === "dog" ? group.rows[Math.min(rowIndex, group.rows.length - 1)] : catPrices[catIndex];
  const chosen = pet === "dog" ? dogAddOns.filter((a) => addOns.includes(a.id)) : [];
  const total = row.from + chosen.reduce((sum, a) => sum + a.price, 0);
  const plus = row.price.includes("+") || chosen.some((a) => a.text.includes("+"));

  const toggle = (id: string) => setAddOns((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <div className="reveal grid overflow-hidden rounded-[2rem] border border-line bg-paper shadow-xl lg:grid-cols-[1.25fr_1fr]">
      <form className="space-y-6 p-6 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="text-sm font-bold uppercase tracking-[0.16em] text-denim">1. Your pet</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["dog", "cat"] as const).map((p) => (
              <label key={p} className={pill(pet === p)}>
                <input type="radio" name="pet" className="sr-only" checked={pet === p} onChange={() => setPet(p)} />
                {p === "dog" ? "Dog" : "Cat"}
              </label>
            ))}
          </div>
        </fieldset>

        {pet === "dog" ? (
          <>
            <fieldset>
              <legend className="text-sm font-bold uppercase tracking-[0.16em] text-denim">2. The service</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {dogPriceGroups.map((g) => (
                  <label key={g.id} className={pill(groupId === g.id)}>
                    <input
                      type="radio"
                      name="service"
                      className="sr-only"
                      checked={groupId === g.id}
                      onChange={() => {
                        setGroupId(g.id);
                        setRowIndex(0);
                      }}
                    />
                    {g.name}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-ink-soft">{group.includes}</p>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-bold uppercase tracking-[0.16em] text-denim">3. Size or coat</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {group.rows.map((r, i) => (
                  <label key={r.label} className={pill(rowIndex === i)}>
                    <input type="radio" name="size" className="sr-only" checked={rowIndex === i} onChange={() => setRowIndex(i)} />
                    {r.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-bold uppercase tracking-[0.16em] text-denim">4. Add-ons (optional)</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {dogAddOns.map((a) => (
                  <label key={a.id} className={`${pill(addOns.includes(a.id))} !justify-between`}>
                    <input type="checkbox" className="sr-only" checked={addOns.includes(a.id)} onChange={() => toggle(a.id)} />
                    <span>{a.label}</span>
                    <span className="tabular-nums">{a.text}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <fieldset>
            <legend className="text-sm font-bold uppercase tracking-[0.16em] text-denim">2. The service</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {catPrices.map((r, i) => (
                <label key={r.label} className={pill(catIndex === i)}>
                  <input type="radio" name="cat-service" className="sr-only" checked={catIndex === i} onChange={() => setCatIndex(i)} />
                  {r.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form>

      <div className="paw-texture relative flex flex-col justify-between gap-6 bg-denim p-6 text-white sm:p-8" aria-live="polite">
        <PawIcon className="absolute right-5 top-5 h-14 w-14 text-white/15" />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Starting price</p>
          <p className="mt-2 font-display text-6xl font-semibold tabular-nums">{row.price}</p>
          <p className="mt-3 text-lg font-semibold">
            {pet === "dog" ? `${group.name}, ${row.label.toLowerCase()}` : row.label}
          </p>
          {row.examples && <p className="text-white/80">{row.examples}</p>}
          {row.note && <p className="text-white/80">Price is {row.note}.</p>}
          {chosen.length > 0 && (
            <div className="mt-4 border-t border-white/25 pt-4">
              <ul className="space-y-1 text-white/90">
                {chosen.map((a) => (
                  <li key={a.id} className="flex justify-between gap-4">
                    <span>+ {a.label}</span>
                    <span className="tabular-nums">{a.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex justify-between gap-4 text-lg font-bold">
                <span>With add-ons, from</span>
                <span className="tabular-nums">
                  ${total}
                  {plus ? "+" : ""}
                </span>
              </p>
            </div>
          )}
        </div>
        <div>
          <p className="text-sm text-white/80">
            A guide, not a quote. Breed, behavior and coat condition change the price, and we confirm it when we see your pet.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a href={business.phoneHref} {...trackAttrs("call", "price_finder")} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-4 font-bold text-ink">
              <PhoneIcon /> Call to book
            </a>
            <a href={business.smsHref} {...trackAttrs("text", "price_finder")} className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/80 px-4 font-bold text-white hover:bg-white/10">
              <ChatIcon /> Text us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
