---
titre: Crear fichas y quiz
resume: Las instrucciones para añadir una ficha de repaso o un test a Revision Bachi, sin conocimientos técnicos. Basta con un archivo de texto: la web se encarga de la maquetación.
---

::: ejemplo ¿Prefieres escribir en Google Docs?
Sigue la [guía ilustrada Google Docs → GitHub](../enseignants.html): plantillas para copiar y después una exportación a Markdown. Esta página sigue siendo la referencia para la sintaxis.
:::

## El principio en 30 segundos

Cada ficha y cada quiz es un **simple archivo de texto** escrito en *Markdown*, una forma de escribir en la que unos pocos símbolos sirven para dar formato (`## ` para un título, `**negrita**`…).

1. Escribes o modificas un archivo en la carpeta `fiches/` o `quizz/` del repositorio de GitHub.
2. Guardas (*Commit changes*).
3. Alrededor de un minuto después, la web está actualizada: la página se maqueta automáticamente, con la ruta de navegación, los colores de la materia y el botón de idioma.

::: recordar
Una página = **dos archivos**: uno en francés (`.fr.md`) y otro en español (`.es.md`), con **el mismo nombre** y en **la misma carpeta**. Así el botón FR ⇄ ES puede pasar de uno a otro.
:::

## Dónde guardar los archivos

Las carpetas se convierten en las **categorías** de la web, y puedes anidar tantas como quieras:

```text
fiches/
├── histoire/
│   ├── _categorie.md          ← nombre y descripción de la carpeta (opcional)
│   ├── transicion.fr.md       ← la ficha en francés
│   └── transicion.es.md       ← la misma ficha en español
└── litterature/
    └── historia-de-una-maestra/
        ├── panorama.fr.md
        └── panorama.es.md
quizz/
└── histoire/
    ├── transicion.fr.md
    └── transicion.es.md
```

- **Nombre de los archivos**: en minúsculas, sin espacios ni tildes, con guiones (`guerra-civil.es.md`, no `Guerra Civil.md`). El nombre se convierte en la dirección de la página.
- **Los archivos que empiezan por `_`**, así como `README.md`, no se publican.

### Dar nombre a una carpeta: `_categorie.md`

Sin este archivo, la carpeta `guerra-civil` se muestra como «Guerra civil». Para elegir el nombre en los dos idiomas, la descripción y el color, añade en la carpeta un archivo `_categorie.md`:

```markdown
---
titre_fr: Histoire
titre_es: Historia
description_fr: L'Espagne et le monde au XXe siècle.
description_es: España y el mundo en el siglo XX.
matiere: histoire
ordre: 1
---
```

La **materia** de una carpeta se aplica a todo su contenido: no hace falta repetirla en cada ficha.

## Escribir una ficha

Copia esta plantilla en un archivo nuevo, por ejemplo `fiches/histoire/guerra-civil.es.md`, y sustituye el contenido:

```markdown
---
titre: La Guerra Civil española
sous_titre: 1936-1939
numero: 05
ordre: 2
etiquettes: [Guerra Civil, Franco, República]
resume: Una frase que resume la ficha; aparece arriba de la página y en la lista de fichas.
quiz: histoire/guerra-civil
---

## Primera parte

Un párrafo de clase, con las **palabras importantes en negrita**.

::: fechas
- **17 de julio de 1936** — Sublevación militar en el Protectorado de Marruecos.
- **1 de abril de 1939** — Fin de la guerra.
:::

::: recordar
La idea esencial que hay que memorizar.
:::

::: pregunta ¿Por qué dura tres años la guerra?
La respuesta, que permanece oculta hasta que el alumno hace clic.
:::
```

### El encabezado

El encabezado es el bloque entre las dos líneas `---`, al principio del archivo. **Las claves se escriben en francés, también en la versión española.**

