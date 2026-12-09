import "server-only";

import { db } from "@/lib/db";
import { LISTA_INICIAL } from "@/lib/lista-negra";
import { MODELO_EXEMPLO } from "@/lib/modelos";
import { MODELOS_PRONTOS } from "@/lib/modelos-prontos";
import { sincronizarPasta } from "@/lib/skills";

/** O que vem pronto na instalação: lista negra de partida, um modelo de exemplo e as skills da pasta. */
export async function semear() {
  for (const i of LISTA_INICIAL) {
    await db.itemListaNegra.upsert({
      where: { tipo_termo: { tipo: i.tipo, termo: i.termo } },
      update: {},
      create: { termo: i.termo, tipo: i.tipo, substituicao: i.substituicao ?? null, motivo: i.motivo },
    });
  }
  if (!(await db.modelo.count())) {
    await db.modelo.create({ data: { nome: "Exemplo: página de negócio local", slug: "exemplo-negocio-local", html: MODELO_EXEMPLO } });
  }
  await garantirModelosProntos();
  await sincronizarPasta().catch((e) => console.error("[semente] skills:", e));
}

/**
 * Põe os modelos prontos (clínica, editorial, bento) uma vez só, inclusive em
 * quem atualizou. Se a pessoa apagar um, ele não volta.
 */
