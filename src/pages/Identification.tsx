import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Card, CardContent } from "../components/Card";
import { Button } from "../components/Button";
import { UserData } from "../types";

export interface IdentificationProps {
  key?: React.Key;
  onNext: (data: UserData) => void;
}

export function Identification({ onNext }: IdentificationProps) {
  const [data, setData] = useState<UserData>({ name: "", whatsapp: "", company: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.name && data.whatsapp && data.company) {
      onNext(data);
    }
  };

  return (
    <PageTransition className="min-h-screen flex items-center justify-center p-6 pb-24">
      <div className="w-full max-w-xl">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-forest-dark mb-4">Vamos começar.</h2>
          <p className="text-lg text-black/60 font-light">
            Precisamos de alguns dados rápidos para preparar o seu relatório personalizado ao final.
          </p>
        </div>

        <Card className="p-2">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-black/50" htmlFor="name">Seu Nome</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Como gostaria de ser chamado?"
                  className="w-full h-14 bg-black/5 rounded-xl px-4 text-black focus:outline-none focus:bg-white focus:ring-2 focus:ring-forest transition-all"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-black/50" htmlFor="whatsapp">WhatsApp</label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  placeholder="(00) 00000-0000"
                  className="w-full h-14 bg-black/5 rounded-xl px-4 text-black focus:outline-none focus:bg-white focus:ring-2 focus:ring-forest transition-all"
                  value={data.whatsapp}
                  onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest uppercase text-black/50" htmlFor="company">Empresa</label>
                <input
                  id="company"
                  type="text"
                  required
                  placeholder="Nome do seu negócio"
                  className="w-full h-14 bg-black/5 rounded-xl px-4 text-black focus:outline-none focus:bg-white focus:ring-2 focus:ring-forest transition-all"
                  value={data.company}
                  onChange={(e) => setData({ ...data, company: e.target.value })}
                />
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full h-14 text-lg" disabled={!data.name || !data.whatsapp || !data.company}>
                  Continuar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
