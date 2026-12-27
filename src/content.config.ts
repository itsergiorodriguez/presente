/* Reglas de los contenidos. Si una frase no tiene fuente, la página no se publica. */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const elemento = z.enum(['tierra', 'agua', 'fuego', 'aire']);
const coleccion = (nombre: string, schema: any) =>
  defineCollection({ loader: file(`src/contenido/${nombre}.json`), schema });

export const collections = {
  /* Textos largos. Cada archivo .md de src/contenido/lecturas es una lectura; los que empiezan con _ no se publican. */
  lecturas: defineCollection({
    loader: glob({ pattern: '[^_]*.md', base: './src/contenido/lecturas' }),
    schema: z.object({
      titulo: z.string().min(3).max(60), bajada: z.string().min(5).max(90),
      tema: z.enum(['ensenanzas', 'respiracion', 'energia']), elemento, orden: z.number(),
      autor: z.string().optional(), fuente: z.string().min(4), enlace: z.string().url().optional(),
      pregunta: z.string().refine((t) => t.includes('¿') && t.endsWith('?'), 'Tiene que ser una pregunta'),
    }),
  }),
  elementos: coleccion('elementos', z.object({ id: elemento, nombre: z.string(), sentido: z.string(), pregunta: z.string().refine((t) => t.includes('¿') && t.endsWith('?'), 'Tiene que ser una pregunta') })),
  frases: coleccion('frases', z.object({
    id: z.string(), elemento, texto: z.string().min(3).max(220), autor: z.string().min(3),
    fuente: z.string().min(4), enlace: z.string().url(),
    original: z.string().optional(), idioma: z.enum(['zh', 'ja', 'fa', 'el', 'pi', 'tr', 'en', 'de']).optional(),
  }).refine((f) => !f.original === !f.idioma, 'El texto original necesita su idioma')),
  musica: coleccion('musica', z.object({
    id: z.string(), grupo: z.enum(['piano', 'cuerdas', 'orquesta', 'oriente']), titulo: z.string(), autor: z.string(),
    interprete: z.string().min(3), segundos: z.number().positive(), licencia: z.string().min(3),
    archivo: z.string().url(), src: z.string(), ganancia: z.number().min(0.1).max(3),
  })),
  practicas: coleccion('practicas', z.object({
    id: z.string(), nombre: z.string(), resumen: z.string(), como: z.string(), cita: z.string(), autor: z.string(), fuente: z.string().min(4), nota: z.string().optional(),
    vueltas: z.number().int().positive(), pasos: z.array(z.object({ palabra: z.string(), apoyo: z.string(), segundos: z.number().min(2).max(12), aire: z.enum(['entra', 'sale']) })).min(2),
  })),
  viaje: coleccion('viaje', z.object({ id: z.string(), nombre: z.string(), titulo: z.string(), texto: z.string() })),
  quietud: coleccion('quietud', z.object({ id: z.string(), titulo: z.string(), texto: z.string(), silencio: z.number().optional() })),
};
