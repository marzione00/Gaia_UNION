"""I quattro laboratori su comunicazione e sicurezza (3.24.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-comunicazione.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_algoritmi_quantistici import _esempio
from .laboratori_applicazioni import _scegli
from .laboratori_quantistica import _premi
from .laboratori_statistica import _legge


async def _in_fondo(v):
    await v.pg.locator('.lab-freccia').nth(4).click()
    await v.pg.wait_for_timeout(150)


async def trasporto(v):
    """Due cifre con un qubit, il teletrasporto fino in fondo, due giri di distillazione, mille chilometri in quattro tratti."""

    async def superdensa(v, nome):
        await _in_fondo(v)
        await _legge(v, nome, '1|100%|2')
        await corsa(v, 0, 0.9)
        await _legge(v, nome, '1|90%|1.373')

    async def trasferimento(v, nome):
        await _legge(v, nome, v.T('0|75%|ancora presto', '0|75%|too early'))
        await _in_fondo(v)
        await _legge(v, nome, '2|100%|25%')

    async def fedelta(v, nome):
        await corsa(v, 0, 0.75)
        await _legge(v, nome, '0.833|0.833|0.75|1')
        await corsa(v, 2, 2)
        await _legge(v, nome, '0.885|0.885|0.827|7.3')

    async def catena(v, nome):
        await _esempio(v, 1)
        await _legge(v, nome, '536.6 ms|0.3%|0.854')
        await corsa(v, 1, 2)
        await _legge(v, nome, v.T('4 minuti|uno su 10⁵|0.923', '4 minutes|one in 10⁵|0.923'))

    await banco(v, 'trasporto', [superdensa, trasferimento, fedelta, catena])


async def chiavi(v):
    """Eva che ferma ogni fotone, il filtro a metà strada, le parità di blocchi diversi, la fibra che ammutolisce."""

    async def scambio(v, nome):
        await _legge(v, nome, v.T('10 su 16|0|0%', '10 of 16|0|0%'))
        await _esempio(v, 2)
        await _legge(v, nome, v.T('10 su 16|5|24.2%', '10 of 16|5|24.2%'))
        await _premi(v, 'Altri fotoni', 'Other photons')
        await _legge(v, nome, v.T('5 su 16|0|24.2%', '5 of 16|0|24.2%'))

    async def intruso(v, nome):
        await _legge(v, nome, '25%|75%|0.5|0.3%')
        await _esempio(v, 1)
        await _legge(v, nome, '25%|85.4%|0.399|0.3%')

    async def riconcilia(v, nome):
        await _in_fondo(v)
        await _legge(v, nome, '0|48|62|62|145')
        await _scegli(v, 1, '8')
        await _in_fondo(v)
        await _legge(v, nome, '0|66|62|62|127')

    async def fibra(v, nome):
        await _legge(v, nome, '10%|0.79|1%|2.6·10⁶|100.1 µs')
        await corsa(v, 0, 100)
        await _legge(v, nome, v.T('Senza stati esca la linea è già muta', 'the line is already silent'), 'esito')
        await corsa(v, 0, 210)
        await _legge(v, nome, v.T('nessuna chiave', 'no key'), 'esito')

    await banco(v, 'chiavi', [scambio, intruso, riconcilia, fibra])


async def reticoli(v):
    """La base lunga ridotta, il segreto che resta solo, il tremito vicino al confine, la matrice senza struttura."""

    async def base(v, nome):
        await _legge(v, nome, v.T('10.3 e 6.4|5.99|3.16|1.61', '10.3 and 6.4|5.99|3.16|1.61'))
        await _in_fondo(v)
        await _legge(v, nome, v.T('3.16 e 3.61|1.04|1.61|1.61', '3.16 and 3.61|1.04|1.61|1.61'))

    async def errori(v, nome):
        await corsa(v, 0, 2)
        await _legge(v, nome, v.T('9 su 289|(12. 9)|ancora nascosto', '9 of 289|(12. 9)|still hidden'))
        await corsa(v, 0, 4)
        await _legge(v, nome, v.T('1 su 289|(12. 9)|(5. 12)', '1 of 289|(12. 9)|(5. 12)'))

    async def cifra(v, nome):
        await _legge(v, nome, v.T('49 su 97|1|±1|zero', '49 of 97|1|±1|zero'))
        await _esempio(v, 2)
        await _legge(v, nome, v.T('50 su 97|1|±4|0.64%', '50 of 97|1|±4|0.64%'))

    async def moduli(v, nome):
        await corsa(v, 0, 3)
        await _legge(v, nome, '768 × 768|2304|3456|')
        await v.pg.locator('.lab input[type=checkbox]').first.click()
        await v.pg.wait_for_timeout(120)
        await _legge(v, nome, '768 × 768|589824|884736|')

    await banco(v, 'reticoli', [base, errori, cifra, moduli])


async def migrazione(v):
    """I contratti e le cartelle cliniche, la macchina che lavora un mese, il falsario senza controllo, le firme nuove."""

    async def falsario(v, nome):
        async def settima():
            # il 7 della prima riga: il disegno è largo 460, le colonne distano 44, le righe 36
            q = await v.pg.locator('.lab-piano').bounding_box()
            z = q['width'] / 460
            await v.pg.mouse.click(q['x'] + (92 + 44 * 7) * z, q['y'] + 40 * z)
            await v.pg.wait_for_timeout(120)

        await settima()
        await _legge(v, nome, '6 1 4|7 1 4|1|')
        await _esempio(v, 1)
        await settima()
        await _legge(v, nome, '6 1 4|7 1 4|0|')
        await _legge(v, nome, v.T('Mancano le cifre di controllo', 'The check digits are missing'), 'esito')

    async def stretta(v, nome):
        await _legge(v, nome, '282|1480|0%|80 ms')
        await _esempio(v, 2)
        await corsa(v, 0, 200)
        await _legge(v, nome, '1466|16844|939%|400 ms')

    prove = [
        dopo([(1, 30)], '2035|2065|100%|100%|100%'),
        dopo([(0, 40)], '2^77|2^117|2^143'),
        falsario,
        stretta,
    ]
    await banco(v, 'migrazione', prove)


TUTTI = [trasporto, chiavi, reticoli, migrazione]
