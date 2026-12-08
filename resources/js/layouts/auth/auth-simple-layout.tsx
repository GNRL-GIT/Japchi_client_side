import { Link } from '@inertiajs/react';
import { ArrowUpRight, Soup } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home, login, register } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const isRegisterPage = title?.toLowerCase().includes('create') ?? false;

    return (
        <main className="flex min-h-svh items-center justify-center bg-muted/50 p-3 sm:p-6 lg:p-10">
            <div className="grid min-h-[calc(100svh-1.5rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-black/10 sm:min-h-[calc(100svh-3rem)] lg:min-h-[min(820px,calc(100svh-5rem))] lg:grid-cols-2">
                <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 p-10 text-white lg:flex xl:p-14">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -top-32 -right-36 size-[32rem] rounded-full border border-white/10" />
                        <div className="absolute -top-20 -right-24 size-[24rem] rounded-full border border-white/10" />
                        <div className="absolute -bottom-48 -left-40 size-[36rem] rounded-full bg-lime-300/10 blur-3xl" />
                        <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-green-300/10 blur-3xl" />
                        <div className="absolute right-16 bottom-24 size-2 rounded-full bg-lime-200 shadow-[0_0_24px_rgba(217,249,157,0.9)]" />
                        <div className="absolute top-1/4 right-1/4 size-3 rounded-full bg-white/70" />
                    </div>

                    <Link
                        href={home()}
                        className="relative z-10 flex w-fit items-center gap-3"
                    >
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                            <AppLogoIcon className="size-8 object-contain" />
                        </span>
                        <span className="text-lg font-semibold tracking-[0.16em]">
                            JAPCHI
                        </span>
                    </Link>

                    <div className="relative z-10 my-10 flex flex-col items-center text-center">
                        <div className="relative mb-10 flex size-64 items-center justify-center rounded-full border border-white/15 bg-white/5 shadow-2xl shadow-black/20">
                            <div className="absolute inset-5 rounded-full border border-white/10" />
                            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-lime-200/20 to-transparent" />
                            <div className="absolute bottom-12 h-5 w-36 rounded-[50%] bg-black/20 blur-md" />
                            <Soup
                                aria-hidden="true"
                                className="relative size-32 stroke-[1.15] text-lime-100 drop-shadow-lg"
                            />
                            <span className="absolute top-10 right-10 size-3 rounded-full bg-lime-200 shadow-[0_0_24px_rgba(217,249,157,0.8)]" />
                            <span className="absolute bottom-12 left-9 size-2 rounded-full bg-white/80" />
                        </div>
                        <p className="mb-4 text-xs font-semibold tracking-[0.28em] text-lime-100/80 uppercase">
                            Fresh from Japchi
                        </p>
                        <h2 className="max-w-md text-4xl leading-tight font-semibold tracking-tight xl:text-5xl">
                            A little comfort, in every bite.
                        </h2>
                        <p className="mt-5 max-w-sm text-base leading-7 text-white/75">
                            Ramen, dimsum, and your favorites, freshly made and
                            ready when you are.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-sm text-white/70">
                        <span>Good food brings us together.</span>
                        <ArrowUpRight aria-hidden="true" className="size-5" />
                    </div>
                </section>

                <section className="flex items-center justify-center overflow-y-auto px-6 py-8 sm:px-10 lg:px-12 xl:px-16">
                    <div className="w-full max-w-md">
                        <div className="mb-10 flex items-center justify-between">
                            <Link
                                href={home()}
                                className="flex items-center gap-2.5 lg:hidden"
                            >
                                <span className="flex size-10 items-center justify-center rounded-xl bg-green-100">
                                    <AppLogoIcon className="size-8 object-contain" />
                                </span>
                                <span className="font-semibold tracking-[0.12em]">
                                    JAPCHI
                                </span>
                            </Link>
                            <span className="hidden text-sm font-semibold tracking-[0.14em] text-foreground lg:block">
                                JAPCHI
                            </span>
                            <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="hidden sm:inline">
                                    {isRegisterPage
                                        ? 'Already a member?'
                                        : 'New to Japchi?'}
                                </span>
                                <Link
                                    href={isRegisterPage ? login() : register()}
                                    className="rounded-full border border-border px-4 py-2 font-medium text-foreground transition-colors hover:border-green-600 hover:text-green-700"
                                >
                                    {isRegisterPage ? 'Sign in' : 'Join us'}
                                </Link>
                            </div>
                        </div>

                        <header className="mb-8 text-center">
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                {title}
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                {description}
                            </p>
                        </header>

                        {children}

                        <p className="mt-8 text-center text-xs text-muted-foreground">
                            By continuing, you agree to Japchi’s terms and
                            privacy notice.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
