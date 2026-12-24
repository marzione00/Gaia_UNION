/** The map as text, for the keyboard and for screen readers. */
import { rapporto } from '../../craft/swarm.js';
import { clamp } from '../../renderer/math.js';
import { SYSTEM_COUNT, systemForPlanet } from '../../scene/systems.js';
import { GUIDE, unitStatus } from '../atlas-model.js';
import { LUNGA, TITOLO } from '../ingresso.js';
import { passageLabel } from '../passages.js';

export const semanticMethods = {
    semanticKey() {
        return [
            this.S.system,
            this.S.selected,
            this.S.sector,
            this.hoverId,
            this.sheet,
            this.query,
            this.page,
            this.previewPage,
            this.level,
            this.pathId,
            this.guideStep,
            this.prefs.textScale,
            this.prefs.contrast,
            this.store.data.updatedAt
        ].join('|');
    },

    semanticText() {
        const m = this.module,
            system = m ? this.world.systems[systemForPlanet(m.planetIndex)] : null;
        if (!m || !system) return '';
        let text = `Mappa di GAIA: quattro bracci, uno per disciplina, e ${SYSTEM_COUNT} aree tematiche. ${system.discipline}, area ${system.name}, ${system.planets.length} unità. Selezionata: ${m.title}. ${m.description}. ${unitStatus(m, this.store.data).label}.`;
        if (this.sheet === 'detail') {
            const d = this.bundle.courses.find(d => d.id === this.catalogue.modules[this.S.selected].id);
            text +=
                ' ' +
                d.steps[0].text[['base', 'intermediate', 'advanced'][this.level]].join(' ') +
                ' Ambito: ' +
                d.scope;
        }
        if (this.sheet === 'welcome')
            text =
                TITOLO +
                '. ' +
                LUNGA +
                ' Scegli come cominciare: esplora la galassia, studia un argomento, mettiti alla prova o segui un percorso.';
        if (this.sheet === 'guide')
            text += ' Guida, ' + GUIDE[this.guideStep].title + '. ' + GUIDE[this.guideStep].text;
        if (this.sheet === 'rapporto' && this.world.frontier) text += ' ' + rapporto(this.world.frontier).text;
        if (this.sheet === 'esercizi' && this.drill?.list.length) {
            const D = this.drill,
                e = D.list[clamp(D.i, 0, D.list.length - 1)],
                pick = D.chosen[D.i];
            text +=
                ` Esercizio ${D.i + 1} di ${D.list.length}, ${e.title}. ${e.prompt} Risposte: ${e.options.map((o, k) => 'ABCD'[k] + ', ' + o).join('; ')}.` +
                (pick === undefined
                    ? ''
                    : ` ${pick === e.correct ? 'Esatto.' : 'La risposta corretta è ' + e.options[e.correct] + '.'} ${e.steps.join(' ')}`);
        }
        if (this.sheet === 'list')
            text += ' ' + this.results.length + ' risultati per ' + (this.query || 'tutti gli argomenti') + '.';
        if (this.path) text += ' Percorso attivo: ' + this.path.title + '.';
        const e = this.explored,
            ps = this.passagesFrom(system.id);
        text +=
            ` Esplorati ${e.visited} sistemi su ${e.systems}; passaggi scoperti ${e.opened} su ${e.passages}. Da quest’area ${ps.open.length} passaggi scoperti su ${ps.total}` +
            (ps.open.length ? ': ' + ps.open.map(p => passageLabel(p, system.id)).join(', ') + '.' : '.');
        return text;
    }
};
