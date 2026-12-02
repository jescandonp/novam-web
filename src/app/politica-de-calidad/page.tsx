import type { Metadata } from "next";
import { CheckCircle2, FileDown } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

/* Fuente: NV-PO-SGC-001 v1 — Política del Sistema de Gestión de la Calidad.
   Al publicar una nueva versión: reemplazar el PDF en /public/downloads y actualizar POLICY. */
const POLICY = {
  codigo: "NV-PO-SGC-001",
  version: "1",
  fechaVigencia: "24 de septiembre de 2026",
  fechaComunicacion: "29 de septiembre de 2026",
  pdf: "/downloads/politica-calidad-NV-PO-SGC-001.pdf",
} as const;

const OBJETIVOS = [
  {
    titulo: "Satisfacción del Cliente",
    texto: "Garantizar soluciones confiables y oportunas, superando las expectativas de nuestros clientes.",
  },
  {
    titulo: "Cumplimiento Normativo",
    texto: "Asegurar que nuestros servicios y productos cumplan con las normas legales, técnicas y de seguridad aplicables.",
  },
  {
    titulo: "Mejora Continua",
    texto: "Optimizar procesos mediante la innovación tecnológica, capacitación del personal y evaluación sistemática de resultados.",
  },
  {
    titulo: "Eficiencia Operativa",
    texto: "Minimizar errores y retrabajos mediante la estandarización de procedimientos y el control de calidad en cada etapa.",
  },
] as const;

export const metadata: Metadata = {
  title: "Política de Calidad",
  description:
    "Política del Sistema de Gestión de la Calidad de Nova Measurement S.A.S. y sus objetivos de calidad: satisfacción del cliente, cumplimiento normativo, mejora continua y eficiencia operativa.",
  alternates: { canonical: "/politica-de-calidad" },
};

export default function PoliticaCalidadPage() {
  return (
    <>
      <PageHero
        size="compact"
        breadcrumb={[{ label: "Inicio", href: "/" }, { label: "Política de Calidad" }]}
        label="Sistema de Gestión de la Calidad"
        title="Política de Calidad"
        subtitle={`${POLICY.codigo} · Versión ${POLICY.version} · Vigente desde ${POLICY.fechaVigencia}`}
      />

      <SectionWrapper bg="white">
        <article className="max-w-3xl mx-auto">
          <p className="text-lg text-text-primary leading-relaxed mb-5">
            Nova Measurement S.A.S. brinda servicios de comercialización, suministro, instalación y puesta en
            marcha de instrumentación industrial para medición, automatización y control de procesos,
            incluyendo la asesoría y el soporte técnico asociados a las soluciones suministradas, con el
            compromiso de cumplir con las normas de calidad y reglamentos aplicables.
          </p>
          <p className="text-text-muted leading-relaxed mb-12">
            Nuestra empresa se compromete a proporcionar los servicios con los más altos estándares de
            calidad, asegurando la eficiencia y confianza de nuestros clientes, conforme al Sistema de
            Gestión de Calidad.
          </p>

          <h2 className="font-display text-2xl font-bold text-text-primary mb-6">Objetivos de la calidad</h2>
          <ul className="grid sm:grid-cols-2 gap-4 mb-12">
            {OBJETIVOS.map(({ titulo, texto }) => (
              <li key={titulo} className="rounded-xl border border-steel bg-steel/20 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-nova-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display font-bold text-text-primary mb-1">{titulo}</h3>
                    <p className="text-sm text-text-muted leading-relaxed">{texto}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-text-muted leading-relaxed mb-10">
            La alta dirección aprueba y respalda esta política del sistema de gestión de calidad y realiza de
            forma permanente la aplicación y eficacia de estas disposiciones. Se comunica a todas las partes
            interesadas a partir del {POLICY.fechaComunicacion}.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-steel pt-6">
            <p className="text-sm text-text-muted">
              Aprobada por la Gerencia General.
              <br />
              Documento controlado {POLICY.codigo}, versión {POLICY.version}.
            </p>
            <a
              href={POLICY.pdf}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-nova-blue text-white text-sm font-medium hover:bg-nova-navy transition-colors"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              Descargar documento firmado (PDF)
            </a>
          </div>
        </article>
      </SectionWrapper>
    </>
  );
}
