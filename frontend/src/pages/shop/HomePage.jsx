import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Globe,
  Heart,
  HeartHandshake,
  Mail,
  MapPin,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';

import Button from '../../components/ui/Button';
import useCartStore from '../../store/cartStore';
import Reveal from '../../components/home/Reveal';
import AnimatedCounter from '../../components/home/AnimatedCounter';
import SpotlightCard from '../../components/home/SpotlightCard';
import ScrollProgress from '../../components/home/ScrollProgress';
import MakersCarousel from '../../components/home/MakersCarousel';
import CraftImage from '../../components/home/CraftImage';
import PassportDemo from '../../components/home/PassportDemo';
import Testimonials from '../../components/home/Testimonials';
import FAQ from '../../components/home/FAQ';
import JourneyTabs from '../../components/home/JourneyTabs';

const WISHLIST_KEY = 'craft-wishlist';

const HERO_WORDS = [
  "Maker's Hands.",
  'Himalayan Looms.',
  'Bhaktapur Kilns.',
  'Patan Silver.',
];

const FALLBACK_PRODUCTS = [
  {
    _id: 'demo-1',
    name: 'Dhaka Topi',
    category: 'Textile',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Dhaka_Topi_on_Display_at_Patan_Durbar_Square.jpg/1280px-Dhaka_Topi_on_Display_at_Patan_Durbar_Square.jpg',
    artisanName: 'Maya Gurung',
    artisanLocation: 'Palpa',
    artisanStory:
      'I have been weaving Dhaka for 20 years, continuing the legacy of my ancestors.',
    price: 1200,
    rating: 4.9,
    inStock: true,
  },
  {
    _id: 'demo-2',
    name: 'Pashmina Shawl',
    category: 'Textile',
    imageUrl:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Sita Tamang',
    artisanLocation: 'Kathmandu',
    artisanStory:
      'Each shawl is handwoven with care, using wool sourced directly from Himalayan herders.',
    price: 4500,
    rating: 4.8,
    inStock: true,
  },
  {
    _id: 'demo-3',
    name: 'Handmade Clay Vase',
    category: 'Pottery',
    imageUrl:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Ram Bahadur Prajapati',
    artisanLocation: 'Bhaktapur',
    artisanStory:
      'Pottery is in our blood. My family has been shaping clay in Bhaktapur for five generations.',
    price: 2000,
    rating: 4.7,
    inStock: true,
  },
  {
    _id: 'demo-4',
    name: 'Wooden Buddha Statue',
    category: 'Wood Craft',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Wood_Carving_Patan_Durbar_Gate_Window_Patan_Durbar_Square_Patan_Lalitpur_Nepal_Rajesh_Dhungana.jpg/1280px-Wood_Carving_Patan_Durbar_Gate_Window_Patan_Durbar_Square_Patan_Lalitpur_Nepal_Rajesh_Dhungana.jpg',
    artisanName: 'Nima Sherpa',
    artisanLocation: 'Lalitpur',
    artisanStory:
      'Wood carving is a meditative process for me. Every detail reflects inner peace.',
    price: 3800,
    rating: 5.0,
    inStock: true,
  },
  {
    _id: 'demo-5',
    name: 'Mithila Painting',
    category: 'Traditional Art',
    imageUrl:
      'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Sunita Jha',
    artisanLocation: 'Janakpur',
    artisanStory:
      'Mithila art is how we tell our stories and express our devotion and daily life.',
    price: 2800,
    rating: 4.9,
    inStock: true,
  },
  {
    _id: 'demo-6',
    name: 'Bamboo Doko Basket',
    category: 'Bamboo Craft',
    imageUrl:
      'https://images.unsplash.com/photo-1596548438137-d51ea5c83ca5?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Pemba Rai',
    artisanLocation: 'Kaski',
    artisanStory:
      'Sustainably harvested bamboo woven with techniques passed down from my father.',
    price: 1500,
    rating: 4.8,
    inStock: true,
  },
  {
    _id: 'demo-7',
    name: 'Handmade Silver Earrings',
    category: 'Jewelry',
    imageUrl:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Laxmi Shakya',
    artisanLocation: 'Patan',
    artisanStory:
      'The craft of silver making in Patan is centuries old. I aim to keep this art alive.',
    price: 2200,
    rating: 4.9,
    inStock: true,
  },
  {
    _id: 'demo-8',
    name: 'Felt Handbag',
    category: 'Felt Craft',
    imageUrl:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
    artisanName: 'Anisha Gurung',
    artisanLocation: 'Kathmandu',
    artisanStory:
      'Creating with felt allows for vibrant colors and provides a sustainable living for women in our community.',
    price: 1800,
    rating: 4.7,
    inStock: true,
  },
];

