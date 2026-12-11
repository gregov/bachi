---
titre: Créer des fiches et des quiz
resume: Le mode d'emploi pour ajouter une fiche de révision ou un QCM sur Revision Bachi, sans connaissances techniques. Un fichier texte suffit, le site s'occupe de la mise en page.
---

::: exemple Vous préférez écrire dans Google Docs ?
Suivez le [guide illustré Google Docs → GitHub](../enseignants.html) : des modèles à copier, puis un export en Markdown. Cette page-ci reste la référence pour la syntaxe.
:::

## Le principe en 30 secondes

Chaque fiche et chaque quiz est un **simple fichier texte** écrit en *Markdown*, une façon d'écrire où quelques symboles servent à la mise en forme (`## ` pour un titre, `**gras**`…).

1. Tu écris ou modifies un fichier dans le dossier `fiches/` ou `quizz/` du dépôt GitHub.
2. Tu enregistres (*Commit changes*).
3. Environ une minute plus tard, le site est à jour : la page est mise en forme automatiquement, avec le fil d'Ariane, les couleurs de la matière et le bouton de langue.

::: retenir
Une page = **deux fichiers** : un en français (`.fr.md`) et un en espagnol (`.es.md`), avec **le même nom** et dans **le même dossier**. C'est ce qui permet au bouton FR ⇄ ES de passer de l'un à l'autre.
:::

## Où ranger les fichiers

Les dossiers deviennent les **catégories** du site, et tu peux en imbriquer autant que tu veux :

```text
fiches/
├── histoire/
│   ├── _categorie.md          ← nom et description du dossier (facultatif)
│   ├── transicion.fr.md       ← la fiche en français
│   └── transicion.es.md       ← la même fiche en espagnol
└── litterature/
    └── historia-de-una-maestra/
        ├── panorama.fr.md
        └── panorama.es.md
quizz/
└── histoire/
    ├── transicion.fr.md
    └── transicion.es.md
```

- **Nom des fichiers** : en minuscules, sans espaces ni accents, avec des tirets (`guerra-civil.fr.md`, pas `Guerra Civil.md`). Le nom devient l'adresse de la page.
- **Les fichiers qui commencent par `_`**, ainsi que `README.md`, ne sont pas publiés.

### Nommer un dossier : `_categorie.md`

Sans ce fichier, le dossier `guerra-civil` s'affiche « Guerra civil ». Pour choisir le nom dans les deux langues, la description et la couleur, ajoute dans le dossier un fichier `_categorie.md` :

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

La **matière** d'un dossier s'applique à tout ce qu'il contient : inutile de la répéter dans chaque fiche.

## Écrire une fiche

Copie ce modèle dans un nouveau fichier, par exemple `fiches/histoire/guerra-civil.fr.md`, puis remplace le contenu :

```markdown
---
titre: La guerre civile espagnole
sous_titre: 1936-1939
numero: 05
ordre: 2
etiquettes: [Guerre civile, Franco, République]
resume: Une phrase qui résume la fiche ; elle apparaît en haut de la page et dans la liste des fiches.
quiz: histoire/guerra-civil
---

## Première partie

Un paragraphe de cours, avec des **mots importants en gras**.

::: dates
- **17 juillet 1936** — Soulèvement militaire au Maroc espagnol.
- **1ᵉʳ avril 1939** — Fin de la guerre.
:::

::: retenir
L'idée essentielle à mémoriser.
:::

::: question Pourquoi la guerre dure-t-elle trois ans ?
La réponse, qui reste cachée jusqu'au clic de l'élève.
:::
```

### L'en-tête

L'en-tête est le bloc entre les deux lignes `---`, tout en haut du fichier. **Les clés restent en français, même dans la version espagnole.**

