"""Esegue i blocchi SQL di una lezione con SQLite, uno dopo l'altro sulla stessa base di dati.

Legge da standard input un elenco JSON di blocchi e scrive un elenco JSON con ciò che ciascuno stampa: per ogni
interrogazione i nomi delle colonne, poi una riga di testo per ogni riga, con i valori divisi da « | »."""

import json
import sqlite3
import sys


def istruzioni(blocco):
    """Divide un blocco alle fini delle istruzioni."""
    aperta = ''
    for riga in blocco.split('\n'):
        aperta += riga + '\n'
        if sqlite3.complete_statement(aperta):
            yield aperta
            aperta = ''
    if aperta.strip():
        yield aperta


def scritto(v):
    return 'NULL' if v is None else str(round(v, 4)) if isinstance(v, float) else str(v)


def esegui(blocchi):
    base = sqlite3.connect(':memory:', isolation_level=None)
    base.execute('PRAGMA foreign_keys = ON')
    stampe = []
    for blocco in blocchi:
        righe = []
        for istruzione in istruzioni(blocco):
            try:
                cursore = base.execute(istruzione)
            except sqlite3.Error as errore:
                righe.append(f'Error: {errore}')
                continue
            if cursore.description:
                trovate = cursore.fetchall()
                if not istruzione.lstrip().upper().startswith('EXPLAIN'):
                    righe.append(' | '.join(c[0] for c in cursore.description))
                    righe += [' | '.join(map(scritto, r)) for r in trovate]
                else:
                    righe += [str(r[-1]) for r in trovate]
        stampe.append('\n'.join(righe))
    return stampe


if __name__ == '__main__':
    print(json.dumps(esegui(json.load(sys.stdin)), ensure_ascii=False))
