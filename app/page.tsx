import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Play,
  ArrowRight,
} from "lucide-react";
import { book as b, pt, playlist, showArt, live } from "../lib/edition";
const episodes = pt ? "Assistir grátis no YouTube" : "Watch free on YouTube";
const excerpt = pt
  ? [
      "Imagine que eu esteja de saída e não encontre as chaves. A sala está escura. Minha mão já está no interruptor quando você me pergunta por que vou acender a luz.",
      "“Pra enxergar melhor.”",
      "“Mas as chaves estão aí?”",
      "“Não sei.”",
      "“Então, antes de acender, me diga tudo o que você vai ver.”",
      "Se eu pudesse responder, pra que ia precisar da luz?",
      "Acendo. As chaves estão debaixo de uma revista, com a pontinha de uma delas aparecendo. E ali, bem no caminho por onde eu ia passar descalço, tem um caco de vidro.",
    ]
  : [
      "Imagine I’m on my way out and I can’t find my keys. The living room is dark. My hand is on the switch when you ask me why I’m about to turn on the light.",
      "“So I can see.”",
      "“Are your keys in there?”",
      "“I don’t know.”",
      "“Well, before you switch it on, tell me everything you’re going to see.”",
      "If I could answer that, what would I need the light for?",
      "I flip the switch. My keys are under a magazine, the tip of one just sticking out. And right where I was about to walk barefoot, there’s a sliver of glass.",
    ];