| Clave | ¿Obligatoria? | Función |
| --- | --- | --- |
| `titre` | **sí** | El título de la página |
| `sous_titre` | no | Aparece en cursiva bajo el título |
| `resume` | recomendada | Una o dos frases de introducción, que también aparecen en la lista de fichas |
| `numero` | no | Número de la ficha («Ficha n.º 05») |
| `ordre` | no | Posición en la carpeta (1, 2, 3…). Sin orden: orden alfabético |
| `etiquettes` | no | Palabras clave entre corchetes, separadas por comas |
| `matiere` | no | `histoire`, `geographie`, `litterature`, `langue` o `methode` (si no, la de la carpeta) |
| `quiz` | no | El quiz asociado: su ruta dentro de `quizz/`, sin `.es.md` |

::: cuidado
Si un valor contiene dos puntos seguidos de un espacio o empieza por un asterisco, ponlo entre comillas: `titre: "*Historia de una maestra*: visión de conjunto"`.
:::

## El formato

| Escribes… | Obtienes… |
| --- | --- |
| `## Título de apartado` | Un título de apartado (también aparece en el índice) |
| `### Subtítulo` | Un subtítulo |
| `**texto**` | **texto en negrita** |
| `*texto*` | *texto en cursiva* |
| `==texto==` | ==texto resaltado== |
| `- elemento` | Una lista con viñetas |
| `1. elemento` | Una lista numerada |
| `> cita` | Una cita |
| `[texto](https://…)` | Un enlace a una web |
| `[texto](../geographie/autonomias.md)` | Un enlace a otra ficha (la web elige el idioma correcto) |
| `![descripción](imagen.jpg "Pie de foto")` | Una imagen, guardada en la misma carpeta que la ficha |
| `---` | Una línea de separación |

Para una **tabla**, separa las columnas con `|` y añade una línea de guiones bajo la primera fila:

```markdown
| Fecha | Acontecimiento |
| --- | --- |
| 1978 | Constitución |
```

Deja **una línea en blanco** entre dos párrafos, y antes y después de una lista, una tabla o un bloque.

## Los bloques especiales

Un bloque empieza con `:::` seguido de su tipo y termina con `:::` solo en una línea. Puedes añadir un título después del tipo: `::: ejemplo Un ejemplo concreto`. Cada tipo se puede escribir en francés **o** en español.

| Tipo | También aceptado | Resultado |
| --- | --- | --- |
| `recordar` | `retenir`, `esencial` | Recuadro oscuro «Para recordar»: la idea clave del apartado |
| `cuidado` | `attention`, `trampa` | Recuadro rojo para un error frecuente |
| `ejemplo` | `exemple` | Recuadro verde para un ejemplo |
| `definicion` | `definition` | Recuadro azul para un concepto |
| `vocabulario` | `vocabulaire`, `lexico` | Lista de vocabulario en dos columnas |
| `fechas` | `dates`, `cronologia` | Cronología: una línea por fecha, con el formato `- **fecha** — acontecimiento` |
| `pregunta` | `question`, `flashcard` | Tarjeta de memoria: la pregunta en la línea `:::`, la respuesta oculta debajo |
| `cita` | `citation` | Cita destacada |
| `metodo` | `methode` | Recuadro de consejos de método |

## Escribir un quiz

Un quiz es un test de opción múltiple. Cada pregunta empieza con `##`; las respuestas forman una lista en la que `[x]` marca una respuesta **correcta** y `[ ]` una incorrecta.

```markdown
---
titre: Quiz — La Guerra Civil
description: Seis preguntas para comprobar las fechas y los actores.
fiche: histoire/guerra-civil
melanger: oui
---

Un texto de introducción opcional, antes de la primera pregunta.

## ¿En qué año empieza la Guerra Civil?

- [ ] 1931
- [x] 1936
- [ ] 1939

> La sublevación militar tiene lugar el 17 de julio de 1936.

## ¿Qué bandos se enfrentan?

> Aquí se puede colocar un fragmento, una imagen o una consigna, antes de las respuestas.

- [x] Los republicanos
- [x] Los sublevados (nacionales)
- [ ] Solo los carlistas

> Explicación opcional, que se muestra cuando el alumno ha respondido.
```

Las reglas que hay que recordar:

