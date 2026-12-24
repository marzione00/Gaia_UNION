/** The accessible layer: the buttons and the text of the view for the keyboard and for screen readers. */
import { docKey } from '../documents.js';
import { followKey } from '../scene/world/follow.js';
import { physicsText, planetPhysics, speciesCount } from '../worlds/planet-physics.js';
import { atlas, education, lessons, library, readerIndex, ui, world } from './core/context.js';
import { semantic } from './core/dom.js';
import { signatures } from './core/input.js';
import { craftEntry } from './core/models.js';
import { nav } from './core/names.js';
import { pdfIndexes } from './core/resources.js';
import { state, store } from './core/state.js';
import { activeEducation, selected } from './core/units.js';
import { expeditionsOpen, physicsOpen } from './core/where.js';
import { tourText } from './navigation/tour.js';
import { craftPageText } from './screens/craft/craft.js';
import { gaiaText } from './screens/gaia.js';
import { expeditionsText } from './screens/orbit/expeditions.js';
import { cardReveal } from './screens/orbit/physics.js';
import { outpostText } from './screens/outpost.js';
import { thematicText } from './screens/paths.js';
import { quizList } from './screens/quiz.js';
import { regionText } from './screens/region.js';
import { shipText } from './screens/ship.js';
import { sourcesText } from './screens/sources.js';
import { followText } from './screens/system/follow.js';
import { sceneActions } from './screens/system/system.js';

