"""I cinque laboratori sugli algoritmi (3.10.0). Gli attrezzi comuni stanno in banco.py; `punto` cambia in punti anche le virgole
degli elenchi, e gli attesi qui sotto ne tengono conto."""

from .banco import banco, dopo, fine
from .visita import TESTO, punto


async def _esempio(v, quale):
    await v.pg.locator('.lab-comandi .lab-campo:not(.lab-strumento) select').first.select_option(index=quale)
    await v.pg.wait_for_timeout(60)


async def programma(v):
    """Una funzione ricorsiva scritta a mano si esegue fino in fondo; un nome mancante dice la riga."""
    pg = v.pg
    await v.apri('programma')
    await v.comune('programma')
    await pg.locator('.lab-altro summary').click()
    editor = pg.locator('.lab-editor')
    await editor.fill('def f(n):\n    if n < 2:\n        return 1\n    return n * f(n - 1)\nprint(f(5))')
    await v.tasto('Esegui', 'Run').click()
    await v.ultimo()
    uscita = await pg.locator('.lab-uscita').text_content()
    v.check('programma, cinque fattoriale fa 120', '120' in uscita, uscita)
    v.testi.append(await pg.evaluate(TESTO))
    await editor.fill('x = 1\nprint(x + y)')
    await v.tasto('Esegui', 'Run').click()
    await v.ultimo()
    frase = await v.esito()
    v.check('programma, il nome che manca è detto con la sua riga', '2' in frase and 'y' in frase, frase)
    v.testi.append(await pg.evaluate(TESTO))
    await editor.fill('x = (1')
    await v.tasto('Esegui', 'Run').click()
    avviso = await pg.locator('.lab-avviso').text_content()
    v.check('programma, una riga scritta male lascia un avviso', '1' in avviso and len(avviso) > 10, avviso)
    v.testi.append(avviso)
    await v.scatto('programma')


async def strutture(v):
    """Due scontri fra sei chiavi, un albero raddrizzato, un mucchio svuotato in ordine, un gruppo accorciato."""
    prove = [
        fine('0.75|2|1.5', esempio=1),
        fine('7|3|2.43|4', esempio=1),
        fine('1. 2. 3. 4', esempio=2),
        fine('1|3|2', esempio=2),
    ]
    await banco(v, 'strutture', prove)


async def ordina(v):
    """Nove inversioni e dodici confronti, tre domande dopo uno scambio, il perno sbagliato che tocca il quadrato."""

    async def domande(v, nome):
        await v.tasto('Scambia b e c', 'Exchange b and c').click()
        c = punto(await v.conti())
        v.check(f'{nome}, con 20, 30, 10 servono tre domande', c.endswith('c = 10|3|6|3'), c)

    async def gara(v, nome):
        await _esempio(v, 1)
        disegno = await v.pg.locator('.lab-piano').text_content()
        v.check(f'{nome}, su dati in ordine il primo perno costa tutte le coppie', disegno.count('32640') == 2, disegno)

    await banco(v, 'ordina', [fine('12|18', esempio=1), domande, gara])


async def crescita(v):
    """Fin dove arriva un quadrato in un secondo, la media sotto tre, le foglie di Strassen."""

    async def curve(v, nome):
        await _esempio(v, 1)
        righe = (await v.pg.locator('.lab table.lab-righe').text_content()).replace('\u202f', '')
        v.check(f'{nome}, in un secondo n² arriva a 31622', '31622' in righe, righe)

    async def livelli(v, nome):
        await _esempio(v, 4)
        c = punto(await v.conti())
        v.check(f'{nome}, le foglie di Strassen', c == '64|269053|117649|2.807', c)

    await banco(v, 'crescita', [curve, dopo([], '127|192|2.95|128'), livelli])


async def progetto(v):
    """Tre impegni su tre, uno zaino da 18, un arco negativo, un taglio da dieci, un giro che arriva al migliore."""
    prove = [
        fine('B. D. E|3|3'),
        fine('18', 'esito', esempio=1),
        fine('A 0. B 3. C 2. D 0. E 2'),
        fine('10|4 + 6 = 10'),
        fine('280.5|280.5|0%', esempio=1),
    ]
    await banco(v, 'progetto', prove)


TUTTI = [programma, strutture, ordina, crescita, progetto]
