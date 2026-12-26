"""I sette laboratori sui sistemi di calcolo (3.9.0). Gli attrezzi comuni stanno in banco.py."""

from .banco import banco, dopo, fine
from .visita import TESTO, punto


async def _tocca(v, x, y):
    """Un tocco sul disegno, in frazioni della sua larghezza e della sua altezza."""
    q = await v.pg.locator('.lab-piano').bounding_box()
    await v.pg.mouse.click(q['x'] + q['width'] * x, q['y'] + q['height'] * y)


async def bit(v):
    """Un bit acceso con un tocco, una somma che trabocca, il numero più vicino a 0,1, un testo riscritto."""

    async def accende(v, nome):
        await _tocca(v, 0.23, 0.36)
        c = punto(await v.conti())
        v.check(f'{nome}, il secondo bit vale 64', c.startswith('246|'), c)
        await v.tasto('Ribalta tutti', 'Flip all').click()
        c = punto(await v.conti())
        v.check(f'{nome}, ribaltando tutto resta 9', c.startswith('9|9|0x09'), c)

    async def scrive(v, nome):
        campo = v.pg.locator('.lab-comandi input[type=text]')
        await campo.fill('€')
        await v.pg.wait_for_timeout(60)
        c = punto(await v.conti())
        v.check(f'{nome}, il simbolo dell’euro occupa tre byte', c == '1|3', c)
        v.testi.append(await v.pg.evaluate(TESTO))

    await banco(v, 'bit', [accende, dopo([], '-106'), dopo([], '6.5'), scrive])


async def porte(v):
    """La luce delle scale si accende da un interruttore, il registro sposta un bit a ogni colpo."""

    async def scale(v, nome):
        await _tocca(v, 0.045, 0.3)
        y = await v.pg.locator('.lab-righe tr.qui').text_content()
        v.check(f'{nome}, un interruttore accende la luce', y.replace(' ', '') == '101', y)

    await banco(v, 'porte', [scale, fine('9|')])


async def processore(v):
    """Un programma scritto a mano si esegue fino in fondo; uno sbagliato dice la riga."""
    pg = v.pg
    await v.apri('processore')
    await v.comune('processore')
    await pg.locator('.lab-altro summary').click()
    editor = pg.locator('.lab-editor')
    await editor.fill('mov rax, 6\nmov rbx, 7\nimul rax, rbx')
    await v.tasto('Esegui', 'Run').click()
    await v.ultimo()
    disegno = await pg.locator('.lab-piano').text_content()
    v.check('processore, sei per sette fa quarantadue', '42' in disegno, disegno)
    v.testi.append(await pg.evaluate(TESTO))
    await editor.fill('mov rax, 6\nmovv rbx, 7')
    await v.tasto('Esegui', 'Run').click()
    avviso = await pg.locator('.lab-avviso').text_content()
    v.check('processore, un’istruzione sbagliata dice dov’è', '2' in avviso and 'movv' in avviso, avviso)
    v.testi.append(avviso)
    await v.scatto('processore')


async def cache(v):
    """Con sedici blocchi anche le colonne aspettano una volta su quattro; dieci accessi, tre trovati."""
    prove = [fine('192 ', esempio=1, gesti=[(1, 4)]), fine('10|4|3|0')]
    await banco(v, 'cache', prove)


async def sistema(v):
    """Turni brevi, una pagina assente, nove assenze con tre quadri."""
    prove = [
        fine('2.75|0.25|5', esempio=2),
        dopo([(0, 16)], '2 × 16 + 0 = 32'),
        fine('9|7'),
    ]
    await banco(v, 'sistema', prove)


async def rete(v):
    """Un messaggio lungo in quattro trame, la riga più precisa, una finestra intera, il canale diviso."""

    async def lontano(v, nome):
        campo = v.pg.locator('.lab-comandi input[type=text]')
        await campo.fill('10.1.47.255')
        await campo.press('Enter')
        c = punto(await v.conti())
        v.check(f'{nome}, 10.1.47.255 sta ancora nelle aule', '10.1.32.0/20' in c, c)
        await campo.fill('10.1.47.999')
        await campo.press('Enter')
        avviso = await v.pg.locator('.lab-avviso').text_content()
        v.check(f'{nome}, un indirizzo impossibile lascia un avviso', len(avviso) > 10, avviso)
        v.testi.append(avviso)

    prove = [
        fine('4|58|5232', esempio=2),
        lontano,
        dopo([(0, 7)], '14|8 per 8 pacchetti|100%' if not v.inglese else '14|8 for 8 packets|100%'),
        dopo([], '81%'),
    ]
    await banco(v, 'rete', prove)


async def tabelle(v):
    """Un'interrogazione riscritta, una chiave completata con un tocco, un indice su due livelli, una scrittura persa."""

    async def riscrive(v, nome):
        campo = v.pg.locator('.lab-editor')
        chiede = v.T('SELECT COUNT(*) FROM stelle', 'SELECT COUNT(*) FROM stars')
        await campo.fill(chiede)
        await v.tasto('Esegui', 'Run').click()
        await v.ultimo()
        righe = (
            await v.pg.locator('.lab-esecuzione').first.locator('.lab-tabella').last.locator('td').all_text_contents()
        )
        v.check(f'{nome}, le stelle sono cinque', righe == ['5'], righe)
        await campo.fill('SELECT FROM')
        await v.tasto('Esegui', 'Run').click()
        avviso = await v.pg.locator('.lab-avviso').text_content()
        v.check(f'{nome}, un’interrogazione scritta male lascia un avviso', len(avviso) > 10, avviso)
        v.testi.append(avviso)

    async def completa(v, nome):
        await _tocca(v, 0.8, 0.27)
        c = await v.conti()
        v.check(f'{nome}, aggiunto il corso la chiave è completa', await v.pg.locator('.lab-esito.si').count() == 1, c)

    prove = [riscrive, completa, fine('3|3|13|48'), fine('70|x = 120')]
    await banco(v, 'tabelle', prove)


TUTTI = [bit, porte, processore, cache, sistema, rete, tabelle]