const MARQUEE_ITEMS = [
  'Handwoven Textiles',
  'Bhaktapur Pottery',
  'Patan Silver',
  'Thangka Art',
  'Dhaka Weaving',
  'Bamboo Craft',
  'Himalayan Pashmina',
  'Newari Wood Carving',
  'Felt Craft',
  'Mithila Painting',
];

const STATS = [
  { value: 250, suffix: '+', label: 'Verified artisans', icon: BadgeCheck },
  { value: 1200, suffix: '+', label: 'Handmade products', icon: Sparkles },
  { value: 45, suffix: '', label: 'Districts connected', icon: MapPin },
  { value: 5000, suffix: '+', label: 'Happy buyers', icon: HeartHandshake },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Verified authenticity',
    description:
      'Every listing carries a Craft Passport. Scan it to meet the maker, trace the origin, and read the story behind the piece.',
    link: '/how-it-works',
    linkLabel: 'See verification',
  },
  {
    icon: HeartHandshake,
    title: 'Fair trade, in the open',
    description:
      'No hidden middlemen. A transparent price breakdown shows exactly what the artisan earns, what materials cost, and what we keep.',
    link: '/about-us',
    linkLabel: 'Our promise',
  },
  {
    icon: Globe,
    title: 'Rooted in Nepal',
    description:
      '45 districts. Countless traditions. One direct line from the workshop to your doorstep — carrying heritage forward with every order.',
    link: '/marketplace',
    linkLabel: 'Explore origins',
  },
];

const CONFETTI = [
  { color: '#d97745', dx: '-92px', dy: '-128px', rot: '220deg' },
  { color: '#f2c4ac', dx: '-58px', dy: '-168px', rot: '120deg' },
  { color: '#faf9f7', dx: '-20px', dy: '-140px', rot: '-160deg' },
  { color: '#d97745', dx: '18px', dy: '-176px', rot: '260deg' },
  { color: '#d3c7b0', dx: '56px', dy: '-132px', rot: '90deg' },
  { color: '#f2c4ac', dx: '94px', dy: '-158px', rot: '-220deg' },
  { color: '#faf9f7', dx: '126px', dy: '-104px', rot: '180deg' },
  { color: '#d97745', dx: '-126px', dy: '-92px', rot: '-90deg' },
  { color: '#e9a07d', dx: '-86px', dy: '-196px', rot: '300deg' },
  { color: '#d3c7b0', dx: '76px', dy: '-198px', rot: '-120deg' },
  { color: '#f2c4ac', dx: '140px', dy: '-150px', rot: '40deg' },
  { color: '#faf9f7', dx: '-146px', dy: '-148px', rot: '240deg' },
];

