import type { BlogPost } from "../types";

// SEARCH INTENT
//   Primary:    grooming website not getting calls
//   Secondary:  why is my dog grooming website not getting customers, does
//               my grooming website work, dog grooming website checklist
//   Intent:     informational, diagnostic. The groomer has a site and wants
//               to know whether it is doing anything.
//   Business:   a ten-minute self-check that routes to the website page.
//   Differentiation: /dog-groomer-website-design is the service; the website
//               examples resource is the dataset. This is the checklist a
//               groomer runs against the site they already have.
//   Sourcing:   the one figure is the Pet Spa Luxe click-tracking line from
//               lib/client-builds.ts, word for word, with its period.
export const post: BlogPost = {
  slug: "signs-your-grooming-website-is-not-getting-calls",
  title: "4 Signs Your Grooming Website Isn't Getting You Calls",
  metaTitle: "4 Signs Your Grooming Website Isn't Getting You Calls",
  metaDescription:
    "Four signs a dog grooming website is not bringing calls, and how to check each one in ten minutes: no call count, one services page, one town, and a hidden phone number.",
  excerpt:
    "You cannot say how many calls it got. It has one services page. It names one town. The phone number is not one tap away.",
  intro:
    "Most grooming websites look fine. That is not the same as working. A site works when it brings calls and bookings, and you can say how many. Here are four signs yours is not, and a way to check each one in about ten minutes on your own phone.",
  primaryQuery: "grooming website not getting calls",
  secondaryQueries: ["why is my dog grooming website not getting customers", "dog grooming website checklist"],
  publishedAt: "2026-12-01",
  photo: 6,
  takeaways: [
    "If you cannot say how many calls the site got last month, nobody is counting.",
    "One “Services” page cannot match the searches people really type.",
    "If you serve nine towns and the site names one, eight have nothing to find.",
    "On a phone, calling or booking should be one tap from any page.",
  ],
  sections: [
    {
      id: "sign-1",
      heading: "Sign 1: You cannot say how many calls it got last month",
      blocks: [
        {
          type: "p",
          text: "Ask yourself how many people tapped Call or Book on your website last month. If the honest answer is “no idea”, that is the first sign. A site nobody measures gets left alone for years, working or not.",
        },
        {
          type: "p",
          text: "The fix is small. Every Call button and every Book button gets counted when someone taps it. Then there is a number each month, and you can see whether a change helped.",
        },
        {
          type: "callout",
          label: "What a counted site looks like",
          text: "On the site we built for Pet Spa Luxe, a mobile groomer in El Sobrante, CA, tracking counted 90 call & booking clicks from the website in 30 days, to Nov 27, 2026. That was 16 taps on Call and 74 on Book. These are taps on the buttons, not confirmed bookings. One client, not an average.",
        },
        {
          type: "p",
          text: "**Check it:** ask whoever built your site where the call and booking numbers are. If there is no answer, there is no tracking.",
        },
      ],
    },
    {
      id: "sign-2",
      heading: "Sign 2: It has one “Services” page",
      blocks: [
        {
          type: "p",
          text: "People do not search for “services”. They search for the thing they need: a deshed, a nail trim, a puppy's first groom, cat grooming. A single page that lists all of them in one paragraph is not really about any of them.",
        },
        {
          type: "p",
          text: "A page for each service gives each search something to land on. It also answers what the owner wants to know before they call: what it involves, who it suits, about what it costs, and how long it takes.",
        },
        {
          type: "p",
          text: "**Check it:** search for one of your services plus your town. Then look at which page of your site, if any, shows up. The list of searches worth a page is in the [dog grooming keywords guide](/resources/dog-grooming-seo-keywords).",
        },
      ],
    },
    {
      id: "sign-3",
      heading: "Sign 3: It names one town, and you serve several",
      blocks: [
        {
          type: "p",
          text: "A mobile groomer may cover nine towns. A salon may pull clients from four or five. If the website only names the one you are based in, a search from any of the others has nothing to match.",
        },
        {
          type: "p",
          text: "The answer is a page for each town you really serve, with something true on it. How far it is. Which days you are over that way. What the van needs when it arrives. A page made by swapping the town name into the same text does not count, and it is the easiest thing here to get wrong.",
        },
        {
          type: "p",
          text: "**Check it:** count the towns you take clients from. Then count the towns your website names. The difference is the list of pages you are missing. [Seven real grooming sites, counted page by page](/resources/dog-grooming-website-examples), show what that looks like when it is done.",
        },
      ],
    },
    {
      id: "sign-4",
      heading: "Sign 4: Calling you takes more than one tap",
      blocks: [
        {
          type: "p",
          text: "Most of your visitors are on a phone, standing in a kitchen with a dog that needs a groom. If the phone number is a picture, or sits only on the contact page, or has to be copied and pasted, some of them give up and call the next groomer.",
        },
        {
          type: "ul",
          items: [
            "The phone number is a link you can tap, on every page.",
            "The Book button is visible without scrolling, on every page.",
            "A starting price is shown for each service. A range is fine. “Call for pricing” sends people to the groomer who shows one.",
            "Your hours and the area you cover are on the page, not only on Google.",
          ],
        },
        {
          type: "p",
          text: "**Check it:** open your own site on your phone. From any page, try to call yourself. Count the taps.",
        },
      ],
    },
    {
      id: "what-next",
      heading: "If you ticked two or more",
      blocks: [
        {
          type: "p",
          text: "Then the site is a brochure, not a way of getting clients. That is the most common state for a grooming website, and it is fixable. Fix the fourth sign first, because it is the fastest. Then the tracking, so you can see the rest working. Then the pages.",
        },
        {
          type: "p",
          text: "The website is only half of how people find you. The other half is your Google Business Profile, which is where the map results come from. [What we check on a grooming profile](/google-business-profile-for-dog-groomers) covers that side.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Why is my dog grooming website not getting customers?",
      answer:
        "Usually for one of four reasons. Nobody is counting calls, so nobody knows. The site has one services page, so it matches no specific search. It names one town when you serve several. Or calling you from a phone takes more than one tap.",
    },
    {
      question: "How do I know if my grooming website is working?",
      answer:
        "Count the taps on your Call and Book buttons each month. If the site cannot tell you that number, it is not being measured. A site that is working has a number, and the number moves when you change something.",
    },
    {
      question: "Do I need a new website or can mine be fixed?",
      answer:
        "It depends on what it is built on. If you can add a page for each service and each town, make the phone number a link, and add tracking, fix what you have. If the builder will not let you do those things, that is when a new site is worth it.",
    },
  ],
  related: [
    { href: "/dog-groomer-website-design", label: "Websites for dog groomers" },
    { href: "/dog-grooming-lead-generation", label: "From a search to a booked appointment" },
    { href: "/resources/dog-grooming-website-examples", label: "Grooming website examples" },
    { href: "/resources/dog-grooming-seo-keywords", label: "Dog grooming keywords" },
  ],
  cta: {
    title: "Want us to run the check with you?",
    body: "Send us your site and book a short call. We will go through the four signs on your own pages and tell you which one to fix first.",
  },
};
