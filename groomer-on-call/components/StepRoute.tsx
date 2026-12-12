import { HomeIcon } from "./icons";

/**
 * The brand's dashed route, linking the three "how it works" step cards and
 * ending at a little house on the last one. Purely decorative (aria-hidden),
 * desktop and tablet only — on a phone the cards stack and there is nothing
 * to link across.
 *
 * It is laid over the row of cards rather than inside any of them, in three
 * segments that start and stop either side of each numbered badge. The
 * geometry follows the cards' own box: 2px border + 28px padding puts each
 * 48px badge 30px in from its card's edge, and the grid gap is 24px, so one
 * column "stride" is (100% + 24px) / 3.
 *
 * Wrap the <ol> and this in an element with `relative goc-steps`. With
 * scroll-driven animation the route draws itself left to right as the row
 * scrolls in (see .goc-steps-sweep in globals.css); without it, the route is
 * simply there.
 */
export function StepRoute() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      <div className="goc-steps-sweep absolute inset-x-0 top-[52.5px] h-[3px] overflow-clip">
        <div className="absolute inset-0">
          <span className="goc-route absolute left-[88px] top-0 block w-[calc((100%+24px)/3-68px)]" />
          <span className="goc-route absolute left-[calc((100%+24px)/3+88px)] top-0 block w-[calc((100%+24px)/3-68px)]" />
          <span className="goc-route absolute left-[calc((100%+24px)/3*2+88px)] right-[64px] top-0 block" />
        </div>
      </div>
      <HomeIcon className="goc-steps-home absolute right-[30px] top-[42px] h-6 w-6 text-goc-magenta-darker" />
    </div>
  );
}
