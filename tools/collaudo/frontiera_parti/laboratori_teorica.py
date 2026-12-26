"""I cinque laboratori di informatica teorica (3.11.0). Gli attrezzi comuni stanno in banco.py; `punto` cambia in punti anche le
virgole degli elenchi, e gli attesi qui sotto ne tengono conto."""

from .banco import banco, corsa, fine
from .visita import TESTO, punto


async def _tasti(v, *nomi):
    for italiano, inglese in nomi:
        await v.tasto(italiano, inglese).click()
        await v.pg.wait_for_timeout(60)


def _con(gesti, atteso, dove='conti', esempio=0):
    """Una prova: scelto un esempio, si premono i tasti e si spostano i cursori, poi si legge un testo."""

    async def prova(v, nome):
        if esempio:
            esempi = v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first
            await esempi.select_option(index=esempio)
        for gesto in gesti:
            await (corsa(v, *gesto) if isinstance(gesto[0], int) else _tasti(v, gesto))
        voluto = atteso if isinstance(atteso, str) else v.T(*atteso)
        trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
        v.check(f'{nome}, si legge {voluto}', voluto in trovato, trovato)

    return prova


def _al_termine(atteso, esempio, dove='esito'):
    """Una prova sull'ultimo passo di un esempio, con la frase attesa nelle due lingue."""

    async def prova(v, nome):
        await fine(v.T(*atteso), dove, esempio)(v, nome)

    return prova


async def grammatiche(v):
    """Sette sviluppi per tre coppie di parentesi, due letture di una somma, un errore trovato, il triangolo pieno."""
    apre, sparisce = ('S → ( S ) S',) * 2, ('S → ε',) * 2
    prove = [
        _con([apre, apre, sparisce, apre, sparisce, sparisce, sparisce], '|7|(())()'),
        fine('2|2', esempio=1),
        _al_termine(('la parola è accettata', 'the word is accepted'), 0),
        _con([], ('In cima c’è S', 'At the top there is S'), 'esito'),
    ]
    await banco(v, 'grammatiche', prove)


async def limiti(v):
    """Una casella cambiata sulla diagonale, una fila di tessere trovata, sedici partenze lente, la regola novanta."""
    prove = [
        _con([], '1', 'esito'),
        _con([('Fai cercare la macchina', 'Let the machine search')], '2. 1. 3. 2. 4', 'esito'),
        _con([(0, 50)], '84|16'),
        _con([], '01011010', esempio=1),
    ]
    await banco(v, 'limiti', prove)


async def certificati(v):
    """Una somma trovata, l'insieme più grande di una griglia, tre nodi per tre clausole, la soglia oltre la quale è no."""
    migliore = ('Mostra una risposta migliore', 'Show a best answer')
    prove = [
        _con([('Prova tutte le scelte', 'Try all the choices')], ('150 su 150', '150 of 150')),
        _con([migliore], '3|0', esempio=1),
        _con([], ('0 su 3', '0 of 3')),
        _con([(1, 11)], '160|0%'),
    ]
    await banco(v, 'certificati', prove)


async def classi(v):
    """Otto finali e tre valori ricordati, settantadue testimoni, la classe dei problemi risolti, sedici cammini."""

    async def mappa(v, nome):
        q = await v.pg.locator('.lab-piano').bounding_box()
        await v.pg.mouse.click(q['x'] + q['width'] / 2, q['y'] + q['height'] * 0.968)
        await v.pg.wait_for_timeout(60)
        e = await v.esito()
        v.check(f'{nome}, toccando il bordo si legge di EXP', 'EXP' in e, e)

    prove = [
        _al_termine(('8 su 8|0', '8 of 8|0'), 0, 'conti'),
        _con([], ('72 su 90', '72 of 90')),
        mappa,
        _con([], ('0 non esce mai', '0 never comes out'), 'esito', 1),
    ]
    await banco(v, 'classi', prove)


async def lambda_calcolo(v):
    """Due per tre in sette riduzioni, un termine senza tipo, una prova che si rompe e una riparata a mano."""

    async def prove(v, nome):
        esempi = v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first
        await esempi.select_option(index=3)
        await v.ultimo()
        e = await v.esito()
        v.check(f'{nome}, la prova si rompe con un controesempio', 'n = 0' in e, e)
        v.testi.append(await v.pg.evaluate(TESTO))
        await v.pg.locator('.lab-altro summary').click()
        await v.pg.locator('.lab-altro input').nth(2).fill('2 * s == i * (i + 1) and i <= n')
        await _tasti(v, ('Risali', 'Climb'))
        await v.ultimo()
        buoni = await v.pg.locator('.lab-obblighi li.si').count()
        v.check(f'{nome}, con la proprietà intera i tre obblighi reggono', buoni == 3, buoni)

    await banco(v, 'lambda', [fine('15', esempio=1), _al_termine(('non ha tipo', 'has no type'), 3), prove])


TUTTI = [grammatiche, limiti, certificati, classi, lambda_calcolo]
