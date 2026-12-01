# Portal Web Unificat — Col·lecció «Jesús de Natzaret»

Aquesta carpeta (**`_publicacio_web/`**) reuneix en un únic paquet estàtic la **pàgina d'entrada (Portal)** i totes les aplicacions interactives de la col·lecció (`revista-01/` a `revista-04/`), llest per publicar en **un sol repositori de GitHub Pages** (opció recomanada) o en **un sol lloc de Netlify**.

## Estructura de la carpeta
- `index.html`, `portal.css`, `portal.js`: Portal principal amb les portades, perfil d'alumne compartit, estat de progrés en viu, propagació automàtica de `?desti=`, visor de materials docents i modal docent centralitzat.
- `materials_docents.js`: Catàleg de materials complementaris per al professorat (PowerPoint/Slides, Kahoots, vídeos, PDFs, enllaços de còpia, etc.).
- `revista-01/` .. `revista-04/`: Aplicacions interactives completes amb botó de retorn **Col·lecció**.
- `Code.gs`: Script únic per enganxar a Google Sheets (**Extensions → Apps Script**).
- `.nojekyll`: Indica a GitHub Pages que serveixi tots els arxius directament sense processament Jekyll.

---

## Com afegir o actualitzar materials complementaris docents
1. Obre `_publicacio_web/index.html` al navegador en local (o la teva web publicada afegint **`?editor=1`** a la URL).
2. Prem al peu de la pàgina **"Gestionar Materials Docents"**.
3. Tria la pestanya de la revista (`Núm. 1`, `Núm. 2`, etc.), indica el tipus de recurs, l'acció del botó, el títol, la URL de descàrrega o còpia (inclou un assistent 1-clic per transformar enllaços de Google Slides/Docs/Drive a `/copy` o descàrrega directa) i la descripció.
4. Prem **"Desar arxiu materials_docents.js"** i desa'l dins `_publicacio_web/` (i `_plantilla_comuna/`). Per actualitzar la web publicada, només cal tornar a pujar aquest únic fitxer `materials_docents.js` al repositori de GitHub o a Netlify.
5. **Visibilitat intel·ligent:** Quan un alumne obre un enllaç de Classroom (`?desti=...` sense `mode=docent`), el botó `Materials complementaris` queda **completament ocult** perquè l'alumnat no vegi els Kahoots, solucionaris ni presentacions docents.

---

## Com publicar-ho en 1 sol repositori de GitHub Pages (Recomanat)
1. Crea un repositori públic nou a [github.com/new](https://github.com/new) (per exemple `jesus-de-natzaret`).
2. Obre la carpeta `_publicacio_web/` al teu ordinador i puja-hi **tot el seu contingut** a l'arrel del repositori (via GitHub Desktop, Git, o arrossegant els fitxers a **Add file → Upload files** en tandes de menys de 100 fitxers).
3. Ves a **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → **Save**.
4. La teva URL pública quedarà activa a:
   `https://<el-teu-usuari>.github.io/jesus-de-natzaret/`

*(Alternativa Netlify: arrossega directament la carpeta `_publicacio_web/` sencera a **Sites → Add new site → Deploy manually**).*

---

## Com vincular el Google Sheet (1 sol cop per a totes les revistes)
1. Enganxa el nou `Code.gs` dins el teu Google Sheet (**Extensions → Apps Script**), prem **Desa** i ves a **Implementa → Nova implementació → Aplicació web**.
   - **Executa com a:** `Jo`
   - **Qui hi té accés:** `Qualsevol persona` *(imprescindible perquè l'enviament des de GitHub Pages funcioni sense bloquejos CORS; igualment detecta el correu dels alumnes dins el mateix domini Google Workspace)*.
   - En autoritzar-lo el primer cop, concedeix el permís perquè l'script llegeixi el correu de sessió dins el domini escolar Google Workspace.
2. Obre la URL pública del Portal (`https://<usuari>.github.io/jesus-de-natzaret/`), baixa al peu i prem **"Configuració Docent (Enllaços Google Sheet)"**.
3. Enganxa la URL `/exec` i, opcionalment, escriu el nom del grup de Classroom (ex. `Grup A`) perquè ja vingui preomplert automàticament. Tot seguit copia:
   - **L'enllaç únic del Portal** (tot el dossier sencer per als alumnes en un sol clic), o
   - **L'enllaç directe de cada revista individual** per programar tasques concretes a Google Classroom o Moodle.
4. La pestanya **`Resultats`** registrarà les **8 columnes** amb **`Email Alumne`** com a identificador clau: `Data i Hora | Tema | Email Alumne | Alumne | Grup | Nota | Encerts | Detall de Respostes`.