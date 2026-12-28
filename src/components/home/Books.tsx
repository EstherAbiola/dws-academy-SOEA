import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const Books = () => {
  return (
    <section id="books" className="bg-[#F7F6F3] dark:bg-[#0F0F10] px-6 py-16 md:py-24">
      <Reveal>
        <div className="mx-auto flex max-w-[1040px] flex-col items-center gap-10 md:flex-row md:gap-14">
          <Link to="/books/money-on-the-table" className="shrink-0">
            <img
              src="/money-on-the-table-cover-900.webp"
              srcSet="/money-on-the-table-cover-480.webp 480w, /money-on-the-table-cover-900.webp 900w"
              sizes="(min-width: 768px) 400px, 80vw"
              width={900}
              height={1125}
              alt="Money on the Table book cover"
              className="w-[220px] rounded-xl shadow-[0_24px_50px_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-1 md:w-[260px]"
            />
          </Link>
          <div className="text-center md:text-left">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
              Books by Adesuwa Dada · Preorder
            </span>
            <h2 className="mt-3 text-[clamp(30px,4vw,44px)] font-extrabold text-foreground">
              Money on the Table
            </h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
              A practical look at where event businesses lose profit, and how
              to stop it.
            </p>
            <Link
              to="/books/money-on-the-table"
              className="mt-7 inline-flex h-12 items-center rounded-full bg-primary px-7 font-extrabold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Preorder the book
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Books;
