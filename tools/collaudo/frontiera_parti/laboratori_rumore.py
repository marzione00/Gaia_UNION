"""I tre laboratori su rumore, macchine e codici (3.19.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-rumore.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_algoritmi_quantistici import _esempio
from .laboratori_quantistica import _premi
from .laboratori_statistica import _legge, _spunta


async def _colpisci(v, x, y, alto):
    """Tocca un qubit dato il suo posto nel disegno, largo 460 e alto `alto`."""
    q = await v.pg.locator('.lab-piano').bounding_box()
    await v.pg.mouse.click(q['x'] + q['width'] * x / 460, q['y'] + q['height'] * y / alto)
    await v.pg.wait_for_timeout(80)


async def miscele(v):
    """La ricetta 0 oppure +, la coppia più legata, venti cadute di fila, l'eco alla fine della prova."""

    async def ricetta(v, nome):
        await corsa(v, 2, 90)
        await _legge(v, nome, v.T('0.75|0.601 bit|0.707', '0.75|0.601 bits|0.707'))
        await corsa(v, 0, 1)
        await _legge(v, nome, v.T('Il punto è sul bordo', 'The point is on the edge'), 'esito')

    async def meta(v, nome):
        await corsa(v, 0, 90)
        for direzione in (0, 45, 180):
            await corsa(v, 1, direzione)
            await _legge(v, nome, '50%|50%|1 bit')

    async def palla(v, nome):
        await _esempio(v, 3)
        await corsa(v, 1, 20)
        await _legge(v, nome, '0.107|0.012|53.8%|0.98')

    async def tempi(v, nome):
        await corsa(v, 0, 60)
        await _legge(v, nome, '0%|36.8%|75 µs')
        await _spunta(v)
        await _legge(v, nome, '44.9%|36.8%|75 µs')

    await banco(v, 'miscele', [ricetta, meta, palla, tempi])


async def macchine(v):
    """Un salto da terahertz nella stanza, la giunzione troppo debole, due atomi lontani, il processore da 105 qubit."""

    async def freddo(v, nome):
        await corsa(v, 1, 5.477)
        await _legge(v, nome, '|50%|240 mK')

    async def processore(v, nome):
        await _esempio(v, 1)
        await _legge(v, nome, '780|1.94%|')

    prove = [
        freddo,
        dopo([(0, 5)], '1.41 GHz|0.53 GHz|-881 MHz|268'),
        dopo([(0, 16)], v.T('ognuno risponde al laser per conto suo', 'each answers the laser on its own'), 'esito'),
        processore,
    ]
    await banco(v, 'macchine', prove)


async def sindromi(v):
    """Uno e due scambi su tre copie, una Y sui nove, il qubit innocente dei sette, la fila che attraversa la superficie."""

    async def tre(v, nome):
        await _colpisci(v, 150, 62, 318)
        await _legge(v, nome, v.T('11|X sul qubit 1|10%|2.8%', '11|X on qubit 1|10%|2.8%'))
        await _colpisci(v, 70, 62, 318)
        await _legge(v, nome, v.T('completa il danno', 'completes the damage'), 'esito')
        await corsa(v, 0, 0.6)
        await _legge(v, nome, '|60%|64.8%')

    async def nove(v, nome):
        # la lezione parte da una Z sul qubit 7: si toglie, e poi una Y colpisce il qubit 4
        await _esempio(v, 1)
        await _colpisci(v, 148, 52, 280)
        await _esempio(v, 2)
        await _colpisci(v, 148, 136, 280)
        await _legge(v, nome, v.T('00 11 00|11|X su 4. Z su 5|', '00 11 00|11|X on 4. Z on 5|'))
        await _esempio(v, 0)
        await _colpisci(v, 70, 136, 280)
        await _legge(v, nome, v.T('il dato è cambiato', 'the data has changed'), 'esito')

    async def sette(v, nome):
        await _legge(v, nome, v.T('101. cioè 5|010. cioè 2|nulla', '101. that is 5|010. that is 2|nothing'))
        await _colpisci(v, 150, 262, 290)
        await _legge(v, nome, v.T('110. cioè 6|', '110. that is 6|'))
        await _legge(v, nome, v.T('puntano al qubit sbagliato', 'point to the wrong qubit'), 'esito')

    async def superficie(v, nome):
        await _legge(v, nome, '49|2|3|2')
        frase = v.T('attraversa la superficie da un bordo all’altro', 'crosses the surface from one edge to the other')
        await _legge(v, nome, frase, 'esito')
        await _colpisci(v, 146, 146, 298)
        await _legge(v, nome, v.T('il dato è salvo', 'the data is safe'), 'esito')
        await _premi(v, 'Duemila prove', 'Two thousand trials')
        await v.pg.wait_for_timeout(1500)
        quote = await v.pg.locator('.lab-piano .barra-q').count()
        v.check(f'{nome}, tre distanze a confronto', quote == 3, quote)

    await banco(v, 'sindromi', [tre, nove, sette, superficie])


TUTTI = [miscele, macchine, sindromi]
