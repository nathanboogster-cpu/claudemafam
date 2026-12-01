import type { BlogPost } from "../types";

// SEARCH INTENT
//   Primary:    how to ask for google reviews dog grooming
//   Secondary:  how to get more reviews for my grooming business, review
//               request wording for groomers, google review script groomer
//   Intent:     informational, how-to. The groomer wants the words and the
//               moment, and wants to know what is allowed.
//   Business:   teaches the review habit we set up for clients; routes to
//               the review page for the done-for-you version.
//   Differentiation: /dog-groomer-review-management sells the system. This
//               is the do-it-yourself wording, with Google's rules cited.
//   Sourcing:   every statement about what Google allows links to Google's
//               own page. No review counts are claimed for any client,
//               because none has been measured yet.
export const post: BlogPost = {
  slug: "how-to-ask-for-google-reviews-dog-grooming",
  title: "How to Ask a Grooming Client for a Google Review (and Never Script It)",
  metaTitle: "How to Ask for a Google Review: A Dog Groomer's Guide",
  metaDescription:
    "The moment, the words and the link. How a dog groomer asks every client for a Google review, what Google's rules allow, and three shortcuts that get reviews removed.",
  excerpt:
    "Ask how the groom went. Ask everyone for a review. Send the link the same day. And never tell them what to write.",
  intro:
    "You hand back a clean, happy dog several times a day. That is the best moment any local business gets to ask for a review, and most groomers let it pass. This is how to ask, in words you can say without feeling awkward, and what Google does and does not allow.",
  primaryQuery: "how to ask for google reviews dog grooming",
  secondaryQueries: ["how to get more reviews for my grooming business", "review request wording for groomers"],
  publishedAt: "2026-12-01",
  photo: 3,
  takeaways: [
    "Ask how the groom went first. You want to know, and it is the natural way in.",
    "Then ask every client for a review. Not only the happy ones.",
    "Send your own Google review link the same day.",
    "Never tell them what to write, and never offer anything for it.",
  ],
  sections: [
    {
      id: "ask-how-it-went",
      heading: "Start by asking how the groom went",
      blocks: [
        {
          type: "p",
          text: "At pickup, ask a real question. “How does she look?” or “Is that the length you wanted?” You are not fishing. You want to know. If something is off, you can fix it on the spot, while the dog is still on your table.",
        },
        {
          type: "p",
          text: "It is also the natural way into the next sentence. A client who has just said “she looks great” is already telling you their review. You only have to ask them to say it where the next owner can read it.",
        },
        {
          type: "callout",
          label: "The line you do not cross",
          text: "Ask how it went, then ask everyone for a review, whatever they answered. Asking the question and only sending the link to the happy clients is called review gating. Google's rules say a business may not “discourage or prohibit negative reviews, or selectively solicit positive reviews from customers.”",
        },
        {
          type: "p",
          text: "Source: [Google: Prohibited and restricted content](https://support.google.com/contributionpolicy/answer/7400114).",
        },
      ],
    },
    {
      id: "the-words",
      heading: "The words",
      blocks: [
        {
          type: "p",
          text: "Pick one sentence and use it every time. The same words, at the same moment, for every client. A habit beats a clever script.",
        },
        {
          type: "ul",
          items: [
            "**At pickup:** “If you have a minute later, a Google review really helps a small shop like ours. I'll text you the link.”",
            "**Mobile, at the door:** “I'll text you a link when I'm back in the van. A quick Google review helps people in the neighbourhood find me.”",
            "**The text:** “Thanks for bringing Bella in today. If you have a minute, here is our Google review link: [link]. It really helps.”",
          ],
        },
        {
          type: "p",
          text: "That is the whole ask. No star rating mentioned. No “if you were happy”. No reminder three times a week.",
        },
      ],
    },
    {
      id: "never-script",
      heading: "Never script the review",
      blocks: [
        {
          type: "p",
          text: "Do not tell a client what to write. Do not hand them a sample. Do not ask them to mention your town, the service or a staff name so it “helps your ranking”. And never write it for them.",
        },
        {
          type: "p",
          text: "The reason is simple. A review in the owner's own words sounds like an owner. “She was scared of the dryer and they took their time” does more for the next nervous client than any sentence you could write. Ten reviews that all use the same phrase read as fake, to people and to Google.",
        },
      ],
    },
    {
      id: "send-the-link",
      heading: "Send the link the same day",
      blocks: [
        {
          type: "p",
          text: "The ask at pickup does not survive the drive home. The text does. Your Google Business Profile gives you a review link and a QR code for this. Google's own help page shows where to find it, and suggests putting it in thank-you messages and on receipts.",
        },
        {
          type: "p",
          text: "Source: [Google: Tips to get more reviews](https://support.google.com/business/answer/3474122).",
        },
        {
          type: "ul",
          items: [
            "Save the link as a text shortcut on your phone, so sending it is two taps.",
            "Put the QR code by the till, or on the card you hand over with the dog.",
            "If your booking software sends a thank-you message, put the link in that.",
          ],
        },
      ],
    },
    {
      id: "steady",
      heading: "A few every month, not fifty at once",
      blocks: [
        {
          type: "p",
          text: "A person choosing a groomer reads the newest reviews first. A profile with a review from last week looks open and busy. A profile where the newest one is fourteen months old looks like a business that may have closed, however many it has in total.",
        },
        {
          type: "p",
          text: "Google says that more reviews and positive ratings can help a business's local ranking. It does not say how many, or how it weighs old reviews against new ones, and we will not pretend to know. What we can say is that asking every client, every week, gives you both the count and the recent dates.",
        },
        {
          type: "p",
          text: "Source: [Google: Tips to improve your local ranking](https://support.google.com/business/answer/7091).",
        },
        {
          type: "callout",
          label: "No number here, on purpose",
          text: "We have not measured review growth for a client yet, so this post does not quote one. When we have a before and after, with dates, it goes on the [review page](/dog-groomer-review-management).",
        },
      ],
    },
    {
      id: "three-shortcuts",
      heading: "Three shortcuts that get reviews removed",
      blocks: [
        {
          type: "ol",
          items: [
            "**Only asking the happy ones.** Review gating, above. It is the most common thing sold as a feature in review software.",
            "**Offering something for it.** A discount, a free nail trim, a prize draw. Google prohibits offering incentives in exchange for a review, even an honest one.",
            "**Reviews from people who were not clients.** Staff, family, friends, or bought ones. That is fake engagement, and one removed batch can take real reviews with it.",
          ],
        },
        {
          type: "p",
          text: "Rewards for referrals are a different thing, and they are fine. The line is drawn in the [referral program guide](/blog/dog-grooming-referral-program).",
        },
      ],
    },
    {
      id: "reply",
      heading: "Then reply to them",
      blocks: [
        {
          type: "p",
          text: "Reply to every review, in a sentence or two. Thank the owner, name the dog, and stop. For a bad one, stay calm, do not argue the details in public, and ask them to call you. The next person reading is judging how you behave when something goes wrong.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Can I offer a discount for a Google review?",
      answer:
        "No. Google prohibits offering incentives, such as discounts on goods or services, in exchange for a review. That is true even if the review is honest. A reward for referring a friend is a different thing and is allowed.",
    },
    {
      question: "Is it OK to ask only my happy clients for a review?",
      answer:
        "No. Google's rules say a business may not selectively solicit positive reviews from customers. Ask every client the same way. If you are doing good work, the average takes care of itself.",
    },
    {
      question: "How many Google reviews does a dog groomer need?",
      answer:
        "Google does not publish a number, and anyone who quotes one is guessing. It says more reviews and positive ratings can help local ranking. In practice, look at the three groomers on the map for your town. You want a similar count, and newer dates.",
    },
    {
      question: "Should I ask in person or by text?",
      answer:
        "Both. Ask in person at pickup, when the dog looks great. Then text the link the same day, because nobody searches for your review page from memory.",
    },
  ],
  related: [
    { href: "/dog-groomer-review-management", label: "More Google reviews, done for you" },
    { href: "/google-business-profile-for-dog-groomers", label: "Your Google Business Profile" },
    { href: "/blog/dog-grooming-referral-program", label: "Referral program ideas" },
    { href: "/resources/how-to-rank-dog-grooming-business-on-google", label: "How to rank on Google" },
  ],
  cta: {
    title: "Want the asking set up for you?",
    body: "The review link, the wording, the text and the reply habit are part of the $297 a month. Book a short call and we will look at your profile's reviews with you.",
  },
};
