import { Head, Link, usePage } from '@inertiajs/react';
import {
    ShoppingBag,
    ArrowRight,
    Truck,
    Soup,
    CupSoda,
    Clock,
    MapPin,
    Phone,
    Mail,
    Instagram,
    Facebook,
    Twitter,
    ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Welcome() {
    const { auth } = usePage().props;

    const categories = [
        { name: 'Ramen', slug: 'ramen', count: 3 },
        { name: 'Dimsum', slug: 'dimsum', count: 3 },
        { name: 'Drinks', slug: 'drinks', count: 3 },
    ];

    return (
        <>
            <Head title="Japchi" />

            {/* Navigation */}
            <nav className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-xl font-bold tracking-tight"
                    >
                        <div className="flex items-center justify-center rounded-lg bg-primary p-2">
                            <Soup className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span className="text-foreground">JAPCHI</span>
                    </Link>
                    <div className="hidden items-center gap-6 text-sm font-medium text-foreground md:flex">
                        <Link
                            href="/shop"
                            className="transition-colors hover:text-primary"
                        >
                            Shop
                        </Link>
                        {auth.user ? (
                            <>
                                <Link
                                    href="/cart"
                                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                                >
                                    <ShoppingBag className="h-4 w-4" />
                                    Cart
                                </Link>
                                <Link
                                    href="/dashboard"
                                    className="transition-colors hover:text-primary"
                                >
                                    Dashboard
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="transition-colors hover:text-primary"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="transition-colors hover:text-primary"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                    <div className="md:hidden">
                        <Button size="sm" className="ml-2">
                            <ShoppingBag className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="px-6 pt-20 pb-12 lg:pt-24 lg:pb-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                                <Soup className="h-3 w-3" />
                                <span>
                                    Hot ramen, dimsum, and drinks served daily
                                </span>
                            </div>
                            <h1 className="mb-6 text-5xl leading-tight font-bold tracking-tight text-foreground lg:text-6xl">
                                Comfort in <br />
                                <span className="text-primary">Every Bowl</span>
                            </h1>
                            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                                Discover Japchi’s signature ramen, freshly made
                                dimsum, and refreshing drinks, prepared with
                                care and delivered to you.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button
                                    size="lg"
                                    className="flex items-center gap-2 px-8 py-3 text-lg"
                                    asChild
                                >
                                    <Link href="/shop">
                                        Order Now{' '}
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="px-8 py-3 text-lg"
                                    asChild
                                >
                                    <Link href="/shop">Browse Menu</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/50 shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-red-100 opacity-50 dark:from-orange-900/20 dark:to-red-900/20"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-orange-600 opacity-30 dark:text-orange-400">
                                    <Soup className="h-32 w-32" />
                                </div>
                                <div className="relative z-10 h-full w-full">
                                    <img
                                        src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80"
                                        alt="Ramen, dimsum, and drinks"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -left-6 flex animate-bounce items-center gap-3 rounded-xl border border-border bg-white p-4 shadow-lg dark:bg-card">
                                <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                                    <Soup className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        ₱249.00/bowl
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Tonkotsu Ramen
                                    </p>
                                </div>
                            </div>
                            <div className="absolute -top-6 -right-6 flex items-center gap-3 rounded-xl border border-border bg-white p-4 shadow-lg dark:bg-card">
                                <div className="rounded-lg bg-yellow-100 p-2 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400">
                                    <CupSoda className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        Dimsum & Drinks
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Perfect pairings
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Bar */}
            <section className="border-y border-border bg-secondary/50 py-6">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <Truck className="h-4 w-4" />
                            Fast delivery for your orders
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <Soup className="h-4 w-4" />
                            Freshly prepared ramen and dimsum
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            Open 7 days a week
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="px-6 py-12">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
                                Menu Categories
                            </h2>
                            <p className="text-muted-foreground">
                                Browse ramen, dimsum, and drinks
                            </p>
                        </div>
                        <Link
                            href="/shop"
                            className="text-sm font-medium text-primary transition-colors hover:underline"
                        >
                            View menu <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {categories.map((cat) => {
                            const Icon = cat.slug === 'drinks' ? CupSoda : Soup;
                            return (
                                <Card
                                    key={cat.slug}
                                    className="group cursor-pointer transition-colors hover:border-primary/50"
                                    onClick={() => {
                                        window.location.href = `/shop?category=${cat.slug}`;
                                    }}
                                >
                                    <CardContent className="px-0 py-8 text-center">
                                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 transition-colors group-hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400 dark:group-hover:bg-green-900/40">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <CardTitle className="mt-4 text-base">
                                            {cat.name}
                                        </CardTitle>
                                        <CardDescription className="mt-1 text-xs">
                                            {cat.count} items
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="bg-muted/50 px-6 py-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
                                Customer Favorites
                            </h2>
                            <p className="text-muted-foreground">
                                Popular picks from our menu
                            </p>
                        </div>
                        <Link
                            href="/shop"
                            className="text-sm font-medium text-primary transition-colors hover:underline"
                        >
                            View menu <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                        {[
                            {
                                id: 1,
                                name: 'Tonkotsu Ramen',
                                price: '₱249.00',
                                unit: 'bowl',
                                stock: 40,
                                category: 'Ramen',
                                image: null,
                            },
                            {
                                id: 2,
                                name: 'Pork Siomai',
                                price: '₱89.00',
                                unit: 'order',
                                stock: 80,
                                category: 'Dimsum',
                                image: null,
                            },
                            {
                                id: 3,
                                name: 'Iced Milk Tea',
                                price: '₱79.00',
                                unit: 'cup',
                                stock: 100,
                                category: 'Drinks',
                                image: null,
                            },
                        ].map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 py-16">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-700 p-8 text-white shadow-lg shadow-green-500/25 md:p-12">
                        <h2 className="mb-4 text-3xl font-bold tracking-tight">
                            Craving ramen, dimsum, or drinks?
                        </h2>
                        <p className="mx-auto mb-8 max-w-lg text-lg text-green-100">
                            Order your Japchi favorites and enjoy freshly
                            prepared food delivered to you.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-2.5 font-medium text-green-700 shadow-lg transition-colors hover:bg-green-50"
                        >
                            <ShoppingBag className="h-4 w-4" />
                            Start Ordering
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border bg-muted/50 px-6 py-10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 grid grid-cols-2 gap-8 md:grid-cols-4">
                        <div>
                            <div className="mb-4 flex items-center gap-2">
                                <div className="flex items-center justify-center rounded-lg bg-primary p-2">
                                    <Soup className="h-5 w-5 text-primary-foreground" />
                                </div>
                                <span className="text-lg font-bold text-foreground">
                                    JAPCHI
                                </span>
                            </div>
                            <p className="max-w-xs text-sm text-muted-foreground">
                                Your go-to ramen shop for comforting bowls,
                                dimsum, and refreshing drinks.
                            </p>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold text-foreground">
                                Menu
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Link
                                        href="/shop"
                                        className="transition-colors hover:text-primary"
                                    >
                                        Full Menu
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/shop?category=ramen"
                                        className="transition-colors hover:text-primary"
                                    >
                                        Ramen
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/shop?category=dimsum"
                                        className="transition-colors hover:text-primary"
                                    >
                                        Dimsum
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/shop?category=drinks"
                                        className="transition-colors hover:text-primary"
                                    >
                                        Drinks
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold text-foreground">
                                Support
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Phone className="mr-2 h-4 w-4" />
                                    +63 900 000 0000
                                </li>
                                <li>
                                    <Mail className="mr-2 h-4 w-4" />
                                    hello@japchi.com
                                </li>
                                <li>
                                    <MapPin className="mr-2 h-4 w-4" />
                                    Japchi Ramen Shop
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold text-foreground">
                                Follow Us
                            </h4>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"
                                >
                                    <Instagram className="h-4 w-4" />
                                </a>
                                <a
                                    href="#"
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"
                                >
                                    <Facebook className="h-4 w-4" />
                                </a>
                                <a
                                    href="#"
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"
                                >
                                    <Twitter className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
                        <p>
                            © {new Date().getFullYear()} Japchi. All rights
                            reserved.
                        </p>
                        <div className="flex gap-4">
                            <Link
                                href="/privacy"
                                className="transition-colors hover:text-foreground"
                            >
                                Privacy
                            </Link>
                            <Link
                                href="/terms"
                                className="transition-colors hover:text-foreground"
                            >
                                Terms
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

function ProductCard({
    product,
}: {
    product: {
        id: number;
        name: string;
        price: string;
        unit: string;
        stock: number;
        category: string;
        image: string | null;
    };
}) {
    const Icon = product.category === 'Drinks' ? CupSoda : Soup;
    return (
        <Card className="group overflow-hidden transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Badge
                    variant="outline"
                    className="absolute top-2 left-2 z-10 text-xs uppercase"
                >
                    {product.category}
                </Badge>
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <Icon className="h-8 w-8 opacity-40" />
                    </div>
                )}
            </div>
            <CardContent className="px-4 pb-4">
                <CardTitle className="text-base">{product.name}</CardTitle>
                <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-lg font-bold text-foreground">
                        {product.price}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        /{product.unit}
                    </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                    Stock: {product.stock}
                </p>
            </CardContent>
            <CardFooter className="px-4 pt-0">
                <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href="/shop">
                        View Menu <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