- **Todo lo que se escribe antes de la lista** de respuestas (cita, imagen, consigna) se muestra con la pregunta.
- **Todo lo que se escribe después** es la explicación, que aparece una vez dada la respuesta. Es opcional, ¡pero muy útil!
- Si hay **varias `[x]`**, el alumno puede marcar varias respuestas y luego pulsa «Comprobar»; la pregunta solo es correcta si están marcadas todas las respuestas correctas, y solo ellas.
- Cada pregunta necesita al menos **dos respuestas** y al menos **una respuesta correcta**.

| Clave del encabezado | Función |
| --- | --- |
| `titre` | **Obligatoria.** El título del quiz |
| `description` | Una frase que aparece arriba y en la lista de quiz |
| `fiche` | La ficha asociada: su ruta dentro de `fiches/`, sin `.es.md` |
| `melanger` | `oui` para mezclar el orden de las respuestas en cada intento |
| `ordre`, `matiere` | Igual que en las fichas |

## Publicar desde GitHub

1. Abre el repositorio en GitHub y luego la carpeta que quieras (por ejemplo `fiches/histoire`).
2. Haz clic en **Add file → Create new file**. Escribe el nombre del archivo (`guerra-civil.es.md`); para crear una carpeta nueva, escribe su nombre seguido de `/` antes del nombre del archivo.
3. Pega la plantilla, complétala y haz clic en **Commit changes**.
4. Repite la operación para la versión francesa (`guerra-civil.fr.md`).
5. Para modificar un archivo existente, ábrelo y haz clic en el lápiz ✎.

Un minuto después, la página está en línea en **Las fichas** o **Los quiz**.

::: cuidado Si la página no aparece
La web comprueba cada archivo antes de publicar. Si hay un error (falta el título, una pregunta sin `[x]`, un enlace a una ficha que no existe…), **no se publica nada** y la versión anterior sigue en línea: en GitHub aparece una cruz roja ✗ junto a tu cambio. Haz clic en ella y luego en **Details**: el mensaje indica el archivo, la línea y el problema (en francés).
:::

Que falte una versión no es un error: si solo publicas la versión española, la página francesa muestra la ficha con la mención «Uniquement en espagnol» hasta que llegue la traducción.

## Antes de publicar: la lista de comprobación

- [ ] El archivo termina en `.fr.md` o `.es.md`, en minúsculas y sin tildes.
- [ ] El encabezado empieza y termina con `---` y contiene un `titre`.
- [ ] La versión en el otro idioma tiene exactamente el mismo nombre.
- [ ] Cada bloque `:::` está bien cerrado con `:::`.
- [ ] Cada pregunta de quiz tiene al menos una respuesta `[x]`.
- [ ] La información se ha revisado: ¡los alumnos repasan con ella!

## Previsualizar en tu ordenador (opcional)

Para quien se maneje con una terminal: en la carpeta de la web, `node render.js` genera las páginas en `pages/`, y `node render.js --check` comprueba los archivos sin generar nada. Después, abre `pages/es/fiches/index.html` en un navegador.

## Modificar una ficha o un quiz existente

1. **Localiza el archivo** dentro de `fiches/` o `quizz/` según la materia y el tema (por ejemplo, `fiches/histoire/transicion.es.md`).
2. **Abre el archivo en GitHub** y haz clic en el icono del lápiz (**Edit this file**) para cambiar el encabezado (`---`) o el contenido.
3. **Revisa el otro idioma**: editar `archivo.es.md` no actualiza `archivo.fr.md` automáticamente; abre también la versión francesa si cambia el sentido o la estructura.
4. **Guarda (*Commit changes*)**: la web se regenera automáticamente, o comprueba en local con `node render.js --check` y `node render.js`.

- **Cambiar el orden**: ajusta el valor `ordre:` en el encabezado de la ficha o del quiz.
- **Renombrar un archivo**: evita cambiar el nombre de un archivo ya enlazado sin revisar antes las referencias (`quiz:`, `fiche:` o enlaces relativos) que apuntan a él.