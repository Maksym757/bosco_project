import React from "react";

type Mattress = {
    id: number;
    rank: number;
    brand: string;
    badge: string;
    score: number;
    scoreLabel: string;
    promo: string;
    bullets: string[];
};

type MattressCardProps = {
    item: Mattress;
};

const mattresses: Mattress[] = [
    {
        id: 1,
        rank: 1,
        brand: "Brand 1",
        badge: "Best Overall",
        score: 9.9,
        scoreLabel: "Outstanding",
        promo: "FLASH Sale | Up To 50% OFF + Gifts!",
        bullets: [
            "Hybrid memory with long lasting support",
            "Luxury hybrid construction",
            "365-Night Sleep trial & free Shipping",
            "Lifetime warranty",
            "As low as 0% financing with affirm",
        ],
    },
    {
        id: 2,
        rank: 2,
        brand: "Brand 2",
        badge: "Best Value",
        score: 9.7,
        scoreLabel: "Outstanding",
        promo: "Spring Savings | Up to 50% OFF!",
        bullets: [
            "Award-Winning Comfort",
            "Great value memory foam mattress",
            "365-Night Home Trial",
            "Free Shipping",
            "Forever warranty",
        ],
    },
    {
        id: 3,
        rank: 3,
        brand: "Brand 3",
        badge: "Best Luxury",
        score: 9.5,
        scoreLabel: "Excellent",
        promo: "Limited Sale | Up To $300 OFF",
        bullets: [
            "America’s best selling online luxury innerspring",
            "365-night home trial",
            "Lifetime warranty",
            "Free white glove delivery",
        ],
    },
    {
        id: 4,
        rank: 4,
        brand: "Brand 4",
        badge: "Premium Hybrid",
        score: 9.5,
        scoreLabel: "Excellent",
        promo: "Presidents Day Sale! 25% OFF + 2 Free Pillows",
        bullets: [
            "Premium hybrid with cooling technology",
            "Customizable firmness options",
            "Free shipping",
            "100 night trial",
        ],
    },
    {
        id: 5,
        rank: 5,
        brand: "Brand 5",
        badge: "Cooling Hybrid",
        score: 9.4,
        scoreLabel: "Great",
        promo: "Presidents Day Sale! 30% OFF Mattresses",
        bullets: [
            "Luxury bed in box mattress",
            "Multiple firmness options",
            "Cooling features",
            "120-Night home trial",
        ],
    },
    {
        id: 6,
        rank: 6,
        brand: "Brand 6",
        badge: "Budget Hybrid",
        score: 9.4,
        scoreLabel: "Great",
        promo: "Spring Savings | Up to 50% OFF!",
        bullets: [
            "Affordable hybrid mattress",
            "Steel Coils & Gel Memory Foam",
            "6 Layers & 12\" Height",
            "Excellent Edge Support",
        ],
    },
    {
        id: 7,
        rank: 7,
        brand: "Brand 7",
        badge: "High-End Hybrid",
        score: 9.3,
        scoreLabel: "Great",
        promo: "Presidents Day Sale! 35% Off + 2 FREE Pillows",
        bullets: [
            "High End Hybrid for all body weights",
            "Three firmness levels",
            "Works for all body types",
            "120 night trial & limited lifetime warranty",
        ],
    },
    {
        id: 8,
        rank: 8,
        brand: "Brand 8",
        badge: "Spine Alignment",
        score: 9.2,
        scoreLabel: "Great",
        promo: "Presidents Day Sale! 35% OFF + FREE Pillows",
        bullets: [
            "Industry recognized for Spine Alignment",
            "Pressure relief for back pain",
            "Limited lifetime warranty",
            "120-night home trial",
        ],
    },
    {
        id: 9,
        rank: 9,
        brand: "Brand 9",
        badge: "Best Budget",
        score: 9.2,
        scoreLabel: "Great",
        promo: "Spring Sale! Up To 60% OFF",
        bullets: [
            "High value comfort at a low price",
            "Award winning budget mattress",
            "180-Night home trial",
            "Free shipping & returns",
        ],
    },
    {
        id: 10,
        rank: 10,
        brand: "Brand 10",
        badge: "Cooling Foam",
        score: 9.0,
        scoreLabel: "Good",
        promo: "Flash Sale! Save 35% on all Mattresses",
        bullets: [
            "Refreshingly cool memory foam mattress",
            "Multiple firmness options",
            "Cooling cover",
            "Free shipping",
        ],
    },
];