export function syncSemantic() {
    const accessibleButtons = atlas?.sheet ? [...ui.buttons] : [...ui.buttons, ...sceneActions()];
    const signature =
        state.scene +
        '|' +
        (atlas?.sheet || '') +
        '|' +
        accessibleButtons.map(b => b.id + ':' + b.label + ':' + Boolean(b.disabled)).join('|');
    if (signature !== signatures.buttons) {
        const focused = document.activeElement?.dataset?.id;
        semantic.replaceChildren();
        const heading = document.createElement('h1');
        heading.textContent = 'GAIA — ' + (nav.find(n => n[0] === state.scene)?.[1] || state.scene);
        semantic.append(heading);
        const content = document.createElement('article');
        content.id = 'semantic-text';
        semantic.append(content);
        for (const b of accessibleButtons) {
            let el = document.createElement(b.slider ? 'input' : 'button');
            el.dataset.id = b.id;
            if (b.slider) {
                el.type = 'range';
                el.min = b.min;
                el.max = b.max;
                el.step = b.step;
                el.value = b.value;
                el.setAttribute('aria-label', b.label);
                el.oninput = () => ui.buttons.find(x => x.id === b.id)?.action(Number(el.value));
            } else {
                el.textContent = b.label;
                el.disabled = Boolean(b.disabled);
                if (b.key)
                    el.setAttribute(
                        'aria-keyshortcuts',
                        b.key
                            .split(' ')
                            .map(
                                k => ({ '⇧': 'Shift', '↵': 'Enter', Spazio: 'Space', Esc: 'Escape', '−': '-' })[k] || k
                            )
                            .join(' ')
                    );
                el.onclick = () => [...ui.buttons, ...sceneActions()].find(x => x.id === b.id)?.action?.();
            }
            el.onfocus = () => {
                ui.focus = b.id;
                const match = /^scene-system-(\d+)$/.exec(b.id);
                if (state.scene === 'galaxy' && match) atlas?.focusKey(Number(match[1]));
            };
            el.onblur = () => {
                if (ui.focus === b.id) ui.focus = null;
            };
            semantic.append(el);
        }
        signatures.buttons = signature;
        signatures.text = '';
        const restore = semantic.querySelector(`[data-id="${focused}"]`);
        if (restore) restore.focus();
    }
    for (const b of ui.buttons.filter(b => b.slider)) {
        const e = semantic.querySelector(`[data-id="${b.id}"]`);
        if (e && document.activeElement !== e) e.value = b.value;
    }
    const key = state.tour
        ? 'tour-' + (state.tour.profile || '') + '-' + state.tour.step
        : state.scene === 'system' && state.follow && world.followed
          ? 'follow-' + followKey(state.follow) + '-' + Math.floor(state.time / 5)
          : physicsOpen()
            ? 'physics-' + state.selected + '-' + store.data.updatedAt
            : expeditionsOpen()
              ? 'expeditions-' + state.selected + '-' + store.data.updatedAt
              : state.scene === 'ship'
                ? 'ship-' + store.data.updatedAt + '-' + (state.shipPage || 0)
                : state.scene === 'gaia'
                  ? 'gaia-' +
                    store.data.updatedAt +
                    '-' +
                    state.gaiaTab +
                    '-' +
                    (state.gaiaPage || 0) +
                    '-' +
                    state.gaiaWorld
                  : state.scene === 'region'
                    ? 'region-' + state.system + '-' + store.data.updatedAt
                    : state.scene === 'craft'
                      ? 'craft-' +
                        craftEntry().id +
                        '-' +
                        (world.viewerInfo?.full ?? 0) +
                        '-' +
                        (state.craftDrill
                            ? state.craftDrill.id +
                              state.craftDrill.seed +
                              '-' +
                              state.craftDrill.i +
                              '-' +
                              state.craftDrill.chosen.join('.')
                            : '')
                      : state.scene === 'outpost'
                        ? 'outpost-' + state.system + '-' + store.data.updatedAt
                        : state.scene === 'galaxy' || atlas?.sheet
                          ? atlas?.semanticKey()
                          : state.scene === 'paths'
                            ? 'paths-' +
                              (state.pathsKind || 'unita') +
                              '-' +
                              education.pathIndex +
                              '-' +
                              education.pathPage +
                              '-' +
                              (state.pathsPage || 0) +
                              '-' +
                              (library?.paths ? 1 : 0) +
                              '-' +
                              store.data.updatedAt
                            : ['mission', 'pilot'].includes(state.scene)
                              ? activeEducation().semanticKey()
                              : state.scene === 'theory'
                                ? lessons[state.reader]?.sections[state.section]?.id
                                : state.scene === 'quiz'
                                  ? quizList()[state.quizIndex]?.id + (state.quizSolution ? '-solution' : '-question')
                                  : state.scene === 'pdf'
                                    ? 'pdf-' + state.pdfPage
                                    : state.scene;
    if (key !== signatures.text) {
        const el = document.querySelector('#semantic-text');
        if (el)
            el.textContent = state.tour
                ? tourText()
                : state.scene === 'system' && state.follow && world.followed
                  ? followText()
                  : physicsOpen()
                    ? 'Dati fisici del pianeta ' +
                      selected().title +
                      '. ' +
                      physicsText(planetPhysics()[state.selected], speciesCount(state.selected), cardReveal())
                    : expeditionsOpen()
                      ? expeditionsText(selected())
                      : state.scene === 'ship'
                        ? shipText()
                        : state.scene === 'gaia'
                          ? gaiaText()
                          : state.scene === 'craft'
                            ? craftPageText()
                            : state.scene === 'outpost'
                              ? outpostText()
                              : state.scene === 'region'
                                ? regionText()
                                : state.scene === 'galaxy' || atlas?.sheet
                                  ? atlas?.semanticText()
                                  : state.scene === 'paths'
                                    ? state.pathsKind === 'tematici' && library
                                        ? thematicText()
                                        : education.semanticPathsText()
                                    : ['mission', 'pilot'].includes(state.scene)
                                      ? activeEducation().semanticText()
                                      : state.scene === 'pdf'
                                        ? pdfIndexes[docKey(state.pdfDoc)]?.[state.pdfPage - 1]?.text
                                        : state.scene === 'sources'
                                          ? sourcesText()
                                          : readerIndex[key]?.text || selected().description;
        signatures.text = key;
    }
}
