import AuthorCard from "@/src/components/authors/AuthorCard";
import Footer from "@/src/components/Footer";
import { autores } from "@/src/mocks/authors";

export default function AutoresPage() {
  return (
    <main className="min-h-screen bg-zinc-50  py-8 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <section className="mx-5 b-10">
        <div className="flex flex-row justify-center items-center">
          <h1 className="text-[30px] font-bold tracking-tight">Conheça os autores</h1>
        </div>
  
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {autores.map((autor) => (
            <AuthorCard 
              key={autor.id}
              autor={autor}
            />
          ))}
        </div>

       <Footer />
      </section>
    </main>
  );
}
