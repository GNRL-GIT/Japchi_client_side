import { Link } from '@inertiajs/react';
import { ArrowUpRight, Soup } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <main className="flex min-h-svh items-center justify-center bg-muted/40 p-3 sm:p-6 lg:p-10">
            <div className="mx-auto grid min-h-[calc(100svh-1.5rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] border bg-card shadow-xl sm:min-h-[calc(100svh-3rem)] lg:min-h-[min(800px,calc(100svh-5rem))] lg:grid-cols-2">
                <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-emerald-950 p-10 text-white lg:flex xl:p-14">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -top-32 -right-24 size-[28rem] rounded-full border border-white/10" />
                        <div className="absolute -top-20 -right-12 size-[22rem] rounded-full border border-white/10" />
                        <div className="absolute -bottom-48 -left-32 size-[34rem] rounded-full bg-green-500/15 blur-3xl" />
                        <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-emerald-300/10 blur-3xl" />
                    </div>

                    <Link
                        href={home()}
                        className="relative z-10 flex w-fit items-center gap-3"
                    >
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                            <AppLogoIcon className="size-8 object-contain" />
                        </span>
                        <span className="text-lg font-semibold tracking-wide">
                            JAPCHI
                        </span>
                    </Link>

                    <div className="relative z-10 my-10 flex flex-col items-center text-center">
                        <div className="relative mb-10 flex size-64 items-center justify-center rounded-full border border-white/15 bg-white/5 shadow-2xl shadow-black/10">
                            <div className="absolute inset-5 rounded-full border border-white/10" />
                            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-lime-200/20 to-transparent" />
                            <Soup
                                aria-hidden="true"
                                className="relative size-32 stroke-[1.15] text-lime-100 drop-shadow-lg"
                            />
                            <span className="absolute top-8 right-7 size-3 rounded-full bg-lime-200 shadow-[0_0_24px_rgba(217,249,157,0.8)]" />
                            <span className="absolute bottom-10 left-8 size-2 rounded-full bg-white/80" />
                        </div>
                        <p className="mb-4 text-xs font-semibold tracking-[0.28em] text-lime-100/80 uppercase">
                            Fresh from Japchi
                        </p>
                        <h2 className="max-w-md text-4xl leading-tight font-semibold tracking-tight xl:text-5xl">
                            Good food brings us together.
                        </h2>
                        <p className="mt-5 max-w-sm text-base leading-7 text-white/75">
                            Sign in to pick up where you left off, or create an
                            account and find your new favorite.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-sm text-white/70">
                        <span>Ramen, dimsum, and more.</span>
                        <ArrowUpRight aria-hidden="true" className="size-5" />
                    </div>
                </section>

                <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12 xl:px-16">
                    <div className="w-full max-w-md">
                        <Link
                            href={home()}
                            className="mb-10 flex items-center gap-3 lg:hidden"
                        >
                            <span className="flex size-10 items-center justify-center rounded-xl bg-green-100">
                                <AppLogoIcon className="size-8 object-contain" />
                            </span>
                            <span className="font-semibold tracking-wide">
                                JAPCHI
                            </span>
                        </Link>

                        <Link
                            href={home()}
                            className="mb-8 hidden w-fit text-sm text-muted-foreground transition-colors hover:text-foreground lg:block"
                        >
                            ← Back to Japchi
                        </Link>

                        <header className="mb-8 space-y-2">
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                {title}
                            </h1>
                            <p className="text-sm leading-6 text-muted-foreground">
                                {description}
                            </p>
                        </header>

                        {children}
                    </div>
                </section>
            </div>
        </main>
    );
}
