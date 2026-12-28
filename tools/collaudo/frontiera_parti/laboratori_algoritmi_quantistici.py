"""I cinque laboratori sugli algoritmi quantistici (3.18.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-algoritmi-quantistici.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_circuiti import _traguardo
from .laboratori_quantistica import _premi
from .laboratori_statistica import _legge, _spunta


async def _esempio(v, quale):
    """Sceglie un esempio dal menu dello strumento."""
    await v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first.select_option(index=quale)
    await v.pg.wait_for_timeout(80)


async def _tocca(v, quante, quale, giu):
    """Tocca il posto `quale` di un disegno con `quante` colonne; `giu` è l'altezza, in parti del disegno."""
    q = await v.pg.locator('.lab-piano').bounding_box()
    largo = (44 + 402 * (quale + 0.5) / quante) / 460
    await v.pg.mouse.click(q['x'] + q['width'] * largo, q['y'] + q['height'] * giu)
    await v.pg.wait_for_timeout(80)


async def oracolo(v):
    """Due risposte diverse, una funzione che diventa costante, il segreto letto una volta, un periodo dalle letture."""

    async def deutsch(v, nome):
        await v.ultimo()
        await _legge(v, nome, '1|100%|1')
        await _legge(v, nome, v.T('le due risposte sono diverse', 'the two answers are different'), 'esito')

    async def jozsa(v, nome):
        await _legge(v, nome, v.T('4 su 8|0%|5|1', '4 out of 8|0%|5|1'))
        for posto in (1, 2, 4, 7):
            await _tocca(v, 8, posto, 0.24)
        await _legge(v, nome, v.T('0 su 8|100%|5|1', '0 out of 8|100%|5|1'))

    async def segreto(v, nome):
        for x, resto in ((1, '1|8|'), (2, '2|4|'), (4, '3|2|'), (8, '4|1|')):
            await corsa(v, 0, x)
            await _premi(v, 'Chiedi', 'Ask')
            await _legge(v, nome, resto)
        await _premi(v, 'Una domanda quantistica', 'One quantum question')
        await _legge(v, nome, '|1011')
        await _spunta(v, 0)
        await _spunta(v, 1)
        await _legge(v, nome, v.T('copia il segreto sui fili', 'copies the secret onto the wires'), 'esito')

    async def simon(v, nome):
        for _ in range(25):
            await _premi(v, 'Una lettura quantistica', 'One quantum reading')
        await _legge(v, nome, v.T('a = 1001', 'a = 1001'), 'esito')
        await _traguardo(v, nome)

    await banco(v, 'oracolo', [deutsch, jozsa, segreto, simon])


async def ricerca(v):
    """Tre passi su sedici casi, la freccia in cima e oltre, una formula con un quarto di soluzioni, il pareggio."""

    async def ampiezze(v, nome):
        for _ in range(6):
            await v.pg.locator('.lab-freccia').nth(3).click()
        await _legge(v, nome, '|96.1%|3')
        await v.ultimo()
        await _legge(v, nome, v.T('hanno cominciato a perdere', 'have started to lose'), 'esito')

    async def clausole(v, nome):
        await v.ultimo()
        await _legge(v, nome, v.T('2 su 8|3|25|13|100%', '2 out of 8|3|25|13|100%'))
        await _esempio(v, 1)
        await _legge(v, nome, v.T('1 su 8|4|', '1 out of 8|4|'))
        await _legge(v, nome, '|78.1%')

    prove = [
        ampiezze,
        dopo([(2, 6)], '7.18°|14.36°|99.7%|6'),
        clausole,
        dopo([(0, 12)], v.T('55|3.4 ore', '55|3.4 hours')),
    ]
    await banco(v, 'ricerca', prove)


async def trasformata(v):
    """Un passo che divide il registro e uno che non lo divide, le lancette di 11, il circuito fino in fondo, 12 più 7."""

    async def circuito(v, nome):
        await v.ultimo()
        await _legge(v, nome, '4|6|2|0')
        await corsa(v, 1, 2)
        await _legge(v, nome, '4|3|2|')

    prove = [
        dopo([(0, 8)], '4|8|4|12.5%'),
        dopo([(0, 11), (1, 15)], v.T('5/16 di giro', '5/16 of a turn')),
        circuito,
        dopo([(0, 12), (1, 7)], v.T('19|3. cioè 0011|4|', '19|3. that is 0011|4|')),
    ]
    await banco(v, 'trasformata', prove)


async def fase(v):
    """Il quarto di giro, le quattro cifre di 11/16, la fase a metà fra due posti, cinque soluzioni contate."""

    async def prova(v, nome):
        await _legge(v, nome, '72°|65.5%|')
        await _spunta(v)
        await _legge(v, nome, '|97.6%|')

    async def cifre(v, nome):
        await v.ultimo()
        await _legge(v, nome, '15|0.1011|0.6875|100%')
        await _traguardo(v, nome)

    async def livelli(v, nome):
        await _esempio(v, 1)
        await _premi(v, 'Prepara e leggi', 'Prepare and read')
        await _legge(v, nome, v.T('senza averne trovata nessuna', 'without having found any'), 'esito')

    await banco(v, 'fase', [prova, cifre, dopo([(0, 0.375)], '|100%|100%|15'), livelli])


async def periodo(v):
    """Una base che fallisce, il pettine che si sposta, la lettura 171, una chiave lunga il doppio."""

    async def potenze(v, nome):
        await corsa(v, 0, 14)
        await _legge(v, nome, v.T('2|14|questa base fallisce', '2|14|this base fails'))

    async def pettine(v, nome):
        for _ in range(3):
            await _premi(v, 'Leggi il secondo registro', 'Read the second register')
        await _legge(v, nome, v.T('i picchi restano fermi', 'the peaks stay still'), 'esito')
        await _premi(v, 'Trasforma e leggi il primo', 'Transform and read the first')
        await _legge(v, nome, v.T(' su 128', ' out of 128'))

    async def frazioni(v, nome):
        await _legge(v, nome, '|5/6|1|6')
        await corsa(v, 0, 171)
        await _legge(v, nome, v.T('|1/3|diverso da 1|6', '|1/3|different from 1|6'))
        await corsa(v, 0, 0)
        await _legge(v, nome, v.T('non dice nulla', 'says nothing'), 'esito')

    await banco(
        v, 'periodo', [potenze, pettine, frazioni, dopo([(0, 4096)], v.T('12386|2.1·10¹⁰|', '12386|2.1·10¹⁰|'))]
    )


TUTTI = [oracolo, ricerca, trasformata, fase, periodo]
