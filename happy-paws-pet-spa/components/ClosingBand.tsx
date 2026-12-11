import { business } from "@/lib/site-data";
import { CtaPair } from "./Cta";
import { PawIcon } from "./icons";

export function ClosingBand({ title, location, text }: { title: string; location: string; text?: string }) {
  return (
    <section className="paw-texture relative overflow-hidden bg-denim text-white">
      <PawIcon className="absolute -left-8 -top-8 h-48 w-48 -rotate-12 text-white/10" />
      <PawIcon className="absolute -bottom-10 right-6 h-56 w-56 rotate-12 text-white/10" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
        <p className="max-w-2xl text-lg text-white/85">
          {text ?? `Open ${business.hoursLong}, at ${business.addressSpoken}, ${business.addressCity}.`}
        </p>
        <CtaPair location={location} onDark className="justify-center" />
      </div>
    </section>
  );
}
