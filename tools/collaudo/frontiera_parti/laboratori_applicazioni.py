"""I tre laboratori sulle applicazioni quantistiche (3.22.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-applicazioni.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_algoritmi_quantistici import _esempio
from .laboratori_quantistica import _premi
from .laboratori_statistica import _legge

TENDINA = '.lab-comandi .lab-campo:not(.lab-strumento) select'


async def _scegli(v, quale, voce):
    """Una voce di una tendina dello strumento, contata dopo quella degli esempi."""
    await v.pg.locator(TENDINA).nth(quale).select_option(voce)
    await v.pg.wait_for_timeout(120)


async def catene(v):
    """Otto spin con il campo debole, il secondo ordine contro il primo, la stringa YX, qubit corretti contro qubit di oggi."""

    async def livelli(v, nome):
        await _esempio(v, 1)
        await _legge(v, nome, '256|-7.641|0.006|0.33')
        await corsa(v, 1, 1.5)
        await _legge(v, nome, v.T('Il campo comanda', 'The field rules'), 'esito')

    async def passi(v, nome):
        await _legge(v, nome, '69.2%|48|')
        await _esempio(v, 2)
        await _legge(v, nome, '93.2%|48|')
        await corsa(v, 0, 32)
        await _legge(v, nome, v.T('I punti stanno sulla curva', 'The points lie on the curve'), 'esito')

    async def circuito(v, nome):
        await _esempio(v, 3)
        await _legge(v, nome, '2|7|0000. 0011')
        await _esempio(v, 2)
        await _legge(v, nome, '6|9|0000. 1111')

    async def costi(v, nome):
        await _esempio(v, 1)
        await _legge(v, nome, '18.4 EB|3431|404858|99.6%')
        await corsa(v, 3, -3)
        await _legge(v, nome, v.T('servono qubit corretti', 'corrected qubits are needed'), 'esito')

    await banco(v, 'catene', [livelli, passi, circuito, costi])


async def variazioni(v):
    """L'idrogeno all'angolo migliore, la discesa in fondo alla valle, il cubo con tre strati, un milione di esecuzioni."""

    async def molecola(v, nome):
        await corsa(v, 1, -13)
        await _legge(v, nome, v.T('Precisione chimica raggiunta', 'Chemical precision reached'), 'esito')
        await _legge(v, nome, '-1.1371 hartree|-1.1371 hartree|0')

    async def paesaggio(v, nome):
        await _legge(v, nome, '-0.5488|-1.7205|')
        await v.pg.locator('.lab-passi button').last.click()
        await v.pg.wait_for_timeout(120)
        await _legge(v, nome, v.T('Arrivati in fondo alla valle', 'Arrived at the bottom of the valley'), 'esito')

    async def taglio(v, nome):
        await _premi(v, 'Angoli migliori', 'Best angles')
        await _legge(v, nome, v.T('6 archi su 6|4.5|75%|28.5%', '6 edges of 6|4.5|75%|28.5%'))
        await _esempio(v, 3)
        await corsa(v, 0, 3)
        await _legge(v, nome, v.T('12 archi su 12|11.35|94.6%|87.2%', '12 edges of 12|11.35|94.6%|87.2%'))

    async def rumore(v, nome):
        await _esempio(v, 1)
        await _legge(v, nome, '0.593|0.722 ± 0.001')
        await _scegli(v, 1, 'parabola')
        await _legge(v, nome, '0.593|0.786 ± 0.004')

    await banco(v, 'variazioni', [molecola, paesaggio, taglio, rumore])


async def codifiche(v):
    """La scala che separa le classi alternate, il kernel sugli anelli, una ricarica in più, venti qubit."""

    async def angoli(v, nome):
        await corsa(v, 0, 2.4)
        await _legge(v, nome, v.T('10 su 10|2.62|2.29', '10 of 10|2.62|2.29'))

    async def nucleo(v, nome):
        await _legge(v, nome, '0%|1.6%|0.62|0.49')
        await _scegli(v, 1, 'gauss')
        await _legge(v, nome, '0%|1.6%|0.42|0.12')

    async def serie(v, nome):
        await _legge(v, nome, v.T('0.283|almeno 0.283|da 0 a 1', '0.283|at least 0.283|from 0 to 1'))
        await corsa(v, 0, 2)
        await v.pg.wait_for_timeout(900)
        await _legge(v, nome, v.T('0|nessuno|da 0 a 2', '0|none|from 0 to 2'))
        await _legge(v, nome, v.T('Il circuito ha tutte le frequenze', 'The circuit has all the frequencies'), 'esito')

    vuota = v.T('ogni dato è uguale a sé stesso', 'every datum equals itself')
    await banco(v, 'codifiche', [angoli, nucleo, serie, dopo([(0, 20)], vuota, 'esito')])


TUTTI = [catene, variazioni, codifiche]
