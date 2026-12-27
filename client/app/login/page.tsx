"use client";

import Link from "next/link";
import { Pacifico, Outfit } from "next/font/google";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { InputPassword } from "@/components/ui/input-password";

const pacifico = Pacifico({ subsets: ["latin"], weight: "400" });
const outfit = Outfit({ subsets: ["latin"] });

export default function AuthPage() {

    function handleSubmit(event: any) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
    }

    return (
        <main className={`${outfit.className} flex h-dvh w-full flex-col bg-[radial-gradient(circle_at_50%_0%,#7a1f8f_0%,#2d1b69_38%,#12103a_75%)] text-white`}>
            <style>{`html, body { background: #12103a; }`}</style>
            <header className="sticky top-0 z-40 bg-transparent backdrop-blur-md border-b border-white/20">
                <nav aria-label="Principal" className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-2 sm:gap-7">
                    <Link href="/" className={`${pacifico.className} mr-auto text-[30px]`}>Sollus</Link>
                    <Link href="/" className="text-[16px] text-white/80 hover:text-white">Início</Link>
                    <Link href="/terms" className="text-[16px] text-white/80 hover:text-white">Termos</Link>
                    <Link href="/help" className="text-[16px] text-white/80 hover:text-white">Ajuda</Link>
                </nav>
            </header>
            <div className="flex flex-1 shrink-0 items-center justify-center px-4 py-4 sm:py-8 [@media(max-height:700px)]:py-2">
                <div className="w-full max-w-95">
                    <h1 className="text-center text-4xl font-semibold [@media(max-height:700px)]:text-3xl">Bem-vindo!</h1>
                    <p className="mb-5 text-center text-white/70 sm:mb-8 [@media(max-height:700px)]:mb-2 [@media(max-height:700px)]:text-sm">Entre na sua conta</p>
                    <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-4 [@media(max-height:700px)]:gap-2">
                        <div className="flex flex-col gap-1.5 [@media(max-height:700px)]:gap-1">
                            <label htmlFor="email" className="text-sm text-white/85">E-mail</label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="voce@email.com"
                                required
                                className="h-12 [@media(max-height:700px)]:h-10 rounded-xl border-white/20 bg-white/5! px-4 text-white shadow-none placeholder:text-white/45 focus-visible:border-orange-400! focus-visible:ring-orange-400/40"
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 [@media(max-height:700px)]:gap-1">
                            <div className="flex flex-col gap-1.5 [@media(max-height:700px)]:gap-1">
                                <label htmlFor="password" className="text-sm text-white/85">Senha</label>
                                <InputPassword
                                    id="password"
                                    name="password"
                                    autoComplete="current-password"
                                    placeholder="Digite sua senha"
                                    required
                                    className="h-12 [@media(max-height:700px)]:h-10 rounded-xl border-white/20 bg-white/5! px-4 text-white shadow-none placeholder:text-white/45 focus-visible:border-orange-400! focus-visible:ring-orange-400/40"
                                />
                            </div>
                        </div>
                        <Link href="/forgot-password" className="self-end text-sm text-white/70 hover:text-orange-300 hover:underline">Esqueceu sua senha?</Link>
                        <Button type="submit" className="h-12 [@media(max-height:700px)]:h-10 w-full rounded-xl bg-orange-500 text-base font-semibold text-white hover:bg-orange-600">Entrar</Button>
                    </form>
                    <div className="my-4 flex items-center gap-3 sm:my-6 [@media(max-height:700px)]:my-2">
                        <Separator className="flex-1 bg-white/15" />
                        <span className="text-[14px] text-white/60">ou</span>
                        <Separator className="flex-1 bg-white/15" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <Button type="button" variant="outline" className="h-12 [@media(max-height:700px)]:h-10 rounded-xl border border-white/20! bg-transparent! font-medium text-white shadow-none hover:bg-white/5! hover:text-white!">
                            <img src="google.svg" className="w-4" />
                            Google
                        </Button>
                        <Button type="button" variant="outline" className="h-12 [@media(max-height:700px)]:h-10 rounded-xl border border-white/20! bg-transparent! font-medium text-white shadow-none hover:bg-white/5! hover:text-white!">
                            <img src="google.svg" className="w-4" />
                            Facebook
                        </Button>
                    </div>
                    <p className="mt-5 text-center text-sm sm:mt-7 [@media(max-height:700px)]:mt-2 text-white/70">
                        Ainda não tem uma conta?{" "}
                        <Link href="/register" className="font-semibold text-orange-400 hover:text-orange-300 hover:underline">Cadastre-se</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}