function Series() {
  return (
    <a
      className="series"
      href={playlist}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Play size={16} fill="currentColor" />
      {episodes}
      <ArrowUpRight size={16} />
    </a>
  );
}
function Purchase() {
  return live ? (
    <a className="buy" href={b.checkout}>
      {pt ? "Comprar PDF" : "Buy PDF"} · {b.price} <ArrowRight size={18} />
    </a>
  ) : (
    <span className="soon">
      {pt ? "PDF em breve" : "PDF coming soon"} · {b.price}
    </span>
  );
}
function Paperback() {
  if (!live || !b.paperback) return null;
  return (
    <section className="print" id="paperback" aria-labelledby="print-title">
      <div className="wrap">
        <div className="print-heading">
          <p className="eyebrow">
            {pt ? "Capa comum · 44 páginas" : "Paperback · 44 pages"}
          </p>
          <h2 id="print-title">
            {pt ? "Prefere ler " : "Prefer reading "}
            <i>{pt ? "em papel?" : "on paper?"}</i>
          </h2>
        </div>
        <div className="desk" aria-hidden="true">
          <Proof />
          <span className="pencil" />
        </div>
        <div className="print-copy">
          <p>
            {pt
              ? "Anote na margem o que você faria hoje. Quando voltar a essa página, veja o que mudou."
              : "Write what you’d do today in the margin. When you come back to that page, see what’s changed."}
          </p>
          <a
            className="buy"
            href={b.paperback}
            target="_blank"
            rel="noopener noreferrer"
          >
            {pt ? "Comprar na Amazon" : "Buy on Amazon"}
            <ArrowUpRight size={18} />
          </a>
          <p className="fine">
            {pt
              ? "Consulte o preço e a entrega na Amazon.es."
              : "See Amazon.com for pricing and shipping."}
          </p>
        </div>
      </div>
    </section>
  );
}
function Proof() {
  return (
    <div className="jacket" aria-hidden="true">
      {showArt ? (
        <img src="/cover.jpg" alt="" width="1600" height="2560" />
      ) : (
        <div className="type">
          <div>
            {b.line}
            <strong>{b.last}</strong>
          </div>
          <svg
            viewBox="0 0 300 236"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          >
            <circle cx="150" cy="80" r="37" fill="#E8B44D" stroke="none" />
            {Array.from({ length: 20 }, (_, i) => (
              <path
                key={i}
                d={
                  "M0 " +
                  (70 + i * 5) +
                  " C64 " +
                  (90 + i * 4) +
                  " 74 " +
                  (180 - i * 2) +
                  " 162 " +
                  (103 + i * 3) +
                  " S265 " +
                  (40 + i * 7) +
                  " 300 " +
                  (63 + i * 6)
                }
              />
            ))}
            <path
              d="M142 108Q194 129 121 150T170 211L209 211Q95 176 145 156T142 108"
              fill="white"
              stroke="none"
            />
          </svg>
          <small>Leonardo R. Batista</small>
        </div>
      )}
    </div>
  );
}
export default function Page() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="mast" href="#top">
            <BookOpen size={23} strokeWidth={1.35} />
            Leonardo R. Batista
          </a>
          <a href="#excerpt">
            {pt ? "Ler um trecho" : "Read an excerpt"}
            <ArrowDown size={16} />
          </a>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div className="wrap grid">
            <div className="stage">
              <Proof />
            </div>
            <div className="intro">
              <p className="eyebrow">
                {pt ? "O livro da série no YouTube" : "From the YouTube series"}
              </p>
              <h1>
                {b.line}
                <br />
                <i>{b.last}</i>
              </h1>
              <p className="sub">{b.subtitle}</p>
              <p className="pitch">
                {pt
                  ? "Uma promessa de ligar. Uma manhã de chuva. Uma corrida em Sintra. Em oito capítulos, acompanhe uma decisão sua e descubra o que já sabe para dar o próximo passo."
                  : "A call you promised to make. A rainy morning. A race in Sintra. Bring one decision to these eight chapters and find out what you already know about the next step."}
              </p>
              <div className="actions">
                {live ? (
                  <Purchase />
                ) : (
                  <a className="buy" href="#excerpt">
                    {pt ? "Ler uma amostra" : "Read a sample"}
                    <ArrowDown size={17} />
                  </a>
                )}
                {live && b.paperback && (
                  <a className="buy print-link" href="#paperback">
                    {pt ? "Ver livro impresso" : "View paperback"}
                    <ArrowDown size={18} />
                  </a>
                )}
                <Series />
              </div>
              {(!live || !b.paperback) && (
                <p className="fine">
                  {!live && (pt ? "Em breve · " : "Coming soon · ")}PDF ·{" "}
                  {b.price} · {pt ? "Pagamento único" : "One-time purchase"}
                </p>
              )}
            </div>
          </div>
        </section>
        <section className="paper" id="excerpt">
          <div className="wrap grid">
            <aside>
              <p className="eyebrow">{pt ? "Capítulo 2" : "Chapter 2"}</p>
              <h2>
                {pt
                  ? "Quanto eu preciso saber?"
                  : "How Much Do I Need to Know?"}
              </h2>
              <p>
                {pt ? "Trecho de" : "An excerpt from"} <em>{b.name}</em>
              </p>
            </aside>
            <article>
              <h3>
                {pt ? "Antes de acender a luz" : "Before I turn on the light"}
              </h3>
              {excerpt.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
              <a className="forward" href="#book">
                {pt ? "Conhecer o livro" : "Explore the book"}{" "}
                <ArrowDown size={16} />
              </a>
            </article>
          </div>
        </section>
        <section className="offer" id="book">
          <div className="wrap grid">
            <div>
              <p className="eyebrow">
                {pt ? "Edição em português" : "English edition"}
              </p>
              <h2>
                {pt
                  ? "Leve uma decisão para a leitura."
                  : "Bring a decision to the book."}
              </h2>
            </div>
            <div>
              <p>
                {pt
                  ? "O PDF reúne oito capítulos, perguntas para refletir e um exercício para registrar o que você sabia antes de agir e o que descobriu depois. Abra no celular, no tablet ou no computador."
                  : "The PDF includes eight chapters, reflection prompts and an exercise to record what you knew before acting and what you learned afterward. Read it on your phone, tablet or computer."}
              </p>
              <Purchase />
              <p className="fine">
                {pt
                  ? "Compra única pela Whop. Os impostos aplicáveis aparecem no checkout."
                  : "One-time payment through Whop. Applicable taxes are shown at checkout."}
              </p>
              {live && b.kindle && (
                <a className="store" href={b.kindle}>
                  Kindle · Amazon <ArrowUpRight size={15} />
                </a>
              )}
              <hr />
              <p>
                {pt
                  ? "Prefere assistir? Os sete episódios da série original continuam gratuitos."
                  : "Rather watch? All seven episodes of the original series are free."}
              </p>
              <Series />
            </div>
          </div>
        </section>
        <Paperback />
      </main>
      <footer>
        <div className="wrap">
          <span>© Leonardo R. Batista</span>
          <a href="#top">{b.name} ↑</a>
        </div>
      </footer>
    </>
  );
}