const productHref = (product) =>
  product._id?.startsWith('demo-') ? '/marketplace' : `/product/${product._id}`;

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [savedIds, setSavedIds] = useState([]);
  const [heroQuery, setHeroQuery] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);

  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const makersRef = useRef(null);
  const journeyRef = useRef(null);

  /* ---------------------------------------------------------------- */
  /*  Data                                                            */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        if (cancelled) return;

        if (Array.isArray(data) && data.length) {
          const usable = data.filter((product) => !product.isUnderReview);
          setProducts(usable.length ? usable.slice(0, 8) : FALLBACK_PRODUCTS);
        } else {
          setProducts(FALLBACK_PRODUCTS);
        }
      } catch (error) {
        console.error('Error fetching products', error);
        if (!cancelled) setProducts(FALLBACK_PRODUCTS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      if (Array.isArray(stored)) setSavedIds(stored);
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = setInterval(() => {
      setWordIndex((current) => (current + 1) % HERO_WORDS.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  /* ---------------------------------------------------------------- */
  /*  Derived data                                                    */
  /* ---------------------------------------------------------------- */

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  );

  const visibleProducts = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? products
        : products.filter((product) => product.category === activeCategory);
    return list.slice(0, 8);
  }, [products, activeCategory]);

  const makers = useMemo(() => {
    const seen = new Set();
    return products
      .filter((product) => {
        if (seen.has(product.artisanName)) return false;
        seen.add(product.artisanName);
        return true;
      })
      .slice(0, 6)
      .map((product) => ({
        key: product.artisanName,
        name: product.artisanName,
        location: product.artisanLocation,
        story: product.artisanStory,
        category: product.category,
        image: product.imageUrl,
        href: productHref(product),
      }));
  }, [products]);

  /* ---------------------------------------------------------------- */
  /*  Interactions                                                    */
  /* ---------------------------------------------------------------- */

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeroMove = (event) => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handleHeroLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  const submitHeroSearch = (event) => {
    event.preventDefault();
    const query = heroQuery.trim();
    navigate(query ? `/marketplace?keyword=${encodeURIComponent(query)}` : '/marketplace');
  };

  const addProductToCart = (product) => {
    addToCart({
      product: product._id,
      name: product.name,
      imageUrl: product.imageUrl,
      priceAtPurchase: product.price,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart`);
  };

  const toggleWishlist = (product) => {
    const exists = savedIds.includes(product._id);
    const next = exists
      ? savedIds.filter((id) => id !== product._id)
      : [...savedIds, product._id];

    setSavedIds(next);
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    toast.success(exists ? 'Removed from your wishlist' : 'Saved to your wishlist');
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    toast.success('You are on the list — welcome to the movement!');
  };

  return (
    <>
      <ScrollProgress />

      <div className="-mt-8 pb-14 font-sans">
        {/* ---------------------------------------------------------- */}
        {/*  HERO                                                      */}
        {/* ---------------------------------------------------------- */}
        <section
          ref={heroRef}
          onMouseMove={handleHeroMove}
          onMouseLeave={handleHeroLeave}
          className="relative mt-2 overflow-hidden rounded-[2rem] bg-craft-900 text-white shadow-[0_45px_120px_-60px_rgba(44,41,38,0.9)] sm:rounded-[2.5rem]"
        >
          <div className="hero-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-[130px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-48 right-1/3 h-[30rem] w-[30rem] rounded-full bg-accent-300/10 blur-[140px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-accent/10 via-transparent to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 grid gap-12 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-16">
            {/* Copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-200 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                The artisan marketplace
              </span>

              <h1 className="mt-6 font-display text-[clamp(1.65rem,7vw,2.35rem)] font-semibold leading-[1.02] tracking-tight text-craft-50 sm:text-5xl lg:text-[2.85rem] xl:text-[3.75rem]">
                <span className="block whitespace-nowrap">Direct from the</span>
                <span className="mt-1 block h-[1.15em] overflow-hidden">
                  <span key={wordIndex} className="hero-word block whitespace-nowrap text-accent-300">
                    {HERO_WORDS[wordIndex]}
                  </span>
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-craft-200 sm:text-lg">
                Empowering Nepali craftsmen by eliminating middlemen. Discover verified
                handmade goods with 100% transparent pricing and the stories behind them.
              </p>

              {/* Search */}
              <form onSubmit={submitHeroSearch} className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-craft-400" />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(event) => setHeroQuery(event.target.value)}
                    placeholder="Search crafts, artisans, districts..."
                    aria-label="Search the marketplace"
                    className="h-12 w-full rounded-full border border-white/15 bg-white/10 pl-11 pr-4 text-sm text-white placeholder:text-craft-300 backdrop-blur-md transition-colors focus:border-accent-300 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent-300/40"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-12 shrink-0 rounded-full border-transparent bg-accent px-7 text-sm font-semibold text-white shadow-lg shadow-accent/25 hover:bg-accent-hover"
                >
                  Search crafts
                </Button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/marketplace"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent-200"
                >
                  Browse the marketplace
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  type="button"
                  onClick={() => scrollToSection(journeyRef)}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-craft-300 transition-colors hover:text-white"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-accent group-hover:bg-accent">
                    <Play className="h-3 w-3 fill-current" />
                  </span>
                  How it works
                </button>
              </div>

              {/* Social proof */}
              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex -space-x-2.5">
                  {['MG', 'ST', 'RB', 'NS'].map((initials) => (
                    <span
                      key={initials}
                      className="grid h-9 w-9 place-items-center rounded-full border-2 border-craft-900 bg-gradient-to-br from-accent-300 to-accent-600 text-[10px] font-bold text-white"
                    >
                      {initials}
                    </span>
                  ))}
                  <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-craft-900 bg-craft-50 text-[10px] font-bold text-craft-900">
                    5k+
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-0.5" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-accent-300 text-accent-300" />
                    ))}
                  </div>
                  <p className="mt-1 text-xs font-medium text-craft-300">
                    Loved by 5,000+ buyers · 250+ verified makers
                  </p>
                </div>
              </div>

              {/* Mobile visual */}
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-xl lg:hidden">
                <img
                  src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop"
                  alt="Hand-thrown clay pottery from Bhaktapur"
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-craft-900/80 via-craft-900/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-md">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-craft-300">
                      Verified artisan
                    </p>
                    <p className="text-xs font-semibold text-white">Maya Gurung · Palpa</p>
                  </div>
                  <span className="rounded-full bg-accent px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                    100% handmade
                  </span>
                </div>
              </div>
            </div>

            {/* Collage */}
            <div className="relative mx-auto hidden w-full max-w-md lg:block">
              <div
                className="parallax-layer relative z-10 aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl"
                style={{ '--depth': 9 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1200&auto=format&fit=crop"
                  alt="Hand-thrown clay pottery from Bhaktapur"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-craft-900/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div
                className="parallax-layer absolute -bottom-8 -left-10 z-20 w-40 overflow-hidden rounded-2xl border-4 border-craft-900 shadow-xl sm:w-48"
                style={{ '--depth': -18 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop"
                  alt="Handwoven Himalayan pashmina"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="animate-float absolute -left-6 top-8 z-20 max-w-[200px] rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xl">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-400/20 text-green-300">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Verified artisan</p>
                    <p className="text-[10px] text-craft-300">Maya Gurung · Palpa</p>
                  </div>
                </div>
              </div>

              <div className="animate-float-soft absolute -right-5 bottom-16 z-20 w-56 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-craft-300">
                  Artisan receives
                </p>
                <p className="font-display text-2xl font-semibold text-white">
                  NPR 900 <span className="text-sm font-normal text-craft-300">/ 1,200</span>
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-3/4 rounded-full bg-accent-300" />
                </div>
                <p className="mt-2 text-[10px] text-craft-300">75% goes straight to the maker</p>
              </div>

              <div className="absolute -right-9 -top-8 z-20">
                <div className="animate-spin-slow">
                  <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label="Handmade in Nepal, fair trade, 100%">
                    <defs>
                      <path
                        id="craftStampPath"
                        d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="56" fill="#faf9f7" />
                    <text
                      className="fill-craft-900 text-[9px] font-semibold uppercase"
                      letterSpacing="2.6"
                    >
                      <textPath href="#craftStampPath">
                        Handmade in Nepal · Fair Trade ·
                      </textPath>
                    </text>
                    <text
                      x="60"
                      y="58"
                      textAnchor="middle"
                      className="fill-accent text-[15px] font-bold"
                    >
                      100%
                    </text>
                    <text
                      x="60"
                      y="72"
                      textAnchor="middle"
                      className="fill-craft-700 text-[7px] font-semibold uppercase"
                      letterSpacing="1"
                    >
                      Handmade
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/*  MARQUEE                                                   */}
        {/* ---------------------------------------------------------- */}
        <section
          className="marquee mt-9 overflow-hidden border-y border-craft-200 py-4"
          aria-label="Craft traditions on CraftConnect"
        >
          <div className="marquee-track flex w-max items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.24em] text-craft-500"
                aria-hidden={index >= MARQUEE_ITEMS.length}
              >
                {item}
                <span className="h-1.5 w-1.5 rotate-45 bg-accent/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </section>

        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
          {/* -------------------------------------------------------- */}
          {/*  STATS                                                    */}
          {/* -------------------------------------------------------- */}
          <Reveal>
            <section
              className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-craft-200 bg-craft-200 lg:grid-cols-4"
              aria-label="CraftConnect in numbers"
            >
              {STATS.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group bg-white p-6 transition-colors duration-300 hover:bg-craft-50 sm:p-8"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-semibold text-craft-300">
                        0{index + 1}
                      </span>
                    </div>
                    <AnimatedCounter
                      end={stat.value}
                      suffix={stat.suffix}
                      className="font-display text-3xl font-semibold text-craft-900 sm:text-4xl"
                    />
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-craft-500">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </section>
          </Reveal>

          {/* -------------------------------------------------------- */}
          {/*  VALUES                                                   */}
          {/* -------------------------------------------------------- */}
          <section>
            <Reveal className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                  <span className="h-px w-8 bg-accent" aria-hidden="true" />
                  Why CraftConnect
                </p>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
                  Craft with nothing to hide.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-craft-600">
                A marketplace built on proof, not promises — so makers are paid fairly and
                buyers know exactly what they are holding.
              </p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {VALUES.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Reveal key={value.title} delay={index * 90} className="h-full">
                    <SpotlightCard className="group h-full rounded-[1.75rem] border border-craft-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_25px_60px_-35px_rgba(44,41,38,0.45)]">
                      <div className="flex items-start justify-between">
                        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-50 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="font-display text-5xl font-semibold text-craft-100 transition-colors group-hover:text-accent-100">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-7 font-display text-2xl font-semibold text-craft-900">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-craft-600">
                        {value.description}
                      </p>
                      <Link
                        to={value.link}
                        className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent transition-colors hover:text-accent-700"
                      >
                        {value.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  FEATURED MARKETPLACE                                     */}
          {/* -------------------------------------------------------- */}
          <section ref={featuredRef} className="scroll-mt-28">
            <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                  <span className="h-px w-8 bg-accent" aria-hidden="true" />
                  The marketplace
                </p>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
                  Handpicked, not mass-produced.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-craft-600">
                  A small selection from workshops across Nepal. Every piece arrives with its
                  own Craft Passport.
                </p>
              </div>
              <Link
                to="/marketplace"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-700"
              >
                View the full marketplace
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            {/* Category filters */}
            <Reveal delay={100} className="mt-8 flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    activeCategory === category
                      ? 'border-craft-900 bg-craft-900 text-white shadow-sm'
                      : 'border-craft-200 bg-white text-craft-600 hover:border-craft-400 hover:text-craft-900'
                  }`}
                >
                  {category}
                </button>
              ))}
              <span className="ml-auto hidden text-xs font-medium text-craft-400 sm:block">
                {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
            </Reveal>

            {/* Products */}
            {loading ? (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-full animate-pulse overflow-hidden rounded-[1.6rem] border border-craft-200 bg-white"
                  >
                    <div className="aspect-[4/5] bg-craft-100" />
                    <div className="space-y-3 p-5">
                      <div className="h-2.5 w-24 rounded-full bg-craft-100" />
                      <div className="h-4 w-3/4 rounded-full bg-craft-100" />
                      <div className="h-7 w-28 rounded-full bg-craft-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleProducts.length === 0 ? (
              <div className="mt-8 flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-craft-300 bg-white px-6 py-16 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-craft-100 text-craft-500">
                  <Search className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-craft-900">
                  No crafts here yet
                </h3>
                <p className="mt-2 max-w-sm text-sm text-craft-600">
                  This shelf is waiting for its first maker. Try another category or browse
                  everything.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="mt-5 rounded-full bg-craft-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent"
                >
                  Show all crafts
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visibleProducts.map((product, index) => {
                  const isSaved = savedIds.includes(product._id);
                  const href = productHref(product);

                  return (
                    <article
                      key={`${activeCategory}-${product._id}`}
                      className="card-enter group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-craft-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-craft-300 hover:shadow-[0_28px_60px_-38px_rgba(44,41,38,0.55)]"
                      style={{ animationDelay: `${index * 45}ms` }}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-craft-100">
                        <Link to={href} aria-label={`View ${product.name}`} className="block h-full w-full">
                          <CraftImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                          />
                        </Link>

                        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-craft-800 backdrop-blur">
                              {product.category}
                            </span>
                            {product.rating ? (
                              <span className="flex items-center gap-1 rounded-full bg-craft-900/70 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                {product.rating}
                              </span>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                            aria-pressed={isSaved}
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-105 ${
                              isSaved
                                ? 'bg-accent text-white'
                                : 'bg-white/90 text-craft-700 hover:bg-white hover:text-accent'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Link
                            to={href}
                            className="flex items-center justify-center gap-1.5 rounded-full bg-white/95 py-2.5 text-xs font-semibold text-craft-900 shadow-lg backdrop-blur transition-colors hover:bg-white hover:text-accent-700"
                          >
                            View Craft Passport
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        {!product.inStock && (
                          <div className="absolute inset-0 grid place-items-center bg-craft-900/45 backdrop-blur-[1px]">
                            <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-craft-900">
                              Sold out
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-craft-500">
                          <MapPin className="h-3 w-3 shrink-0 text-accent" />
                          <span className="truncate">
                            {product.artisanLocation} · {product.artisanName}
                          </span>
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-craft-900 transition-colors group-hover:text-accent-700">
                          {product.name}
                        </h3>

                        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-craft-400">
                              Fair price
                            </p>
                            <p className="font-display text-2xl font-semibold text-craft-900">
                              NPR {Number(product.price).toLocaleString()}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => addProductToCart(product)}
                            disabled={!product.inStock}
                            aria-label={`Add ${product.name} to cart`}
                            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-craft-900 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent disabled:cursor-not-allowed disabled:bg-craft-300"
                          >
                            <Plus className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-10 flex justify-center">
              <Link
                to="/marketplace"
                className="group inline-flex items-center gap-2 rounded-full border border-craft-300 bg-white px-6 py-3 text-sm font-semibold text-craft-800 transition-all hover:border-craft-900 hover:bg-craft-900 hover:text-white"
              >
                Browse all crafts
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  TRANSPARENT PRICING DEMO                                 */}
          {/* -------------------------------------------------------- */}
          <section>
            <Reveal className="mx-auto mb-9 max-w-2xl text-center">
              <p className="mb-3 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Transparent pricing
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
              </p>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
                Where your money actually goes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-craft-600">
                Pick a craft and tap through the split. No hidden markups, no mystery — just
                the honest arithmetic behind every listing.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <PassportDemo />
            </Reveal>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  MAKERS                                                   */}
          {/* -------------------------------------------------------- */}
          <section ref={makersRef} className="scroll-mt-28">
            <Reveal>
              <MakersCarousel makers={makers} />
            </Reveal>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  JOURNEY / HOW IT WORKS                                   */}
          {/* -------------------------------------------------------- */}
          <section ref={journeyRef} className="scroll-mt-28">
            <Reveal>
              <JourneyTabs />
            </Reveal>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  TESTIMONIALS                                             */}
          {/* -------------------------------------------------------- */}
          <section>
            <Reveal className="mb-8 text-center">
              <p className="mb-3 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                From both sides of the loom
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
              </p>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
                The proof is in the people.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <Testimonials />
            </Reveal>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  FAQ                                                      */}
          {/* -------------------------------------------------------- */}
          <section>
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <Reveal>
                <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                  <span className="h-px w-8 bg-accent" aria-hidden="true" />
                  Questions, answered
                </p>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-craft-900 sm:text-5xl">
                  Everything you might wonder.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-craft-600">
                  Still curious? Our team in Pokhara reads every message and usually replies
                  within one business day.
                </p>

                <div className="mt-8 rounded-[1.5rem] border border-craft-200 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-accent-50 text-accent">
                      <Users className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-craft-900">Talk to a human</p>
                      <p className="text-xs text-craft-500">Mon–Fri · 9am–6pm NPT</p>
                    </div>
                  </div>
                  <Link
                    to="/contact-us"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-craft-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
                  >
                    Contact support
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <FAQ />
              </Reveal>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/*  FINAL CTA / NEWSLETTER                                   */}
          {/* -------------------------------------------------------- */}
          <section className="relative overflow-hidden rounded-[2rem] bg-craft-900 sm:rounded-[2.5rem]">
            <CraftImage
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1600&auto=format&fit=crop"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-craft-900 via-craft-900/90 to-craft-900/55"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-[100px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-craft-50/10 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-3xl px-6 py-14 text-center sm:px-8 md:py-20">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-200 backdrop-blur-md">
                <HeartHandshake className="h-3.5 w-3.5" />
                Join the movement
              </span>

              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Carry a piece of Nepal with you.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-craft-300 sm:text-base">
                New craft drops, maker stories, and the occasional dispatch from the workshop.
                No noise — just things worth holding onto.
              </p>

              {subscribed ? (
                <div className="animate-pop relative mx-auto mt-8 max-w-md rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                  <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
                    {CONFETTI.map((piece, index) => (
                      <span
                        key={index}
                        className="confetti-piece absolute left-1/2 top-1/2 h-2 w-2 rounded-sm"
                        style={{
                          backgroundColor: piece.color,
                          '--dx': piece.dx,
                          '--dy': piece.dy,
                          '--rot': piece.rot,
                          animationDelay: `${index * 25}ms`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-green-500 text-white">
                    <Check className="h-6 w-6" />
                  </span>
                  <p className="mt-4 font-display text-2xl font-semibold text-white">
                    You’re on the list.
                  </p>
                  <p className="mt-1 text-sm text-craft-300">
                    Watch your inbox for the next craft drop from the hills.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-craft-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      aria-label="Email address"
                      className="h-12 w-full rounded-full border border-white/15 bg-white/10 pl-11 pr-4 text-sm text-white placeholder:text-craft-400 backdrop-blur-md transition-colors focus:border-accent-300 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent-300/40"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="h-12 shrink-0 rounded-full border-transparent bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-accent/25 hover:bg-accent-hover"
                  >
                    Notify me
                  </Button>
                </form>
              )}

              <p className="mt-5 text-xs text-craft-400">
                Prefer to browse first?{' '}
                <Link
                  to="/marketplace"
                  className="font-semibold text-accent-200 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Visit the marketplace
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default HomePage;
