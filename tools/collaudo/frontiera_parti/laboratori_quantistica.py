"""I quattro laboratori sui fondamenti quantistici (3.16.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-quantistica.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_neurali import MENU
from .laboratori_statistica import _legge


async def _premi(v, it, en):
    await v.tasto(it, en).click()
    await v.pg.wait_for_timeout(80)


async def fenditure(v):
    """Cinquemila arrivi e una fenditura chiusa, tre frecce in cerchio, una strada chiusa, ventiquattro giri."""

    async def schermo(v, nome):
        await v.ultimo()
        await _legge(v, nome, v.T('5000|44.1 µm|100%|12', '5000|44.1 µm|100%|12'))
        punti = await v.pg.locator('.lab .arrivo-q').count()
        v.check(f'{nome}, ogni arrivo è un punto sullo schermo', punti == 5000, punti)
        await v.pg.locator(MENU).first.select_option('destra')
        await _legge(v, nome, v.T('senza frange', 'no fringes'), 'esito')
        nascosti = await v.pg.locator('.lab-dose[hidden]').count()
        v.check(f'{nome}, con una fenditura sola restano i cursori che servono', nascosti == 2, nascosti)

    async def interferometro(v, nome):
        await v.pg.locator(MENU).first.select_option('bassa')
        await _legge(v, nome, '25%|25%|50%')
        await corsa(v, 0, 90)
        await _legge(v, nome, '25%|25%|50%')
        await _premi(v, 'Altri mille fotoni', 'Another thousand photons')

    async def bomba(v, nome):
        await corsa(v, 0, 24)
        await _legge(v, nome, '|90.2%|9.8%')
        await v.pg.locator('.lab .lab-spunta input').uncheck()
        await _legge(v, nome, '|100%')

    await banco(v, 'fenditure', [schermo, dopo([(1, 120)], '0%|33.3%|0'), interferometro, bomba])


async def misura(v):
    """La seconda misura che ripete la prima, un filtro tolto, l’asse migliore, le due sole copie perfette."""

    async def porta(v, nome):
        await _premi(v, 'Misura', 'Measure')
        prima = (await v.conti()).split('|')
        await _premi(v, 'Misura', 'Measure')
        dopo_ = (await v.conti()).split('|')
        v.check(
            f'{nome}, la seconda misura ripete la prima',
            sorted(dopo_[:2]) == ['0%', '100%'] and dopo_[2] == f'{prima[2]}, {prima[2]}',
            (prima, dopo_),
        )
        await _premi(v, 'Prepara di nuovo lo stato', 'Prepare the state again')
        await _legge(v, nome, '50%|50%|')

    async def filtri(v, nome):
        await _legge(v, nome, '75%|75%|75%|42.2%')
        await v.pg.locator('.lab .lab-spunta input').nth(1).check()
        await _legge(v, nome, '75%|25%|18.8%')

    async def distingui(v, nome):
        await _legge(v, nome, '25%|14.6%|50%|29.3%')
        await _premi(v, 'Trova l’asse migliore', 'Find the best axis')
        await _legge(v, nome, '14.6%|14.6%|')
        v.check(f'{nome}, l’asse migliore è un traguardo', await v.pg.locator('.lab-esito.si').count() == 1)

    await banco(v, 'misura', [porta, filtri, distingui, dopo([(0, 90)], '0|1|100%')])


async def grandezze(v):
    """Lo stato sull’asse, tre strumenti in fila, X e Y nel polo, la porta X."""
    await banco(
        v,
        'grandezze',
        [
            dopo([(1, 60)], v.T('1 e -1|100%|1|1|0', '1 and -1|100%|1|1|0')),
            dopo([(1, 90)], '75%|50%|18.8%'),
            dopo([(0, 0)], '0|0|1|1'),
            dopo([(1, 0), (2, 0.5)], '100%|100%|1 µs'),
        ],
    )


async def coppie(v):
    """Un segno cambiato, strumenti opposti, gli angoli migliori, una luce toccata."""

    async def gioco(v, nome):
        await _premi(v, 'Angoli migliori', 'Best angles')
        await _legge(v, nome, '85.4%|75%|85.4%|2.828')
        await v.pg.locator(MENU).first.select_option('accordo')
        await _legge(v, nome, v.T('75%|75%|85.4%|8 su 16', '75%|75%|85.4%|8 of 16'))

    async def tre(v, nome):
        await v.pg.locator('.lab .lab-spunta input').nth(3).check()
        await _legge(v, nome, v.T('3 su 4', '3 of 4'))
        # la stessa luce, toccata sul disegno, torna verde
        posto = await v.pg.locator('.lab .lab-piano').evaluate(
            """s => {
                s.scrollIntoView({ block: 'center' });
                const p = new DOMPoint(152, 104).matrixTransform(s.getScreenCTM());
                return [p.x, p.y];
            }"""
        )
        await v.pg.mouse.click(*posto)
        await v.pg.wait_for_timeout(80)
        await _legge(v, nome, v.T('1 su 4', '1 of 4'))
        accese = await v.pg.locator('.lab .lab-spunta input:checked').count()
        v.check(f'{nome}, il disegno e le caselle vanno d’accordo', accese == 0, accese)

    await banco(
        v,
        'coppie',
        [
            dopo([(3, -1)], '-0.5|1|0'),
            dopo([(1, 180)], '50%|50%|0%|0|-1'),
            gioco,
            tre,
        ],
    )


TUTTI = [fenditure, misura, grandezze, coppie]
