<div align="center">
<img src="public/favicon.svg" width="84" alt="">

# Presente

**Hoy es un regalo. Por eso se llama presente.**

Una página para respirar, reflexionar y volver a uno mismo.

[**Entrar a Presente →**](https://presente.it-sergiorodriguez.workers.dev/)

</div>

[![Portada de Presente](public/compartir.jpg)](https://presente.it-sergiorodriguez.workers.dev/)

## La experiencia

Una flor de partículas se abre con la respiración. Desde ahí se puede recorrer el viaje del aire por el cuerpo, leer frases con su fuente, escuchar música y hacer un momento de quietud.

- **Contenido cuidado:** ninguna frase se publica sin su fuente.
- **Música real:** grabaciones de licencia libre, con créditos a sus intérpretes.
- **Motor visual propio:** escenas en WebGL2, sin librerías 3D.

## Tecnología

| Parte | Con qué |
|---|---|
| Estructura y páginas | **Astro 7** |
| Escenas y transiciones | **WebGL2** con sombreadores propios, hasta 150.000 partículas |
| Contenidos | Archivos JSON validados en cada compilación |
| Sonido | Web Audio, con grabaciones reales de licencia libre |
| Letra | Alegreya y Alegreya Sans, incluidas en el proyecto |
| Alojamiento | Cloudflare Workers |

## Dónde está cada cosa

```
src/
  contenido/     ← los textos: frases, preguntas, música, viaje, quietud
  content.config.ts   reglas: ninguna frase se publica sin su fuente
  escena/        el motor visual
    escenas.js      colores y movimiento de cada escena
    formas.js       cómo se arma cada figura
    sombreadores.js cómo se mueve
  apartados/     lo que hace cada solapa
  layouts/       base común de todas las páginas
  pages/         las direcciones del sitio
```

**Para agregar una frase** se edita `src/contenido/frases.json`. **Para cambiar una pregunta**, `src/contenido/elementos.json`. No hace falta tocar el código.

## Comandos

```bash
npm install       # la primera vez
npm run dev       # verla en http://localhost:4321
npm run build     # compilar en dist/
npm run musica    # opcional: guardar las grabaciones en el proyecto
```

Necesita Node 22.23.4 o superior.

## Publicación en Cloudflare

- Comando de compilación: `npm run build`
- Comando de publicación: `npx wrangler deploy`
- Dirección actual: https://presente.it-sergiorodriguez.workers.dev/
- Dominio previsto: `presente.smr-dev.com.ar`

Después de conectarlo, cada `git push` publica solo.

## Créditos

Los intérpretes y las licencias están en `src/contenido/musica.json` y en **Créditos**, dentro de la página. Varias grabaciones son CC BY o CC BY-SA: hay que mantener esos créditos.

---

<div align="center">
<sub>Diseño y desarrollo: <a href="https://smr-dev.com.ar">Sergio M. Rodríguez</a> · Villa Mercedes, San Luis</sub>
</div>
