"use client";

import { AlertCircle, Check, Copy, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { EmailLength, EmailTone } from "@/lib/ai/types";

const TONE_LABELS: Record<EmailTone, string> = {
  formal: "Формальный",
  friendly: "Дружелюбный",
  persuasive: "Убедительный",
  concise: "Лаконичный",
};

const LENGTH_LABELS: Record<EmailLength, string> = {
  short: "Короткое",
  medium: "Среднее",
  long: "Развёрнутое",
};

interface GenerateResponse {
  email?: string;
  provider?: "gemini" | "mock";
  notice?: string;
  error?: string;
}

export function EmailGenerator() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<EmailTone>("formal");
  const [length, setLength] = useState<EmailLength>("medium");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setNotice(null);
    setResult(null);
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tone, length }),
      });

      const data: GenerateResponse = await response.json();

      if (!response.ok || !data.email) {
        const message = data.error ?? "Не удалось сгенерировать письмо. Попробуйте ещё раз.";
        setError(message);
        toast.error(message);
        return;
      }

      setResult(data.email);
      setNotice(data.notice ?? null);
      if (data.notice) {
        toast.warning(data.notice);
      }
    } catch {
      const message = "Сеть недоступна. Проверьте соединение и попробуйте снова.";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      toast.success("Скопировано в буфер обмена");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const message = "Не удалось скопировать. Скопируйте текст вручную.";
      setError(message);
      toast.error(message);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Форма */}
      <Card>
        <CardHeader>
          <CardTitle>Новое письмо</CardTitle>
          <CardDescription>Опишите тему и параметры — AI напишет письмо.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="topic">Тема письма</Label>
              <Textarea
                id="topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Напр.: запрос коммерческого предложения у поставщика"
                className="min-h-28"
                required
                minLength={3}
                maxLength={500}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="tone">Тон</Label>
                <Select
                  value={tone}
                  onValueChange={(value) => setTone(value as EmailTone)}
                  items={TONE_LABELS}
                >
                  <SelectTrigger id="tone" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(TONE_LABELS) as EmailTone[]).map((value) => (
                      <SelectItem key={value} value={value}>
                        {TONE_LABELS[value]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="length">Длина</Label>
                <Select
                  value={length}
                  onValueChange={(value) => setLength(value as EmailLength)}
                  items={LENGTH_LABELS}
                >
                  <SelectTrigger id="length" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(LENGTH_LABELS) as EmailLength[]).map((value) => (
                      <SelectItem key={value} value={value}>
                        {LENGTH_LABELS[value]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-brand-gradient text-white shadow-brand"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Генерируем…
                </>
              ) : (
                <>
                  <Sparkles />
                  Generate
                </>
              )}
            </Button>

            {error ? (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{error}</span>
              </p>
            ) : null}
          </form>
        </CardContent>
      </Card>

      {/* Результат */}
      <Card>
        <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
          <div>
            <CardTitle>Результат</CardTitle>
            <CardDescription>Готовое письмо появится здесь.</CardDescription>
          </div>
          {result ? (
            <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Скопировано" : "Копировать"}
            </Button>
          ) : null}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex flex-col gap-3" aria-hidden>
              <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            </div>
          ) : result ? (
            <div className="flex flex-col gap-3">
              {notice ? (
                <p className="rounded-md bg-amber-500/10 px-3 py-2 text-sm text-amber-600 dark:text-amber-400">
                  {notice}
                </p>
              ) : null}
              <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted/40 p-4 font-sans text-sm leading-relaxed">
                {result}
              </pre>
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Заполните форму слева и нажмите Generate.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
