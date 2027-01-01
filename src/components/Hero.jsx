
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@heroui/react";

const slides = [
    {
        tag: "A world of stories awaits",
        title: "Discover & Read",
        highlight: "Original Ebooks",
        description: "Find your next favourite story among books written by creative minds.",
        colors: "from-[#17152f] to-[#494080]",
        books: [
            ["1984", "George Orwell", "DYSTOPIAN FICTION", "bg-[#e7d8bc]", "text-[#382d25]", "-rotate-6"],
            ["THE GREAT GATSBY", "F. Scott Fitzgerald", "A CLASSIC NOVEL", "bg-[#173d3b]", "text-[#f1dba8]", "rotate-0"],
            ["THE ALCHEMIST", "Paulo Coelho", "AN INSPIRING STORY", "bg-[#c5a46b]", "text-[#30251d]", "rotate-6"],
        ],
    },
    {
        tag: "Explore a world of imagination",
        title: "Discover New",
        highlight: "Worlds & Stories",
        description: "Explore captivating ebooks, discover talented writers, and find stories that inspire your imagination.",
        colors: "from-[#101e35] to-[#315b79]",
        books: [
            ["THE TIME MACHINE", "H. G. Wells", "SCIENCE FICTION", "bg-[#d8e2dc]", "text-[#263c3a]", "-rotate-6"],
            ["THE HOBBIT", "J. R. R. Tolkien", "FANTASY", "bg-[#b5c3a0]", "text-[#263526]", "rotate-0"],
            ["MOBY DICK", "Herman Melville", "ADVENTURE", "bg-[#d4c2a3]", "text-[#42382b]", "rotate-6"],
        ],
    },
    {
        tag: "For the love of reading",
        title: "Every Book",
        highlight: "Opens a New World",
        description: "Explore meaningful stories, discover talented writers, and enjoy reading your way.",
        colors: "from-[#302044] to-[#754b72]",
        books: [
            ["PRIDE & PREJUDICE", "Jane Austen", "CLASSIC FICTION", "bg-[#e6d6d2]", "text-[#593c48]", "-rotate-6"],
            ["THE OLD MAN AND THE SEA", "Ernest Hemingway", "LITERARY FICTION", "bg-[#c7d5d1]", "text-[#304b4b]", "rotate-0"],
            ["ANIMAL FARM", "George Orwell", "SATIRICAL FICTION", "bg-[#e0c5a0]", "text-[#493326]", "rotate-6"],
        ],
    },
];

export default function Hero() {
    const router = useRouter();
    const [active, setActive] = useState(0);

    const next = () => setActive((prev) => (prev + 1) % slides.length);
    const previous = () => setActive((prev) => (prev - 1 + slides.length) % slides.length);

    useEffect(() => {
        const timer = setInterval(() => {
            setActive((prev) => (prev + 1) % slides.length);
        }, 5500);

        return () => clearInterval(timer);
    }, []);

    const slide = slides[active];

    return (
        <section className={`relative flex min-h-[620px] flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${slide.colors} px-6 pb-24 pt-10 text-white transition-colors duration-700 sm:min-h-[640px] md:h-[600px] md:min-h-0 md:px-12 md:pt-12 lg:px-16`}>
            <div className="grid flex-1 items-center gap-8 md:grid-cols-2">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -18 }}
                        transition={{ duration: 0.4 }}
                        className="flex min-h-[280px] flex-col justify-center md:min-h-[340px]"
                    >
                        <span className="text-sm font-medium tracking-wide text-violet-200">
                            {slide.tag}
                        </span>

                        <h1 className="mt-6 max-w-xl font-serif text-4xl font-bold leading-tight sm:text-5xl md:text-5xl lg:text-6xl">
                            {slide.title}
                            <span className="mt-2 block text-violet-300">{slide.highlight}</span>
                        </h1>

                        <p className="mt-5 max-w-md leading-7 text-white/70">
                            {slide.description}
                        </p>

                        <Button
                            size="lg"
                            className="mt-7 w-fit bg-white font-semibold text-indigo-950"
                            onPress={() => router.push("/browse")}
                        >
                            Browse Ebooks →
                        </Button>
                    </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -25 }}
                        transition={{ duration: 0.45 }}
                        className="flex h-[280px] items-center justify-center gap-2 sm:h-[320px] md:h-[360px]"
                    >
                        {slide.books.map(([title, author, genre, color, text, rotate], i) => (
                            <motion.div
                                key={title}
                                whileHover={{ y: -10, rotate: 0 }}
                                className={`relative flex aspect-[2/3] w-[30%] max-w-[155px] flex-col justify-between overflow-hidden p-3 shadow-2xl sm:p-4 ${color} ${text} ${rotate} ${i === 1 ? "z-10 scale-110" : ""}`}
                            >
                                <div>
                                    <p className="text-[7px] font-bold tracking-[0.2em] opacity-70 sm:text-[9px]">{genre}</p>
                                    <div className="mt-3 h-px w-8 bg-current opacity-40" />
                                </div>

                                <div>
                                    <h3 className="font-serif text-lg font-bold leading-tight sm:text-2xl">{title}</h3>
                                    <p className="mt-2 text-[9px] opacity-70 sm:text-xs">{author}</p>
                                </div>

                                <div className="absolute right-3 top-1/2 h-16 w-px -translate-y-1/2 bg-current opacity-10" />
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="mt-10 flex shrink-0 items-center justify-between border-t border-white/10 pt-6">
                <div className="flex items-center gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`h-1.5 rounded-full transition-all ${active === i ? "w-8 bg-white" : "w-2 bg-white/40"}`}
                        />
                    ))}
                </div>



                <div className="flex gap-3">
                    <button
                        onClick={previous}
                        aria-label="Previous slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xl transition hover:bg-white hover:text-indigo-950"
                    >
                        ‹
                    </button>

                    <button
                        onClick={next}
                        aria-label="Next slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xl transition hover:bg-white hover:text-indigo-950"
                    >
                        ›
                    </button>
                </div>

            </div>
        </section>
    );
}