| Clé | Obligatoire ? | Rôle |
| --- | --- | --- |
| `titre` | **oui** | Le titre de la page |
| `sous_titre` | non | Affiché en italique sous le titre |
| `resume` | conseillé | Une ou deux phrases d'introduction, reprises dans la liste des fiches |
| `numero` | non | Numéro de la fiche (« Fiche nº 05 ») |
| `ordre` | non | Position dans le dossier (1, 2, 3…). Sans ordre : classement alphabétique |
| `etiquettes` | non | Mots-clés entre crochets, séparés par des virgules |
| `matiere` | non | `histoire`, `geographie`, `litterature`, `langue` ou `methode` (sinon, celle du dossier) |
| `quiz` | non | Le quiz associé : son chemin dans `quizz/`, sans `.fr.md` |

::: attention
Si une valeur contient deux-points suivis d'un espace ou commence par un astérisque, mets-la entre guillemets : `titre: "*Historia de una maestra* : vue d'ensemble"`.
:::

## La mise en forme

| Tu écris… | Tu obtiens… |
| --- | --- |
| `## Titre de partie` | Un titre de partie (il apparaît aussi dans le sommaire) |
| `### Sous-titre` | Un sous-titre |
| `**texte**` | **texte en gras** |
| `*texte*` | *texte en italique* |
| `==texte==` | ==texte surligné== |
| `- élément` | Une liste à puces |
| `1. élément` | Une liste numérotée |
| `> citation` | Une citation |
| `[texte](https://…)` | Un lien vers un site |
| `[texte](../geographie/autonomias.md)` | Un lien vers une autre fiche (le site choisit la bonne langue) |
| `![description](image.jpg "Légende")` | Une image, placée dans le même dossier que la fiche |
| `---` | Une ligne de séparation |

Pour un **tableau**, sépare les colonnes par `|` et ajoute une ligne de tirets sous la première ligne :

```markdown
| Date | Événement |
| --- | --- |
| 1978 | Constitution |
```

Laisse **une ligne vide** entre deux paragraphes, avant et après une liste, un tableau ou un bloc.

## Les blocs spéciaux

Un bloc commence par `:::` suivi de son type, et se termine par `:::` seul sur une ligne. Tu peux ajouter un titre après le type : `::: exemple Un exemple concret`. Chaque type s'écrit en français **ou** en espagnol.

| Type | Aussi accepté | Rendu |
| --- | --- | --- |
| `retenir` | `recordar`, `essentiel` | Encadré foncé « À retenir » : l'idée-clé de la partie |
| `attention` | `cuidado`, `piege` | Encadré rouge pour une erreur fréquente |
| `exemple` | `ejemplo` | Encadré vert pour un exemple |
| `definition` | `definicion` | Encadré bleu pour une notion |
| `vocabulaire` | `vocabulario`, `lexique` | Liste de vocabulaire sur deux colonnes |
| `dates` | `fechas`, `chronologie` | Frise : une ligne par date, au format `- **date** — événement` |
| `question` | `pregunta`, `flashcard` | Carte mémoire : la question sur la ligne `:::`, la réponse cachée en dessous |
| `citation` | `cita` | Citation mise en valeur |
| `methode` | `metodo` | Encadré de conseils de méthode |

## Écrire un quiz

Un quiz est un QCM. Chaque question commence par `##` ; les réponses forment une liste où `[x]` marque une **bonne** réponse et `[ ]` une mauvaise.

```markdown
---
titre: Quiz — La guerre civile
description: Six questions pour vérifier les dates et les acteurs.
fiche: histoire/guerra-civil
melanger: oui
---

Un texte facultatif d'introduction, avant la première question.

## En quelle année la guerre civile commence-t-elle ?

- [ ] 1931
- [x] 1936
- [ ] 1939

> Le soulèvement militaire a lieu le 17 juillet 1936.

## Quels camps s'affrontent ?

> Un extrait, une image ou une consigne peut être placé ici, avant les réponses.

- [x] Les républicains
- [x] Les nationalistes
- [ ] Les monarchistes carlistes seuls

> Explication facultative, affichée une fois que l'élève a répondu.
```

Les règles à retenir :

