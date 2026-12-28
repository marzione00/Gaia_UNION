"""I sette laboratori di apprendimento automatico (3.14.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-apprendimento.test.mjs."""

from .banco import banco, corsa, dopo, fine
from .laboratori_statistica import SCELTA, _legge, _spunta, scelto


def premuto(it, en, atteso, dove='conti', volte=1):
    """Una prova: un tasto con le sue parole nelle due lingue, poi un testo che deve comparire."""

    async def prova(v, nome):
        for _ in range(volte):
            await v.tasto(it, en).click()
            await v.pg.wait_for_timeout(80)
        await _legge(v, nome, atteso, dove)

    return prova


async def validazione(v):
    """Il grado che sbaglia meno, i tre pezzi dell’errore, le cinque parti, le colonne scelte troppo presto."""
    await banco(
        v,
        'validazione',
        [
            dopo([(0, 3)], '0.059|0.102|4|0.063'),
            dopo([(0, 3)], '0.006|0.057|0.16|0.224'),
            dopo([(0, 4)], '0.161 ± 0.037|0.187|4'),
            dopo([(1, 1)], '67.5%|49.3%|50%'),
        ],
    )


async def classifica(v):
    """Quarantacinque vicini, la curva più credibile, la soglia più conveniente, le undici cifre sbagliate."""

    async def cifre(v, nome):
        await _legge(v, nome, v.T('189 su 200|90.6%|0.194', '189 of 200|90.6%|0.194'))
        await _spunta(v)
        await _legge(v, nome, v.T('dice 8 con sicurezza 46%', 'says 8 with confidence 46%'), 'esito')

    await banco(
        v,
        'classifica',
        [
            dopo([(0, 45)], '7%|9%'),
            premuto('Trova la curva migliore', 'Find the best curve', '0.1671|0.1671'),
            premuto('Trova la soglia che costa meno', 'Find the cheapest threshold', '51.5%|87%|20.5%|29.4'),
            cifre,
        ],
    )


async def alberi(v):
    """Il taglio che separa meglio, tre domande in fila, cento alberi con le misure a sorte, cinquanta correzioni."""

    async def taglio(v, nome):
        await v.pg.locator(SCELTA).nth(0).select_option(index=1)
        await v.tasto('Trova il taglio migliore', 'Find the best cut').click()
        await _legge(v, nome, v.T('49 e 5|1 e 45|0.5|0.11|0.39', '49 and 5|1 and 45|0.5|0.11|0.39'))

    await banco(
        v,
        'alberi',
        [
            taglio,
            dopo([(0, 3)], '6|3|2%|9%'),
            dopo([(0, 100), (1, 1)], '18.3%|13.4%'),
            dopo([(0, 50)], '0.036|0.098|50|0.098'),
        ],
    )


async def margine(v):
    """La strada larga 2,37 su tre punti, i punti sollevati, il confine a campana, la lunghezza più credibile."""

    async def morbido(v, nome):
        await v.pg.locator(SCELTA).first.select_option(index=2)
        await corsa(v, 0, 12)
        await _legge(v, nome, v.T('17 su 100|4%|13.2%', '17 of 100|4%|13.2%'))

    async def salita(v, nome):
        await v.pg.locator(SCELTA).first.select_option(index=1)
        await _legge(v, nome, v.T('-1.9 e 0.3|0.185', '-1.9 and 0.3|0.185'))
        await corsa(v, 0, 1)
        await v.pg.locator(SCELTA).first.select_option(index=2)
        await _legge(v, nome, '|0.008|')

    await banco(
        v,
        'margine',
        [
            premuto('Trova la strada più larga', 'Find the widest road', '2.37|2.37|0'),
            salita,
            morbido,
            premuto('Scegli la lunghezza più credibile', 'Choose the most credible length', '0.23 ± 1.07|4|-4.65'),
        ],
    )


async def raggruppa(v):
    """Tre centri fermi al loro posto, il petalo da 1,7 diviso fra due campane, il legame completo, le due lune, il caso."""

    async def zone(v, nome):
        await corsa(v, 0, 0.5)
        await _legge(v, nome, '5|92|10')
        await _spunta(v)
        await _legge(v, nome, '2|92|')

    await banco(
        v,
        'raggruppa',
        [
            fine('112.6|112.6|112.6|26; 26; 26'),
            fine('-47.97|32%'),
            scelto(1, '5.03|3.89'),
            zone,
            dopo([(0, 3)], '112.6|0.661|0.95 ± 0.071|3|3'),
        ],
    )


async def componenti(v):
    """L’ombra più lunga dei petali, cinque componenti dei vini, venti dosi di una cifra, i vicini che prendono scorciatoie."""
    await banco(
        v,
        'componenti',
        [
            dopo([(0, 25)], v.T('0.813 a 24.5°|94.3%', '0.813 at 24.5°|94.3%')),
            dopo([(0, 5)], '80.2%'),
            dopo([(0, 20)], v.T('20 al posto di 64|90.2%', '20 instead of 64|90.2%')),
            dopo([(0, 7)], '0.615|0.713'),
        ],
    )


async def indizi(v):
    """L’erba e la strada bagnate, i cammini chiusi e riaperti, le estrazioni che tornano al valore esatto, venti lanci."""

    async def rete(v, nome):
        await v.tasto('erba bagnata', 'wet grass').click()
        await v.tasto('strada bagnata', 'wet road').click()
        await _legge(v, nome, v.T('da 34% a 96.2%', 'from 34% to 96.2%'))

    async def cammini(v, nome):
        await v.tasto('conosco: nuvole', 'I know: clouds').click()
        await _legge(v, nome, v.T('chiuso in nuvole|nulla', 'closed at clouds|nothing'))
        await v.tasto('conosco: erba bagnata', 'I know: wet grass').click()
        await _legge(v, nome, '|0.626')

    await banco(
        v,
        'indizi',
        [rete, cammini, dopo([(0, 4.4)], '46.57%|46.29%'), dopo([(2, 20)], v.T('19 su 20', '19 of 20'))],
    )


TUTTI = [validazione, classifica, alberi, margine, raggruppa, componenti, indizi]
