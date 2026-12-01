import { gbpCallsProof } from "@/lib/site-data";
import { GbpCallsProof } from "./GbpCallsProof";
import { MoreResults } from "./MoreResults";

// The measured results, in the order they matter to a groomer: the grooming
// clients first, each drawn to scale with its period and source, then the
// SurePool calls figure, labelled as what it is, a pool company's. Used
// wherever the site shows proof, so the order and the label are the same on
// every page.
export function MeasuredResults({ location }: { location: string }) {
  const p = gbpCallsProof;
  return (
    <div data-location={location}>
      <MoreResults location={`${location}_groomers`} heading="Grooming clients" className="mt-0" />
      <div className="mt-10 border-t border-tf-border pt-8">
        <p className="tf-caps text-xs text-tf-brown">
          Outside grooming · {p.clientBusiness}, {p.clientTrade}
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-tf-ink-soft">
          {p.clientName} runs {p.clientBusiness}, {p.clientTrade}, not a grooming business. It is shown here
          because both of Google&rsquo;s own reports are attached.
        </p>
        <div className="mt-5">
          <GbpCallsProof location={`${location}_surepool`} />
        </div>
      </div>
    </div>
  );
}