const MattressCard: React.FC<MattressCardProps> = ({ item }) => {
    return (
        <article className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 lg:p-5 flex flex-col gap-4 lg:grid lg:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,2.2fr)_auto] lg:items-center">
            {/* Rank */}
            <div className="flex items-center gap-2 lg:flex-col lg:items-center">
                <div className="w-9 h-9 rounded-full border border-amber-400 flex items-center justify-center text-sm font-semibold text-slate-800 bg-amber-50">
                    {item.rank}
                </div>
                <span className="text-xs font-medium uppercase tracking-wide text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    {item.badge}
                </span>
            </div>

            {/* Brand */}
            <div className="flex items-center gap-3">
                <div className="w-16 h-10 rounded-md bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-500 uppercase">
                    Logo
                </div>
                <div>
                    <h3 className="text-base font-semibold text-slate-900">
                        {item.brand}
                    </h3>
                    <p className="text-xs text-slate-500">Online Mattress Brand</p>
                </div>
            </div>

            {/* Features */}
            <div className="space-y-1">
                <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">
                    {item.promo}
                </p>
                <ul className="mt-1 space-y-1 text-sm text-slate-700">
                    {item.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Score + CTA */}
            <div className="flex lg:flex-col items-end lg:items-stretch gap-3">
                <div className="flex flex-col items-end lg:items-center gap-1">
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-slate-900">
                            {item.score}
                        </span>
                        <span className="text-xs text-slate-500">/ 10</span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                        {item.scoreLabel}
                    </span>
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <a
                        href="#"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex justify-center items-center rounded-full bg-sky-700 text-white text-sm font-semibold py-2 px-4 hover:bg-sky-800 transition-colors"
                    >
                        CHECK PRICE
                    </a>
                    <div className="flex justify-between gap-2 text-xs text-sky-700 font-semibold">
                        <a href="#" className="hover:underline">
                            Full Review
                        </a>
                        <a href="#" className="hover:underline">
                            Visit Site
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
};

const MattressPage: React.FC = () => {
    const topChoice = mattresses[0];

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Header */}
            <header className="bg-slate-900 text-white">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                            Mattress<span className="text-amber-400">Verdict</span>
                        </h1>
                        <p className="text-xs text-slate-300">
                            Top 10 Best Mattresses · Updated March 2025
                        </p>
                    </div>
                    <p className="text-[11px] md:text-xs text-slate-300 max-w-md">
                        Disclosure: We receive referral fees from the brands listed below.
                        This helps us fund our mattress reviews and comparison charts.
                    </p>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-6xl mx-auto px-4 py-6 md:py-8">
                {/* Title */}
                <div className="mb-4 md:mb-6">
                    <h2 className="text-lg md:text-xl font-semibold text-slate-900">
                        Top 10 Best Mattresses
                    </h2>
                    <p className="text-sm text-slate-600">
                        You will spend a third of your life on a mattress. We review the
                        best mattresses you can buy online in 2025.
                    </p>
                </div>

                {/* List */}
                <div className="space-y-4">
                    {mattresses.map((item) => (
                        <MattressCard key={item.id} item={item} />
                    ))}
                </div>

                {/* Our Top Choice */}
                <section className="mt-8 mb-10">
                    <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-3">
                        Our Top Choice
                    </h3>
                    <MattressCard item={topChoice} />
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 text-xs">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div className="flex flex-wrap gap-3">
                        <a href="#" className="hover:underline">
                            Terms
                        </a>
                        <a href="#" className="hover:underline">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:underline">
                            Privacy Rights Policy
                        </a>
                        <a href="#" className="hover:underline">
                            Disclaimer
                        </a>
                        <a href="#" className="hover:underline">
                            How We Rate
                        </a>
                        <a href="#" className="hover:underline">
                            Contact
                        </a>
                        <a href="#" className="hover:underline">
                            About
                        </a>
                    </div>
                    <p>© 2025 All Rights Reserved</p>
                </div>
            </footer>
        </div>
    );
};

export default MattressPage;
