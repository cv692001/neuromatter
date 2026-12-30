import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useSEO, useJsonLd } from "@/hooks/use-seo";
import { OG_IMAGE, PAGE_SEO, absoluteUrl } from "@/lib/site-config";

const PAGE_PATH = "/top-5-neuromarketing-agencies-india";
const PAGE_URL = absoluteUrl(PAGE_PATH);

const TITLE =
  "Top 5 Neuromarketing Agencies in India: How Indian Brands Are Learning What Customers Really Respond To";

const sections = [
  {
    heading: "Why More Brands Are Turning to This",
    body: [
      "Indian brands face a tough problem. Ads cost more every year. Shoppers see thousands of messages a day. And most of them forget your brand within minutes.",
      "Old research methods struggle here. Surveys ask people to explain their choices. But people often do not know why they chose a brand. They guess, or they give the answer that sounds good.",
      "Neuromarketing takes a different route. It measures the body and brain while a person watches your ad or looks at your pack. No explanation needed. The signals show where attention rises, where feelings change, and where interest fades.",
      "This is why more founders, marketing heads, and agencies now look for proof, not opinion, before they spend a big budget on a campaign.",
      "India also has its own needs. Languages, cultures, and buying habits differ from city to city. A tool tested only on Western audiences may miss local cues. Labs that study Indian shoppers directly have an edge.",
    ],
  },
  {
    heading: "Neuromatter",
    body: [
      "Neuromatter is a homegrown initiative building India's first neuromarketing lab, and it suits D2C brands, FMCG companies, startups, and ad agencies that want to remove friction from advertising and lift conversions. Its approach is easy to explain. It does not ask customers what they think. It studies what happens in their minds.",
      "The team uses EEG, a method that records electrical signals from the brain, together with BCI technology and neuroscience analytics. Signals are read with millisecond precision while a person views your ad. That lets the team see which moments help and which moments hurt.",
      "People decide first and explain later. A shopper often feels something within a glance, and only then builds a reason. So the brand that wins that quick, quiet moment gets the sale. Neuromatter builds its work around this fact. It looks for decision friction, which is anything that makes a customer pause, doubt, or lose interest.",
      "The lab helps answer questions that surveys cannot. What causes last-minute hesitation before a purchase, which brand promise connects with your audience, and whether the viewer is remembering your brand or only the entertainment. Where people feel confused, overloaded, or tired. Whether a piece of creative will be remembered tomorrow, or forgotten. Why a well-tested campaign failed in the market. And which scene or message pushes purchase intent.",
      "What sets this lab apart is that it uses direct brain measurement, not guesses, it focuses on outcomes such as cost, conversions, and recall, not on science for its own sake, and it is built in India, so it studies the audience you actually sell to. Its strength is millisecond-level EEG insight tied to conversion and recall.",
    ],
  },
  {
    heading: "Xshesh",
    body: [
      "Xshesh NeuroMarketing Labs is a research lab based in Pune, and it suits brands that want brain-based research plus sensory branding, packaging, and culture-led go-to-market support. It serves Indian and global brands and is led by Anurag Salunke, a PhD scholar, and Dr. Divya Mahirchandani.",
      "The team reads consumer behaviour using EEG, eye tracking, and facial expression tracking. That gives brands a view of attention and emotion beyond what a survey can show.",
      "This lab suits brands that care about the full sensory experience of a product, not only the ad. It is a good fit for packaging reviews, spokesperson choices, and launch planning. As a newer lab, ask for recent project examples in your category before you commit. Its strength is sensory branding and NeuroPackaging backed by EEG, eye tracking, and facial coding.",
    ],
  },
  {
    heading: "Neurosensum",
    body: [
      "Neurosensum is a consumer neuroscience and research company with a footprint across Asia, including India, and it suits large brands and regional companies that need quick insight across several markets. It combines tools such as EEG, eye tracking, facial emotion analysis, and implicit association tests inside a technology platform built for speed.",
      "Speed is the main draw. Many neuromarketing studies take a long time to plan and report. A platform-led model can shorten that cycle, which helps brands that must decide on creative or packaging fast.",
      "The company works across food and beverage, personal care, and e-commerce categories. Its regional reach also helps companies that sell in more than one Asian market and want a single method across all of them. Its strength is fast delivery and multi-market consistency.",
    ],
  },
  {
    heading: "Ipsos",
    body: [
      "Ipsos is one of the world's largest research firms, and its India team suits multinationals and large domestic companies that want neuroscience linked to wider market research. It offers implicit and neuroscience-based methods inside a larger insight practice. Facial coding, eye tracking, and implicit association testing are typical tools in this space.",
      "The value lies in connection. Findings can sit beside brand tracking, segmentation, and campaign studies. That helps teams who need one clear story across many data sources.",
      "The trade-off is scope. Ipsos works mainly as a research partner. It delivers insight and reports, while a creative or media agency often carries out the changes. If you want research and action under one roof, a more focused specialist may fit better. Its strength is global methods joined with broad consumer research.",
    ],
  },
  {
    heading: "Nielsen",
    body: [
      "Nielsen offers consumer neuroscience services that measure attention, emotion, and memory as people watch ads, and it suits brands that spend heavily on TV and digital and want to test creative before launch. Tools commonly include EEG, eye tracking, and skin response.",
      "The big benefit is risk control. A weak ad that runs on national media wastes a large budget. Testing the creative first can catch problems early, when fixes are cheap.",
      "Nielsen's methods follow global standards, so results can be compared against wide benchmarks. This suits mass-market categories such as FMCG, telecom, and financial services. Its strength is large-scale ad testing with standard benchmarks.",
    ],
  },
  {
    heading: "Where It Helps Most",
    body: [
      "Neuromarketing helps any brand that sells to people. Some categories see faster gains.",
      "For FMCG and food, packs fight for a glance on a crowded shelf, and eye tracking and brain signals show which designs win that glance and which blend in. For beauty and personal care, shoppers buy a feeling as much as a product, so testing ads and pages shows which claims build trust and which sound like hype. For D2C and e-commerce, paid traffic is costly, and finding why visitors hesitate on a page can lift orders without raising ad spend.",
      "For banking and insurance, these products feel complex, so testing shows where people feel confused or anxious, and messages can become simpler and calmer. For entertainment and media, trailers and thumbnails compete for attention in seconds, and signals help teams see which moments hold viewers. For real estate and automotive, these are big purchases, and emotional response to showrooms, brochures, and ads can guide stronger launches.",
      "In each case, the lesson is the same. Test early, learn what the brain responds to, and fix the weak moments before you spend big.",
    ],
  },
  {
    heading: "Where Things Are Heading",
    body: [
      "The field is growing, and a few trends are worth watching. As more Indian labs open, brands gain access to studies built on Indian audiences, not borrowed from other markets. Portable headsets and webcam-based tools make small studies possible, which opens the door for startups and mid-sized brands.",
      "Teams now use software to speed up analysis and to predict how designs might perform. These tools help, but they work best when checked against real human data. Brands want clear links between testing and results, so labs that connect findings to sales, recall, and cost will stand out. Buyers also now ask how data is stored and how consent is handled, and the labs that explain this openly will be the ones people trust.",
      "If you plan your marketing ahead, building a habit of testing before launch is a smart move.",
    ],
  },
  {
    heading: "A Few Things People Usually Wonder About",
    body: [
      "The five labs in this piece are all strong options, and Neuromatter is the focus here because of its dedicated EEG lab and its focus on removing decision friction. What a lab like this actually does is measure how the brain and body react to ads, packaging, websites, and brand experiences, and then turn those signals into advice on what to change. That is different from a normal survey, which asks people what they think. Neuromarketing records what their brains and bodies do while they view something, which helps when people cannot explain, or do not want to explain, their real reactions.",
      "Cost depends on the tools, the sample size, and the report depth, so ask for a written scope and compare offers on the same basis. A focused ad test can take a few weeks, larger programs take longer, and platform-led labs often move faster. This is not only for big brands. Startups and D2C brands also use it, and a small test on one ad can prevent a costly mistake.",
      "EEG stands for electroencephalography. It records electrical activity from the brain through sensors on a headset, and shows how attention and emotion change from moment to moment. Used this way, it can help conversions, because by finding where viewers lose interest or feel doubt, you can fix those moments, which may lift conversions and cut wasted ad spend. And yes, it is ethical when used responsibly. Good labs use consent, protect data, and aim to make messages clearer, not to trick people.",
    ],
  },
  {
    heading: "Which One Fits You",
    body: [
      "The labs covered here do three things well. They measure with real science. They explain results in plain words. And they connect findings to business results.",
      "Neuromatter is the strongest pick here for brands that want to know why people respond the way they do, and what to change. Its EEG lab, its focus on decision friction, and its India-first approach are the reasons. The other four labs each bring real strengths. The right pick depends on your goals, your scale, and how much action you want from your partner.",
      "Start with one clear question. Test one ad or one page. Learn from the result, then grow from there.",
      "Choosing the right lab can feel confusing, especially when every lab claims to deliver growth and results. The best approach is to work with a team that truly understands customer psychology, behavioural science, and long-term business growth.",
    ],
  },
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-14 mb-5">
    {children}
  </h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground body-md mb-4">{children}</p>
);

const TopNeuromarketingAgenciesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSEO(PAGE_SEO[PAGE_PATH]);

  useJsonLd("blog-post-top-neuromarketing-agencies", {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: PAGE_SEO[PAGE_PATH].description,
    author: {
      "@type": "Person",
      name: "Tamil Mani",
    },
    publisher: {
      "@type": "Organization",
      name: "Neuromatter",
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
  });

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-24 md:pt-28 pb-14 md:pb-20 px-6 md:px-12 lg:px-20 bg-section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-sm text-section-dark-foreground/70">
                Neuromatter Blog
              </span>
            </div>
            <h1 className="heading-lg text-section-dark-foreground mb-4">
              {TITLE}
            </h1>
            <p className="body-md text-section-dark-foreground/60">
              By Tamil Mani &middot; Updated 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Article body */}
      <article className="section-padding bg-background">
        <div className="container-custom max-w-3xl mx-auto">
          <P>
            Some ads work, and no one can quite explain why. Others look perfect
            on paper and fall flat in the market. The difference is often
            invisible to a survey.
          </P>
          <P>
            Neuromarketing tries to see that difference directly. It measures
            how the brain and body react while someone watches an ad, looks at a
            pack, or browses a website, and then turns those signals into clear
            fixes. Neuromatter is the lab at the centre of this piece, because
            it runs a dedicated EEG lab built for Indian consumers and focuses
            on removing decision friction. The other labs covered here are
            Xshesh NeuroMarketing Labs, Neurosensum, Ipsos India, and Nielsen
            Consumer Neuroscience. Which one fits you depends on your budget,
            your category, and whether you need research only, or research plus
            action.
          </P>

          {sections.map((section) => (
            <section key={section.heading}>
              <H2>{section.heading}</H2>
              {section.body.map((paragraph, idx) => (
                <P key={idx}>{paragraph}</P>
              ))}
            </section>
          ))}

          <P>
            If you still have doubts or need help choosing the right lab for
            your business, feel free to contact me at{" "}
            <a
              href="mailto:tamilmani@neuromarketingspecialist.com"
              className="text-blue-600 underline hover:text-blue-700"
            >
              tamilmani@neuromarketingspecialist.com
            </a>
            . I will be happy to help you understand which lab or strategy best
            matches your business goals and marketing needs.
          </P>
        </div>
      </article>

      <Footer />
    </main>
  );
};

export default TopNeuromarketingAgenciesPage;
