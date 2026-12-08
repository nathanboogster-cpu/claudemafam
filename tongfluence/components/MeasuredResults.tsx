import { GbpCallsProof } from "./GbpCallsProof";
import { MoreResults } from "./MoreResults";

// The measured results, in one order on every page that shows proof: the
// calls result with Google's two reports first, then the row of other
// grooming clients under it, each with its period and source.
export function MeasuredResults({ location }: { location: string }) {
  return (
    <div data-location={location}>
      <GbpCallsProof location={`${location}_calls`} />
      <MoreResults location={`${location}_more`} />
    </div>
  );
}
