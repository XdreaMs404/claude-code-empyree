# Empyrée

**Un thème animé et immersif pour l'app de bureau Claude Code.** Cinq décors vivants derrière la
conversation, un verre dépoli teinté à l'unisson, un rail de lumière le long des réponses de
Claude, et une petite planète à anneaux qui tourne pendant que Claude travaille.

[English version](README.md)

![Empyrée dans l'app de bureau Claude, ambiance Astre en or : une main tendue vers une planète à anneaux derrière la conversation](docs/images/screenshot-astre.jpg)

<sub>Capture d'écran de l'app de bureau Claude avec les réglages par défaut. Le texte de la
conversation est flouté exprès. Dans l'app, la scène bouge : les étoiles scintillent, la planète
tourne, et tout s'accélère quand Claude travaille.</sub>

![Empyrée autour des messages : une étoile et un filet au-dessus des vôtres, une planète et un rail de lumière le long des réponses de Claude](docs/images/screenshot-messages.jpg)

<sub>Autour de la conversation : une étoile et un filet au-dessus de vos messages, une planète et
un rail de lumière le long des réponses de Claude. Capture de l'app, texte flouté exprès.</sub>

## Ce que vous obtenez

- **Cinq ambiances**, chacune une scène SVG animée avec sa propre palette : Genèse, Astre, Ignis,
  Nyx et Iris.
- **Cinq teintes pour Astre** : or, rose, glace, jade et améthyste. La teinte recolore la scène,
  la couleur d'accent et le verre.
- **Verre teinté** : la barre de saisie, la barre latérale et les panneaux prennent la couleur de
  la nuit derrière eux. Vous réglez l'opacité et le flou.
- **Ornements autour de la conversation** : une planète et un filet au-dessus de chaque réponse,
  un rail de lumière sur son côté, une étoile au-dessus de vos messages, une petite orbite dans le
  pied de la barre de saisie, et un horizon facultatif au-dessus.
- **Il réagit** : la scène s'accélère quand Claude travaille et s'épanouit une fois à la fin du
  tour. On peut aussi la figer en image fixe.
- **Un seul réglage pour toutes les sessions** : un changement fait dans une session est repris
  par les autres en quelques secondes.

## Les cinq ambiances

<table>
  <tr>
    <td><img src="docs/images/scene-astre.jpg" alt="Astre : une main tendue vers une planète à anneaux dans une nuit étoilée"><br><b>Astre</b> (par défaut) : une main tendue vers un astre à anneaux, orbites, rivière d'étoiles.</td>
    <td><img src="docs/images/scene-genese.jpg" alt="Genèse : deux mains sur le point de se toucher dans un ciel pâle"><br><b>Genèse</b> : ciel peint, deux mains, une étincelle. Clair et doux.</td>
  </tr>
  <tr>
    <td><img src="docs/images/scene-ignis.jpg" alt="Ignis : traits de feu orange sur bleu profond"><br><b>Ignis</b> : traits de feu orange sur bleu profond, trame de caractères.</td>
    <td><img src="docs/images/scene-nyx.jpg" alt="Nyx : gerbe de poussière blanche et lavande sur noir"><br><b>Nyx</b> : gerbe de poussière blanche et lavande sur noir.</td>
  </tr>
  <tr>
    <td><img src="docs/images/scene-iris.jpg" alt="Iris : la même gerbe, irisée"><br><b>Iris</b> : la même gerbe, irisée : bleu, or, rose.</td>
    <td></td>
  </tr>
</table>

### Astre dans quatre autres teintes

![Astre en rose, glace, jade et améthyste](docs/images/preview-tints.jpg)

<sub>Aperçus. Rose, glace, jade, améthyste.</sub>

## Installer

Il faut l'app de bureau Claude (onglet Code) ou Claude Code dans un terminal, dans une version qui
accepte les mods. Empyrée a été construit et testé avec Claude Code 2.1.325.

**Dans l'app de bureau** : cliquez sur **+** à côté de la barre de saisie, puis **Plugins**,
**Add marketplace** avec `XdreaMs404/claude-code-empyree`, puis **Add plugin**.

**À l'invite d'une session en terminal** :

```
/plugin install empyree --marketplace XdreaMs404/claude-code-empyree
```

**Depuis un shell** :

```bash
claude plugin install empyree --marketplace XdreaMs404/claude-code-empyree
```

Répondez `y` pour ajouter la marketplace, puis choisissez la portée **user** pour que le thème
s'applique à toutes les sessions. Les sessions déjà ouvertes le prennent après `/reload-plugins`.

Le décor est dessiné par l'app de bureau. Un terminal ne dessine aucun thème : le mod y reste
discret.

## Utiliser

Tapez `/ambiance` pour ouvrir le panneau de réglages : chaque option y est un bouton.

Ou tapez un mot à la suite. Chaque mot a aussi une forme anglaise.

| À taper | Forme anglaise | Effet |
| --- | --- | --- |
| `/ambiance astre` (`genese`, `ignis`, `nyx`, `iris`) | `genesis` | Choisir une ambiance |
| `/ambiance suivante` | `next` | Passer à l'ambiance suivante |
| `/ambiance teinte or` (`rose`, `glace`, `jade`, `amethyste`) | `tint gold` (`pink`, `ice`, `jade`, `amethyst`) | Teinter Astre |
| `/ambiance voile 40` | `veil 40` | Opacité du verre sur la scène, de 15 à 92 (`auto` : celle de l'ambiance) |
| `/ambiance flou 4` | `blur 4` | Flou du verre, de 0 à 40 (`auto` : celui de l'ambiance) |
| `/ambiance verre` | `glass` | Verre teinté, oui ou non (Astre) |
| `/ambiance calme` | `still` | Figer la scène en image fixe |
| `/ambiance animee` | `animated` | La laisser bouger à nouveau |
| `/ambiance reactif` | `reactive` | Réagir au travail de Claude, ou non |
| `/ambiance signes` | `glyphs` | La trame de caractères d'Astre, oui ou non |
| `/ambiance orbites` | `orbits` | Les orbites autour de la planète, oui ou non |
| `/ambiance constellation` | `constellation` | La constellation, oui ou non |
| `/ambiance marque` | `mark` | La planète, le rail et l'étoile sur les messages, oui ou non |
| `/ambiance repere` | `beacon` | La petite orbite dans le pied de la barre de saisie, oui ou non |
| `/ambiance icone` | `icon` | La planète sur la ligne de travail, oui ou non |
| `/ambiance bande` | `band` | L'horizon au-dessus de la barre de saisie, oui ou non |

### Réglages par défaut

Une installation neuve s'ouvre sur Astre en or, animée et réactive, verre à 40 % d'opacité avec un
flou de 4, verre teinté, marques, repère et icône allumés, horizon éteint.

## Bon à savoir

- Le thème peut colorer la barre de saisie mais pas changer sa forme : son contour et ses boutons
  restent ceux de l'app.
- La planète remplace la marque de travail de l'app pendant que Claude réfléchit. Dès que Claude
  lance des outils, l'app dessine sa propre marque sur la ligne d'étape et un mod ne peut pas la
  remplacer à cet endroit.
- Les ornements autour de la conversation ne sont dessinés que dans l'app de bureau. L'app mobile
  devrait dessiner le décor aussi, mais cela n'a pas été testé.
- Les mods sont une partie récente de Claude Code. Une prochaine version de l'app peut changer ce
  qu'un thème a le droit de dessiner.

## Le personnaliser

Tout est dans [`empyree/`](empyree) :

- `hooks/register.tsx` : les ambiances (`LOOKS`), les réglages par défaut (`DEFAULTS`), les
  couleurs du verre (`GLASS`), la commande `/ambiance` et le panneau.
- `hooks/ornaments.ts` : les petits dessins SVG autour de la conversation.
- `hooks/scenes.ts` : les cinq scènes et leurs palettes, en texte SVG.
- `tests/` : ce que le thème promet, sous forme de tests.

Pour travailler sur une copie :

```bash
git clone https://github.com/XdreaMs404/claude-code-empyree
claude --plugin-dir claude-code-empyree/empyree
```

```bash
claude plugin validate claude-code-empyree/empyree
```

```bash
claude plugin test claude-code-empyree/empyree
```

## Retirer

```bash
claude plugin uninstall empyree@empyree
```

```bash
claude plugin marketplace remove empyree
```

## Crédits et licence

[MIT](LICENSE). Les scènes et les ornements sont des dessins SVG originaux faits pour ce thème. Les
mains de Genèse et d'Astre sont redessinées d'après *La Création d'Adam* de Michel-Ange (domaine
public).

Empyrée est un projet de la communauté. Il n'est ni réalisé ni approuvé par Anthropic.
