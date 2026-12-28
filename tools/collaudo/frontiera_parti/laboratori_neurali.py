"""I sei laboratori di reti neurali (3.15.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-neurali.test.mjs."""

from .banco import banco, corsa, dopo, fine
from .laboratori_apprendimento import premuto
from .laboratori_statistica import SCELTA, _legge, _spunta, scelto

# le tendine messe accanto al disegno, fuori dalla riga dei comandi
MENU = '.lab-riga select, .lab-lato .lab-campo select, .lab .lab-campo:not(.lab-strumento) select'


async def neuroni(v):
    """Tre rette che chiudono l’anello, le derivate di un neurone, l’inerzia nella valle, le scorciatoie."""

    async def discesa(v, nome):
        await v.pg.locator(SCELTA).first.select_option(index=1)
        await corsa(v, 2, 0.8)
        await _legge(v, nome, '|45')

    async def profonda(v, nome):
        await corsa(v, 0, 0.5)
        await _legge(v, nome, '8 · 10⁻¹⁰')
        await _spunta(v)
        await _legge(
            v,
            nome,
            v.T('attraversano tutti gli strati', 'go through all the layers'),
            'esito',
        )

    await banco(
        v,
        'neuroni',
        [fine('13|400|0%|4.1%'), fine('0.575|0.287|0.287'), discesa, profonda],
    )


async def filtri(v):
    """Il bordo sinistro del quadrato, la cifra spostata di due e due, sette strati di finestre, una mappa spenta."""

    async def mappe(v, nome):
        await v.pg.locator(MENU).first.select_option('3')
        # il centro della terza mappa, dalle misure del disegno a quelle dello schermo
        posto = await v.pg.locator('.lab .lab-piano').evaluate(
            """s => {
                s.scrollIntoView({ block: 'center' });
                const p = new DOMPoint(230, 64).matrixTransform(s.getScreenCTM());
                return [p.x, p.y];
            }"""
        )
        await v.pg.mouse.click(*posto)
        await v.pg.wait_for_timeout(80)
        trovato = (await v.conti()).split('|')
        v.check(
            f'{nome}, senza la terza mappa lo zero diventa altro', trovato[0] == '0' and trovato[1][0] != '0', trovato
        )

    await banco(
        v,
        'filtri',
        [
            scelto(2, '10 × 10|9|'),
            dopo([(1, 2), (2, 2)], '4.5%|95%'),
            dopo([(0, 4)], v.T('9 per 9', '9 by 9'), 'esito'),
            mappe,
        ],
    )


async def attenzione(v):
    """«La» che ascolta la mela, le fusioni che accorciano, il motivo ripreso, la temperatura minima."""

    async def pezzi(v, nome):
        await corsa(v, 0, 60)
        await _legge(v, nome, v.T('|3.2', '|3.08'))
        await corsa(v, 0, 400)
        await _legge(v, nome, v.T('|2.1', '|2.06'))

    async def motivo(v, nome):
        await v.ultimo()
        previsto, arriva = (await v.conti()).split('|')[1:3]
        v.check(
            f'{nome}, alla seconda passata il simbolo previsto arriva', previsto[0] == arriva[0], (previsto, arriva)
        )

    await banco(
        v,
        'attenzione',
        [
            dopo([(0, 3)], '99.5%'),
            pezzi,
            motivo,
            dopo([(0, 1), (1, 0.1)], v.T('|343', '|263')),
        ],
    )


async def genera(v):
    """Una zona di confine del piano, le due campane migliori, cinque esempi ritrovati, l’insistenza al massimo."""

    async def copre(v, nome):
        await v.tasto('La migliore che copre', 'The best that covers').click()
        await v.pg.wait_for_timeout(80)
        prezzo = await v.conti()
        await v.tasto('La migliore che sceglie', 'The best that chooses').click()
        await v.pg.wait_for_timeout(80)
        await _legge(v, nome, '|0.69')
        v.check(f'{nome}, le due campane hanno prezzi diversi', prezzo != await v.conti(), prezzo)

    await banco(
        v,
        'genera',
        [
            dopo([(0, 0), (1, 0)], '|'),
            copre,
            fine('100%|140|0', esempio=2),
            dopo([(0, 6)], '100%|9.4%|0.34'),
        ],
    )


async def agenti(v):
    """Tre tiri a mano, il labirinto fermo, la strada al largo, l’asta che resta in piedi."""

    async def leve(v, nome):
        await premuto('Tira la leva B', 'Pull lever B', '3|', volte=3)(v, nome)
        await _spunta(v)
        await _legge(v, nome, '|0')

    await banco(
        v,
        'agenti',
        [
            leve,
            fine('19|19|0.705'),
            fine('500|-19.1|17', esempio=1),
            dopo([(0, 80)], v.T('500 passi', '500 steps')),
        ],
    )


async def lente(v):
    """Le misure gemelle, la donna di prima classe, uno zero che diventa due, i falsi allarmi pareggiati."""

    async def importa(v, nome):
        await _spunta(v, 1)
        await _spunta(v, 2)
        await _legge(v, nome, v.T('58 su 60|5', '58 out of 60|5'))

    async def merito(v, nome):
        await v.pg.locator(MENU).first.select_option('0')
        await _legge(v, nome, '32.3%|95.2%|+18.1')

    async def soglie(v, nome):
        await v.tasto('Stessi falsi allarmi', 'Same false alarms').click()
        await v.pg.wait_for_timeout(80)
        tabella = await v.pg.locator('.lab').inner_text()
        v.check(f'{nome}, la soglia di B sale a 0,59', '0,59' in tabella or '0.59' in tabella, tabella[:200])

    await banco(
        v,
        'lente',
        [
            importa,
            merito,
            dopo([(1, 0.15)], v.T('adesso legge 2', 'now reads 2'), 'esito'),
            soglie,
        ],
    )


TUTTI = [neuroni, filtri, attenzione, genera, agenti, lente]
