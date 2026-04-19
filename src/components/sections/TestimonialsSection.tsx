"use client";

import { motion } from "framer-motion";
import { TestimonialsColumn, type Testimonial } from "@/components/ui/testimonials-column";

const testimonials: Testimonial[] = [
  {
    text: "My first flight was pure adrenaline. The instructors made me feel safe while I literally floated on air — I still can't stop talking about it.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Priya Nair",
    role: "First-Time Flyer",
  },
  {
    text: "The tunnel is world-class. I moved from tentative belly flying to dynamic transitions in three sessions. Coaching here is on another level.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Arjun Mehta",
    role: "Sport Flyer",
  },
  {
    text: "We booked iFLY for our company offsite. Team bonding, real thrill, zero risk. Everyone is still talking about it weeks later.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Riya Kapoor",
    role: "HR Lead, Fintech",
  },
  {
    text: "As a parent I was nervous, but watching my 8-year-old's face light up as he flew is a memory I'll never forget. Truly for all ages.",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    name: "Vikram Shah",
    role: "Dad of Two",
  },
  {
    text: "Did my birthday here. Balloons are overrated — flying in a wind tunnel with my crew was hands down the most fun party I've had.",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    name: "Anaya Sharma",
    role: "Creator",
  },
  {
    text: "Training for our national team is finally possible on home ground. The airflow is stable, the debrief monitors are crisp. Game changer.",
    image: "https://randomuser.me/api/portraits/men/17.jpg",
    name: "Rohan Iyer",
    role: "Competitive Flyer",
  },
  {
    text: "As an instructor I've flown in multiple tunnels globally. iFLY India's build quality and safety protocols match the best I've seen.",
    image: "https://randomuser.me/api/portraits/women/76.jpg",
    name: "Meera Das",
    role: "Certified Instructor",
  },
  {
    text: "Brought my school group for a physics-in-action field trip. Kids learned about lift and drag by experiencing it. Wildly educational.",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    name: "Karan Reddy",
    role: "Physics Teacher",
  },
  {
    text: "The experience is immaculately produced — from the safety briefing to the slow-mo replay at the end. Premium at every touchpoint.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Isha Menon",
    role: "Travel Journalist",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 lg:py-32">
      <motion.div
        initial={{ opacity: 1, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto flex max-w-[620px] flex-col items-center px-6 text-center lg:px-12"
      >
        <span className="inline-flex items-center gap-2 border border-brown/20 px-4 py-1.5 font-barlow text-[11px] font-black uppercase tracking-[0.3em] text-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          Flyers
        </span>

        <h2 className="mt-6 font-barlow text-4xl font-black uppercase leading-[0.95] tracking-[-0.01em] text-brown sm:text-5xl md:text-6xl">
          What our flyers say
        </h2>
        <p className="mt-5 max-w-xl font-barlow text-lg leading-relaxed text-brown/60">
          First-timers, sport flyers, families and teams — real stories from the tunnel floor.
        </p>
      </motion.div>

      <div className="relative mt-12 flex max-h-[740px] w-full justify-center gap-6 overflow-hidden lg:mt-16">
        <TestimonialsColumn testimonials={firstColumn} duration={18} />
        <TestimonialsColumn
          testimonials={secondColumn}
          className="hidden md:block"
          duration={22}
        />
        <TestimonialsColumn
          testimonials={thirdColumn}
          className="hidden lg:block"
          duration={20}
        />
      </div>
    </section>
  );
}