- **Tout ce qui est écrit avant la liste** de réponses (citation, image, consigne) s'affiche avec la question.
- **Tout ce qui est écrit après** est l'explication, montrée une fois la réponse donnée. Elle est facultative mais très utile !
- S'il y a **plusieurs `[x]`**, l'élève peut cocher plusieurs réponses puis clique sur « Vérifier » ; la question n'est juste que si toutes les bonnes réponses, et elles seules, sont cochées.
- Il faut au moins **deux réponses** et au moins **une bonne réponse** par question.

| Clé de l'en-tête | Rôle |
| --- | --- |
| `titre` | **Obligatoire.** Le titre du quiz |
| `description` | Une phrase affichée en haut et dans la liste des quiz |
| `fiche` | La fiche associée : son chemin dans `fiches/`, sans `.fr.md` |
| `melanger` | `oui` pour mélanger l'ordre des réponses à chaque essai |
| `ordre`, `matiere` | Comme pour les fiches |

## Publier depuis GitHub

1. Ouvre le dépôt sur GitHub, puis le dossier voulu (par exemple `fiches/histoire`).
2. Clique sur **Add file → Create new file**. Tape le nom du fichier (`guerra-civil.fr.md`) ; pour créer un nouveau dossier, tape son nom suivi de `/` avant le nom du fichier.
3. Colle le modèle, complète-le, puis clique sur **Commit changes**.
4. Recommence pour la version espagnole (`guerra-civil.es.md`).
5. Pour modifier un fichier existant, ouvre-le et clique sur le crayon ✎.

Une minute plus tard, la page est en ligne dans **Les fiches** ou **Les quiz**.

::: attention Si la page n'apparaît pas
Le site vérifie chaque fichier avant de publier. En cas d'erreur (titre manquant, question sans `[x]`, lien vers une fiche qui n'existe pas…), **rien n'est publié** et l'ancienne version reste en ligne : sur GitHub, une croix rouge ✗ apparaît à côté de ton enregistrement. Clique dessus puis sur **Details** : le message indique le fichier, la ligne et le problème, en français.
:::

Une version manquante n'est pas une erreur : si tu publies seulement la version française, la page espagnole affiche la fiche avec la mention « Solo en francés » en attendant la traduction.

## Avant de publier : la liste de vérification

- [ ] Le fichier se termine par `.fr.md` ou `.es.md`, en minuscules et sans accents.
- [ ] L'en-tête commence et se termine par `---` et contient un `titre`.
- [ ] La version dans l'autre langue porte exactement le même nom.
- [ ] Chaque bloc `:::` est bien refermé par `:::`.
- [ ] Chaque question de quiz a au moins une réponse `[x]`.
- [ ] Les informations ont été relues : les élèves révisent avec !

## Prévisualiser sur son ordinateur (facultatif)

Pour qui est à l'aise avec un terminal : dans le dossier du site, `node render.js` génère les pages dans `pages/`, et `node render.js --check` vérifie les fichiers sans rien générer. Ouvre ensuite `pages/fr/fiches/index.html` dans un navigateur.


## Modifier une fiche ou un quiz existant

1. **Retrouve le fichier** dans `fiches/` ou `quizz/` selon la matière et le thème (par exemple `fiches/histoire/transicion.fr.md`).
2. **Ouvre le fichier sur GitHub** et clique sur l'icône crayon (**Edit this file**) pour modifier l'en-tête (`---`) ou le corps du texte.
3. **Pense à la seconde langue** : modifier `fichier.fr.md` ne met pas à jour `fichier.es.md` automatiquement ; ouvre aussi la version espagnole si le sens ou la structure change.
4. **Enregistre (*Commit changes*)** : le site se régénère automatiquement, ou vérifie localement avec `node render.js --check` puis `node render.js`.

- **Changer l'ordre d'affichage** : ajuste la valeur `ordre:` dans l'en-tête de la fiche ou du quiz concerné.
- **Renommer un fichier** : évite de renommer un fichier déjà partagé sans vérifier les liens (`quiz:`, `fiche:` ou liens relatifs) qui pointent vers lui.