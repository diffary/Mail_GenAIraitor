import { PenLine, SlidersHorizontal, Sparkles, type LucideIcon } from "lucide-react";

type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const steps: Step[] = [
  {
    icon: PenLine,
    title: "Опишите тему",
    text: "Пара слов о том, про что письмо. Контекст важнее идеальной формулировки.",
  },
  {
    icon: SlidersHorizontal,
    title: "Выберите тон и длину",
    text: "Формальный или дружелюбный, короткое или развёрнутое — под вашу задачу.",
  },
  {
    icon: Sparkles,
    title: "Получите письмо",
    text: "Готовый текст за секунды. Скопируйте, отправьте или сгенерируйте заново.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Как это работает
        </h2>
        <p className="mt-3 text-muted-foreground">
          Три шага вместо чистого листа и долгих правок.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-brand">
              <Icon className="size-6" aria-hidden />
            </div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
