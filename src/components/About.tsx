import { site } from "@/data/site";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { Stars } from "./Stars";

const details = [
  {
    photo: "cup-mousumi",
    title: "A note on every cup",
    text: "Your name, a compliment and a fresh flower, written by hand at the counter.",
  },
  {
    photo: "garden-interior",
    title: "A garden on the ceiling",
    text: "Hanging flowers, glass orbs and filament bulbs over cobalt-blue tables.",
  },
  {
    photo: "night-ambience",
    title: "Umbrellas by the river",
    text: "Rainbow umbrellas and street-side stools when the evening cools down.",
  },
];

export function About() {
  return (
    <section id="story" aria-labelledby="story-title" className="section-y relative overflow-hidden bg-chalk text-ink">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-cobalt">Our story</p>
            <h2 id="story-title" className="h2 mt-3">
              A small cafe with a very large feeling.
            </h2>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-ink/75">
              <p>
                Cafe Uzan is a little white house with cobalt-blue windows on MG Road, a few steps from the
                Brahmaputra. It is built around the details people remember: warm greetings, comfort food after long
                days, and staff who make a drink feel personal.
              </p>
              <p>
                Every cup leaves the counter with your name, a handwritten line and a flower tucked into the band.
                People keep them.
              </p>
            </div>
            <a
              href={site.google.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-[0_10px_30px_-18px_rgba(10,15,31,0.5)] transition hover:-translate-y-0.5"
            >
              <span className="font-display text-4xl font-semibold">{site.google.rating}</span>
              <span className="text-sm leading-snug text-ink/70">
                <span className="block text-sign-deep">
                  <Stars rating={site.google.rating} />
                </span>
                on Google · {site.google.reviewCount} reviews
              </span>
            </a>
          </Reveal>

          <Reveal className="relative lg:col-span-7" delay={120}>
            <Picture
              photo="cafe-exterior"
              alt="Guests at Cafe Uzan's counter window under rainbow umbrellas"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(10,15,31,0.6)]"
              imgClassName="h-full w-full object-cover object-[50%_35%]"
            />
            <figure className="absolute -bottom-8 -left-2 w-[42%] max-w-[15rem] -rotate-6 rounded-md bg-white p-2 pb-9 shadow-[0_18px_40px_-14px_rgba(10,15,31,0.55)] sm:-left-6 sm:p-3 sm:pb-11">
              <Picture
                photo="golden-evening"
                alt="The UZAN sign lit up at dusk"
                sizes="240px"
                className="aspect-square overflow-hidden"
                imgClassName="h-full w-full object-cover object-[60%_15%]"
              />
              <figcaption className="absolute inset-x-0 bottom-1.5 text-center font-hand text-lg text-ink/80 sm:bottom-2.5 sm:text-xl">
                the real sign ✦
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-24">
          {details.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 90} className="group flex gap-4 sm:block">
              <Picture
                photo={d.photo}
                alt=""
                sizes="(min-width: 640px) 30vw, 96px"
                className="aspect-square w-24 shrink-0 overflow-hidden rounded-2xl sm:aspect-[4/3] sm:w-full"
                imgClassName="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="sm:mt-4">
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{d.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/70">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
