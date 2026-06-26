import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Нужно ли уметь писать письма?",
    a: "Нет. Достаточно коротко описать тему — остальное сделает AI. Результат можно отредактировать или сгенерировать заново.",
  },
  {
    q: "На каких языках работает генерация?",
    a: "Модель понимает запросы на разных языках и отвечает на языке вашей темы.",
  },
  {
    q: "Какие тон и длина доступны?",
    a: "Можно выбрать тон (например, формальный или дружелюбный) и длину письма — от короткого до развёрнутого.",
  },
  {
    q: "Это бесплатно?",
    a: "Базовая генерация доступна сразу после регистрации. Расширенные возможности — на тарифе Premium.",
  },
  {
    q: "Мои данные в безопасности?",
    a: "Доступ к кабинету защищён авторизацией, а сами письма видны только вам.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Частые вопросы
        </h2>
      </div>

      <Accordion multiple={false} className="mt-10 w-full">
        {faqs.map(({ q, a }, i) => (
          <AccordionItem key={q} value={`item-${i}`}>
            <AccordionTrigger className="text-left">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
