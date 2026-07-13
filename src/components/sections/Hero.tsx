"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Countdown } from "./Countdown";
import { site } from "@/lib/site";
import { EASE } from "@/lib/motion";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };
  const item: Variants = reduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE },
        },
      };

  return (
    <section className="bg-grid relative overflow-hidden">
      {/* ambient background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src="/image.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="animate-aurora absolute left-1/2 top-[-10%] h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(125,211,252,0.20),transparent)] blur-2xl" />
        <div className="absolute right-[-10%] top-1/3 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.18),transparent)] blur-2xl" />
        {/* fade the photo into the page background, top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pt-28 pb-20 text-center sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex w-full flex-col items-center"
        >
          <motion.div variants={item}>
            <Badge>Регистрация открыта • Астана, Казахстан</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
          >
            Impact<span className="text-gradient">Lab</span> Hackathon
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted sm:text-xl md:text-2xl"
          >
            Собери команду, реши реальную проблему здравоохранения и
            презентуй проект перед жюри. Новые знакомства, менторы,
            сертификаты и призы — атмосфера настоящего стартап-соревнования.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button href={site.applyUrl} external size="lg">
              Зарегистрироваться
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Button>
            <Button href="#timeline" variant="secondary" size="lg">
              Как это работает
            </Button>
          </motion.div>

          {/* The countdown — visual center of the page */}
          <motion.div variants={item} className="mt-16 w-full sm:mt-20">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-faint">
              До закрытия регистрации осталось
            </p>
            <Countdown />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