export async function garantirModelosProntos() {
  const marca = await db.config.findUnique({ where: { chave: "modelosProntos" } });
  const feitos: string[] = marca ? JSON.parse(marca.valor) : [];
  // Quem já tinha os prontos sem exemplo próprio ganha o nome do nicho e os dados de exemplo.
  for (const m of MODELOS_PRONTOS) await db.modelo.updateMany({ where: { slug: m.slug, exemplo: "{}" }, data: { exemplo: JSON.stringify(m.exemplo), nome: m.nome } });
  // Atualização única de motion/acabamento nos modelos extras v2 (não sobrescreve edições futuras).
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV2" } }))) {
    for (const slug of ["garimpo-gastronomia", "garimpo-barbearia", "garimpo-estetica"]) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV2" }, update: { valor: "1" }, create: { chave: "modelosProntosV2", valor: "1" } });
  }
  // Atualização única v3 do modelo garimpo-estetica (navegação, duração nos protocolos, pilares e citação).
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV3" } }))) {
    const m = MODELOS_PRONTOS.find((x) => x.slug === "garimpo-estetica");
    if (m) await db.modelo.updateMany({ where: { slug: m.slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    await db.config.upsert({ where: { chave: "modelosProntosV3" }, update: { valor: "1" }, create: { chave: "modelosProntosV3", valor: "1" } });
  }
  // Atualização única v4: galeria de portfólio nos modelos de estética e studio de beleza.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV4" } }))) {
    for (const slug of ["garimpo-estetica", "garimpo-estetica-harmonizacao", "garimpo-estetica-sobrancelhas"]) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV4" }, update: { valor: "1" }, create: { chave: "modelosProntosV4", valor: "1" } });
  }
  // Atualização única v5: galeria de portfólio no modelo da barbearia.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV5" } }))) {
    const m = MODELOS_PRONTOS.find((x) => x.slug === "garimpo-barbearia");
    if (m) await db.modelo.updateMany({ where: { slug: m.slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    await db.config.upsert({ where: { chave: "modelosProntosV5" }, update: { valor: "1" }, create: { chave: "modelosProntosV5", valor: "1" } });
  }
  // Correção única v6: substitui "Camila <i>Nunes</i>" fixo por {{nome}} no topo do korely-bento.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV6" } }))) {
    const bento = await db.modelo.findUnique({ where: { slug: "korely-bento" } });
    if (bento && bento.html.includes("Camila <i>Nunes</i>")) {
      await db.modelo.update({ where: { id: bento.id }, data: { html: bento.html.replaceAll("Camila <i>Nunes</i>", "{{nome}}") } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV6" }, update: { valor: "1" }, create: { chave: "modelosProntosV6", valor: "1" } });
  }
  // Atualização única v7: evolui os templates principais para LPs completas e chamativas (mantendo 1 minimalista por nicho).
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV7" } }))) {
    const slugsV7 = [
      "garimpo-gastronomia",
      "garimpo-barbearia",
      "garimpo-oficina",
      "garimpo-academia",
      "garimpo-arquitetura",
      "garimpo-petshop",
      "garimpo-estetica-harmonizacao",
      "garimpo-estetica-spa",
      "garimpo-estetica-sobrancelhas",
      "garimpo-nutricao-esportiva",
      "garimpo-nutricao-comportamental",
    ];
    for (const slug of slugsV7) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV7" }, update: { valor: "1" }, create: { chave: "modelosProntosV7", valor: "1" } });
  }
  // Atualização única v8: campo de redes sociais (Instagram e Facebook) em todas as LPs extras.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV8" } }))) {
    for (const m of MODELOS_PRONTOS) {
      if (!m.slug.startsWith("garimpo-")) continue;
      await db.modelo.updateMany({ where: { slug: m.slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV8" }, update: { valor: "1" }, create: { chave: "modelosProntosV8", valor: "1" } });
  }
  // Atualização única v9: adiciona redes sociais (Instagram e Facebook) também nos 3 templates originais korely-*.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV9" } }))) {
    for (const slug of ["korely-clinica", "korely-editorial", "korely-bento"]) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV9" }, update: { valor: "1" }, create: { chave: "modelosProntosV9", valor: "1" } });
  }
  // Atualização única v10: ajuste mobile das abas em garimpo-clinica-motion e transição fluida da galeria em garimpo-estetica-cult.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV10" } }))) {
    for (const slug of ["garimpo-clinica-motion", "garimpo-estetica-cult"]) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV10" }, update: { valor: "1" }, create: { chave: "modelosProntosV10", valor: "1" } });
  }
  // Atualização única v11: curva cinematográfica ainda mais suave na expansão da galeria em garimpo-estetica-cult.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV11" } }))) {
    const m = MODELOS_PRONTOS.find((x) => x.slug === "garimpo-estetica-cult");
    if (m) await db.modelo.updateMany({ where: { slug: m.slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    await db.config.upsert({ where: { chave: "modelosProntosV11" }, update: { valor: "1" }, create: { chave: "modelosProntosV11", valor: "1" } });
  }
  // Atualização única v12: corrige [hidden] nas abas de garimpo-clinica-motion/gastronomia-maison e atualiza fotos de garimpo-nutricao-bento-pro.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV12" } }))) {
    for (const slug of ["garimpo-clinica-motion", "garimpo-nutricao-bento-pro", "garimpo-gastronomia-maison"]) {
      const m = MODELOS_PRONTOS.find((x) => x.slug === slug);
      if (m) await db.modelo.updateMany({ where: { slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    }
    await db.config.upsert({ where: { chave: "modelosProntosV12" }, update: { valor: "1" }, create: { chave: "modelosProntosV12", valor: "1" } });
  }
  // Atualização única v13: setas + arrastar com mouse no carrossel "Por onde começar" de korely-bento.
  if (!(await db.config.findUnique({ where: { chave: "modelosProntosV13" } }))) {
    const m = MODELOS_PRONTOS.find((x) => x.slug === "korely-bento");
    if (m) await db.modelo.updateMany({ where: { slug: m.slug }, data: { html: m.html, nome: m.nome, exemplo: JSON.stringify(m.exemplo) } });
    await db.config.upsert({ where: { chave: "modelosProntosV13" }, update: { valor: "1" }, create: { chave: "modelosProntosV13", valor: "1" } });
  }
  const faltam = MODELOS_PRONTOS.filter((m) => !feitos.includes(m.slug));
  if (!faltam.length) return;
  for (const m of faltam) {
    if (!(await db.modelo.findUnique({ where: { slug: m.slug } }))) await db.modelo.create({ data: { nome: m.nome, slug: m.slug, html: m.html, exemplo: JSON.stringify(m.exemplo) } });
  }
  const todos = JSON.stringify([...feitos, ...faltam.map((m) => m.slug)]);
  await db.config.upsert({ where: { chave: "modelosProntos" }, update: { valor: todos }, create: { chave: "modelosProntos", valor: todos } });
}
