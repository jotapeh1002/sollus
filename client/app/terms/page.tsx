"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Outfit, Pacifico } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"] });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400" });

const EMPRESA = {
    razao: "[Razão social da empresa]",
    cnpj: "[00.000.000/0000-00]",
    email: "[e-mail de atendimento]",
    dpo: "[e-mail do encarregado de dados]",
};
const ATUALIZADO = "22 de dezembro de 2026";

type Block = string | { list: string[] } | { rows: [string, string][] };
type Part = {
    id: string;
    title: string;
    intro: string;
    sections: { title: string; body: Block[] }[];
};

const RESUMO = [
    "Você precisa ter 18 anos ou mais para criar uma conta.",
    "O estabelecimento cuida dos pedidos e reembolsos. A Sollus fornece a plataforma e ajuda em problemas graves ou falhas do aplicativo.",
    "Usamos seus dados só para o pedido, a segurança e o que a lei exige. Não vendemos seus dados.",
    "Você pode acessar, corrigir ou apagar seus dados quando quiser.",
];

const PARTS: Part[] = [
    {
        id: "termos",
        title: "Termos de Uso",
        intro: "As regras para usar a Sollus, fazer pedidos e manter sua conta.",
        sections: [
            {
                title: "O que é a Sollus",
                body: [
                    "A Sollus é uma plataforma de comércio digital que conecta você a estabelecimentos de diversos segmentos, como ferramentas, produtos de limpeza, brinquedos, vestuário, eletrônicos, alimentos e outros produtos cuja comercialização seja permitida por lei. Você pode consultar os produtos, montar o pedido e acompanhar sua entrega ou retirada.",
                    "Os produtos são anunciados e vendidos pelo estabelecimento escolhido, que também é responsável, em regra, pela preparação ou separação e entrega do pedido. A Sollus fornece a tecnologia que torna o pedido possível.",
                ],
            },
            {
                title: "Aceite e mudanças nestes termos",
                body: [
                    "Ao criar uma conta ou fazer um pedido, você declara que leu e concorda com estes Termos e com a Política de Privacidade.",
                    "Podemos atualizar este documento. Quando a mudança for relevante, avisaremos por e-mail ou na própria plataforma. A data no topo da página mostra a versão em vigor. Se você não concordar com a nova versão, pode encerrar sua conta.",
                ],
            },
            {
                title: "Sua conta",
                body: [
                    "Para criar uma conta, você precisa ter 18 anos ou mais. Ao se cadastrar, você se compromete a:",
                    {
                        list: [
                            "informar dados verdadeiros e mantê-los atualizados;",
                            "entrar com e-mail e senha ou com a sua conta Google;",
                            "manter sua senha em sigilo e não compartilhar o acesso;",
                            "nos avisar se perceber qualquer uso não autorizado da conta.",
                        ],
                    },
                    "Você é responsável pelas ações feitas com a sua conta, até nos avisar sobre o uso indevido.",
                ],
            },
            {
                title: "Cardápio, preços e pedidos",
                body: [
                    "Cada estabelecimento define seu catálogo, preços, fotos, descrições e disponibilidade. Essas informações podem mudar a qualquer momento.",
                    {
                        list: [
                            "O valor total (itens, taxa de entrega e eventuais taxas) aparece antes de você confirmar o pedido.",
                            "Conferimos preço e disponibilidade de novo na hora de finalizar. Se algo mudou desde que você abriu o catálogo, avisamos antes de cobrar.",
                            "O pedido só é considerado aceito quando o estabelecimento o confirma.",
                            "Se um item ficar indisponível, o estabelecimento pode entrar em contato para trocar, retirar o item ou cancelar a parte afetada.",
                        ],
                    },
                ],
            },
            {
                title: "Pagamento",
                body: [
                    "As formas de pagamento (como Pix, cartão e pagamento na entrega) variam conforme o estabelecimento e aparecem na finalização do pedido.",
                    "Pagamentos online são processados por parceiros especializados. Os dados completos do seu cartão são tratados por eles e não ficam guardados na Sollus.",
                    "No pagamento na entrega, tenha o valor em mãos e avise com antecedência se precisar de troco.",
                ],
            },
            {
                title: "Entrega e retirada",
                body: [
                    "Os prazos mostrados são estimativas e podem variar por trânsito, clima ou volume de pedidos.",
                    {
                        list: [
                            "Informe o endereço completo e correto, com ponto de referência quando ajudar.",
                            "Esteja disponível para receber o pedido no endereço informado.",
                            "Se a entrega não for possível por endereço incorreto ou ausência de quem receba, o pedido pode não ser reembolsável, conforme a política do estabelecimento e a lei.",
                            "Na retirada no local, apresente o número do pedido.",
                        ],
                    },
                ],
            },
            {
                title: "Cancelamento, problemas e reembolso",
                body: [
                    "Você pode cancelar enquanto o estabelecimento ainda não começou a preparar ou separar o pedido. Depois disso, o cancelamento pode depender da natureza do produto e da legislação aplicável.",
                    "Se o pedido chegou errado, incompleto, danificado ou fora do esperado, entre em contato primeiro com o estabelecimento responsável, de preferência no mesmo dia e com fotos, se possível. O estabelecimento deve analisar a reclamação e resolver o problema, inclusive quando houver direito ao reembolso.",
                    "Se o estabelecimento não responder, recusar indevidamente o reembolso ou bloquear você, entre em contato com a Sollus. Podemos intermediar a comunicação, solicitar esclarecimentos e aplicar advertências ou outras medidas à conta do estabelecimento. Em casos graves, como suspeita fundamentada de golpe, podemos suspender ou banir a conta, conforme a apuração e a gravidade do caso.",
                    "Se o problema for causado por um bug, falha de pagamento ou outro erro da plataforma, entre em contato diretamente com a Sollus para que possamos investigar e orientar a solução.",
                    "Os reembolsos são de responsabilidade do estabelecimento vendedor e, conforme a política da plataforma, são realizados exclusivamente via Pix. Informe a chave Pix pelos canais seguros indicados no atendimento e confirme os dados antes do pagamento. A Sollus pode auxiliar na mediação, sem afastar as responsabilidades previstas em lei.",
                    "Os direitos que o Código de Defesa do Consumidor (Lei nº 8.078/1990) garante a você continuam valendo.",
                ],
            },
            {
                title: "Produtos sujeitos a restrição de idade",
                body: [
                    "A venda de bebidas alcoólicas é proibida para menores de 18 anos.",
                    "Em pedidos de produtos sujeitos a restrição de idade, quem recebe pode ser solicitado a apresentar documento com foto. Sem comprovação da idade exigida por lei, esse item poderá não ser entregue.",
                ],
            },
            {
                title: "Informações, ingredientes e segurança dos produtos",
                body: [
                    "Descrições, ingredientes e fotos são informados pelo estabelecimento. As fotos são ilustrativas.",
                    "Se você tem alergia, restrição alimentar ou precisa confirmar informações de segurança, ingredientes, composição ou uso de um produto, consulte o estabelecimento antes de finalizar o pedido. A Sollus não consegue garantir informações que dependam do vendedor ou do fabricante.",
                ],
            },
            {
                title: "O que não é permitido",
                body: [
                    {
                        list: [
                            "informar dados falsos ou usar a conta de outra pessoa;",
                            "fazer pedidos falsos, trotes ou usar meios de pagamento sem autorização;",
                            "abusar de cupons, promoções ou do sistema de reembolso;",
                            "tentar acessar áreas restritas, burlar a segurança ou sobrecarregar a plataforma;",
                            "copiar o conteúdo da plataforma por meios automáticos, como robôs;",
                            "ofender ou ameaçar clientes, estabelecimentos, entregadores ou atendentes;",
                            "anunciar ou comercializar produtos ilícitos, proibidos ou em desacordo com a legislação e as regras da plataforma;",
                            "deixar de atender reclamações legítimas, bloquear clientes para evitar atendimento ou recusar injustificadamente reembolsos devidos.",
                        ],
                    },
                ],
            },
            {
                title: "Responsabilidades",
                body: [
                    "Fazemos o possível para manter a plataforma disponível e segura, mas pode haver interrupções para manutenção ou por motivos fora do nosso controle, como falhas de internet ou de serviços de terceiros.",
                    "O estabelecimento é responsável pelas informações dos anúncios, qualidade, preço, preparo ou separação, segurança e conformidade legal dos produtos que vende. A Sollus é responsável pela plataforma. Cada um responde na medida da sua participação, conforme a lei, e nada nestes Termos limita direitos que a lei garante a você.",
                ],
            },
            {
                title: "Encerramento de conta",
                body: [
                    "Você pode pedir o encerramento da sua conta a qualquer momento, pelo nosso canal de atendimento. Alguns dados continuam guardados pelo prazo exigido por lei, como explicado na Política de Privacidade.",
                    "Podemos advertir, suspender ou encerrar contas de clientes e estabelecimentos em caso de fraude, descumprimento destes Termos, recusa injustificada de atendimento ou reembolso, ou exigência legal. A medida dependerá da gravidade e da apuração do caso. Sempre que possível, avisamos o motivo.",
                ],
            },
            {
                title: "Lei aplicável e foro",
                body: [
                    "Estes Termos seguem as leis do Brasil. Para resolver qualquer conflito, fica eleito o foro do domicílio do consumidor, como garante o Código de Defesa do Consumidor.",
                    "Antes de recorrer à Justiça, procure o estabelecimento responsável pelo pedido. Se não houver resposta ou solução adequada, fale com o atendimento da Sollus para que possamos analisar o caso. Problemas técnicos da plataforma podem ser comunicados diretamente à Sollus.",
                ],
            },
        ],
    },
    {
        id: "privacidade",
        title: "Política de Privacidade",
        intro: "Como tratamos seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).",
        sections: [
            {
                title: "Quem cuida dos seus dados",
                body: [
                    `A Sollus, operada por ${EMPRESA.razao} (CNPJ ${EMPRESA.cnpj}), é a controladora dos dados pessoais tratados na plataforma.`,
                    "Quando você faz um pedido, o estabelecimento também recebe parte dos seus dados para preparar e entregar, e passa a tratá-los para essa finalidade.",
                ],
            },
            {
                title: "Quais dados coletamos",
                body: [
                    {
                        rows: [
                            ["Cadastro", "Nome, e-mail, telefone e data de nascimento."],
                            ["Login com Google", "Nome, e-mail e foto de perfil que a sua conta Google compartilha. Não temos acesso à sua senha do Google."],
                            ["Pedidos", "Endereço de entrega, itens, observações, valor, forma e status do pagamento. Não guardamos o número completo do cartão."],
                            ["Uso da plataforma", "Endereço IP, tipo de navegador e dispositivo, datas e horários de acesso e páginas visitadas."],
                        ],
                    },
                ],
            },
            {
                title: "Para que usamos seus dados",
                body: [
                    "Cada uso tem uma base legal prevista na LGPD:",
                    {
                        rows: [
                            ["Criar e manter sua conta", "Execução de contrato"],
                            ["Processar, entregar e dar suporte aos pedidos", "Execução de contrato"],
                            ["Prevenir fraudes e proteger a segurança", "Legítimo interesse"],
                            ["Cumprir obrigações fiscais e legais, e guardar registros de acesso", "Obrigação legal"],
                            ["Enviar ofertas e novidades", "Consentimento, que você pode retirar quando quiser"],
                        ],
                    },
                ],
            },
            {
                title: "Com quem compartilhamos",
                body: [
                    {
                        list: [
                            "O estabelecimento escolhido, para preparar e entregar o pedido.",
                            "Entregadores, só o necessário para a entrega (nome, endereço e telefone).",
                            "Parceiros de pagamento, para processar a cobrança.",
                            "Fornecedores de tecnologia, como hospedagem, envio de e-mails e autenticação (por exemplo, o Google), que seguem as nossas instruções.",
                            "Autoridades, quando houver ordem judicial ou exigência legal.",
                        ],
                    },
                    "Não vendemos seus dados pessoais.",
                ],
            },
            {
                title: "Cookies e sessão",
                body: [
                    "Usamos um cookie de sessão para manter você conectado depois do login. Ele é essencial para a plataforma funcionar, fica protegido contra leitura por scripts (HttpOnly) e só trafega por conexão segura.",
                    "Se um dia usarmos cookies de medição ou publicidade, pediremos a sua autorização antes, e você poderá mudar de ideia depois.",
                ],
            },
            {
                title: "Por quanto tempo guardamos",
                body: [
                    "Guardamos seus dados enquanto a sua conta estiver ativa. Depois do encerramento, eliminamos ou anonimizamos os dados, exceto o que a lei nos obriga a manter, como registros de acesso (6 meses, conforme o Marco Civil da Internet) e documentos fiscais dos pedidos (em regra, 5 anos).",
                ],
            },
            {
                title: "Seus direitos",
                body: [
                    "A LGPD garante a você, a qualquer momento e mediante pedido:",
                    {
                        list: [
                            "confirmar que tratamos seus dados;",
                            "acessar seus dados;",
                            "corrigir dados incompletos, inexatos ou desatualizados;",
                            "pedir anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;",
                            "pedir a portabilidade dos dados a outro fornecedor;",
                            "pedir a eliminação dos dados tratados com base no seu consentimento;",
                            "saber com quem compartilhamos seus dados;",
                            "saber que você pode não dar consentimento e quais as consequências disso;",
                            "revogar o consentimento.",
                        ],
                    },
                    `Para exercer esses direitos, escreva para ${EMPRESA.dpo}. Se não resolvermos, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
                ],
            },
            {
                title: "Segurança",
                body: [
                    "Usamos conexão criptografada (HTTPS), senhas guardadas de forma protegida (nunca em texto aberto), controle de acesso e registro de atividades. Nenhum sistema é totalmente imune a falhas. Se houver um incidente que possa trazer risco relevante a você, avisaremos você e a ANPD, conforme a lei.",
                    "Você ajuda usando uma senha forte e única e não compartilhando o seu acesso.",
                ],
            },
            {
                title: "Crianças e adolescentes",
                body: [
                    "A Sollus é destinada a maiores de 18 anos e não cria contas para menores. Se descobrirmos que uma conta pertence a um menor, vamos encerrá-la e eliminar os dados.",
                ],
            },
            {
                title: "Mudanças e contato",
                body: [
                    "Podemos atualizar esta Política. Avisaremos sobre mudanças relevantes, e a data no topo da página mostra a versão em vigor.",
                    {
                        rows: [
                            ["Atendimento", EMPRESA.email],
                            ["Encarregado de dados", EMPRESA.dpo],
                        ],
                    },
                ],
            },
        ],
    },
];

const jump = (id: string, after?: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    after?.();
};

function Blocks({ blocks }: { blocks: Block[] }) {
    return (
        <>
            {blocks.map((b, i) => {
                if (typeof b === "string") return <p key={i}>{b}</p>;

                if ("list" in b)
                    return (
                        <ul key={i} className="space-y-2.5">
                            {b.list.map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-orange-500" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    );

                return (
                    <dl key={i} className="divide-y divide-white/10 border-y border-white/10">
                        {b.rows.map(([term, desc]) => (
                            <div key={term} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                                <dt className="font-medium text-white">{term}</dt>
                                <dd className="text-white/60">{desc}</dd>
                            </div>
                        ))}
                    </dl>
                );
            })}
        </>
    );
}

function Toc({ active, onPick }: { active: string; onPick?: () => void }) {
    return (
        <nav aria-label="Índice" className="space-y-7 text-sm">
            {PARTS.map((part) => (
                <div key={part.id}>
                    <a href={`#${part.id}`} onClick={jump(part.id, onPick)} className="font-semibold text-white hover:text-orange-400">
                        {part.title}
                    </a>
                    <ul className="mt-3 border-l border-white/10">
                        {part.sections.map((s, i) => {
                            const id = `${part.id}-${i + 1}`;
                            return (
                                <li key={id}>
                                    <a
                                        href={`#${id}`}
                                        onClick={jump(id, onPick)}
                                        className={`-ml-px block border-l py-1.5 pl-4 transition ${active === id
                                            ? "border-orange-500 bg-linear-to-r from-orange-500/15 to-transparent text-orange-300"
                                            : "border-transparent text-white/60 hover:text-white"
                                            }`}
                                    >
                                        {s.title}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    );
}

export default function Terms() {
    const [active, setActive] = useState("");
    const [menu, setMenu] = useState(false);
    const [progresso, setProgresso] = useState(0);

    useEffect(() => {
        const medir = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            setProgresso(total > 0 ? Math.min(window.scrollY / total, 1) : 0);
        };
        medir();
        window.addEventListener("scroll", medir, { passive: true });
        window.addEventListener("resize", medir);
        return () => {
            window.removeEventListener("scroll", medir);
            window.removeEventListener("resize", medir);
        };
    }, []);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                const first = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (first) setActive(first.target.id);
            },
            { rootMargin: "-10% 0px -70% 0px" }
        );
        document.querySelectorAll("[data-spy]").forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <main className={`${outfit.className} relative isolate flex min-h-dvh w-full flex-col text-white`}>
            <style>{`
                html {
                    color-scheme: dark;
                    background: radial-gradient(circle at 50% 0%, #7a1f8f 0%, #2d1b69 38%, #12103a 75%) fixed #12103a;
                }
                body { background: transparent; }
                * { scrollbar-color: rgba(255, 255, 255, 0.25) transparent; }
            `}</style>
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,#7a1f8f_0%,#2d1b69_38%,#12103a_75%)]" />
            <header className="sticky top-0 z-40 h-16 bg-transparent backdrop-blur-md border-b border-white/20">
                <nav aria-label="Principal" className="mx-auto flex h-full w-full max-w-6xl items-center gap-4 px-6 sm:gap-7">
                    <Link href="/" className={`${pacifico.className} mr-auto text-[30px]`}>Sollus</Link>
                    <Link href="/" className="text-[16px] text-white/80 hover:text-white">Voltar ao início</Link>
                </nav>
            </header>

            <div className="mx-auto w-full max-w-6xl px-6 py-10 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
                <aside className="sticky top-16 z-30 -mx-6 px-6 backdrop-blur-md lg:static lg:mx-0 lg:p-0 lg:backdrop-blur-none">
                    <div className="relative lg:hidden">
                        {menu && (
                            <div className="absolute inset-x-0 top-full mt-2 max-h-[60dvh] overflow-y-auto overscroll-contain rounded-xl border border-white/20 bg-[#1b1248] p-5 shadow-2xl">
                                <Toc active={active} onPick={() => setMenu(false)} />
                            </div>
                        )}
                    </div>
                    <div className="sticky top-26 hidden max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain pr-2 lg:block">
                        <Toc active={active} />
                    </div>
                </aside>

                <div className="min-w-0 lg:mt-0">
                    <div className="max-w-3xl">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-400">Sollus · Documentos legais</span>
                        <h1 className="mt-4 bg-linear-to-r from-white via-fuchsia-200 to-orange-300 bg-clip-text pb-1 text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-6xl sm:leading-[1.1]">
                            Termos de Uso e Política de Privacidade
                        </h1>
                        <p className="mt-4 text-white/60">Atualizado em {ATUALIZADO}</p>

                        <aside className="mt-12">
                            <h2 className="text-lg font-semibold">Em poucas palavras</h2>
                            <ul className="mt-5 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                                {RESUMO.map((item, i) => (
                                    <li key={item} className="relative pt-4 text-[15px] leading-7 text-white/80">
                                        <span aria-hidden className="absolute left-0 top-0 h-0.5 w-12 rounded-full bg-linear-to-r from-orange-500 to-fuchsia-500" />
                                        <span aria-hidden className="mb-1 block text-3xl font-bold text-white/25">0{i + 1}</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 text-xs text-white/50">
                                Este resumo ajuda na leitura e não substitui o texto completo abaixo.
                            </p>
                        </aside>

                        {PARTS.map((part) => (
                            <div key={part.id} className="mt-16">
                                <h2 id={part.id} data-spy className="scroll-mt-36 lg:scroll-mt-24 text-3xl font-bold tracking-tight">
                                    {part.title}
                                </h2>
                                <p className="mt-2 text-white/60">{part.intro}</p>

                                <div className="mt-6">
                                    {part.sections.map((s, i) => {
                                        const id = `${part.id}-${i + 1}`;
                                        return (
                                            <section key={id} id={id} data-spy className="scroll-mt-36 lg:scroll-mt-24 border-t border-white/10 py-9">
                                                <h3 className="flex items-center gap-4 text-xl font-semibold">
                                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-orange-500 to-fuchsia-600 text-sm font-bold shadow-lg shadow-fuchsia-900/40">
                                                        {i + 1}
                                                    </span>
                                                    {s.title}
                                                </h3>
                                                <div className="mt-4 space-y-4 text-[15px] leading-7 text-white/80 sm:pl-13">
                                                    <Blocks blocks={s.body} />
                                                </div>
                                            </section>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        <footer className="mt-10 border-t border-white/10 pt-8 text-sm text-white/50">
                            <p>
                                Dúvidas? Fale com a gente em <span className="text-white/80">{EMPRESA.email}</span>.
                            </p>
                            <p className="mt-2">
                                <Link href="/login" className="font-semibold text-orange-400 hover:text-orange-300 hover:underline">Voltar ao login</Link>
                            </p>
                            <p className="mt-2">© 2026 Sollus. Todos os direitos reservados.</p>
                        </footer>
                    </div>
                </div>
            </div>
        </main>
    );
}