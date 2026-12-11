import { fullGroomIncludes } from "@/lib/site-data";
import { CheckIcon } from "./icons";

// The six things in every full groom, as one row of ticked tiles.
export function GroomIncludes() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {fullGroomIncludes.map((item, i) => (
        <li key={item} className="pop flex items-center gap-3 rounded-2xl border border-line bg-paper p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber text-ink">
            <CheckIcon className="h-4 w-4" />
          </span>
          <span className="font-semibold leading-tight text-ink">
            <span className="block text-xs font-bold tabular-nums text-denim">0{i + 1}</span>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
