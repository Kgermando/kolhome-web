"""Reporte les traductions dans messages.en.xlf et messages.sw.xlf après « ng extract-i18n ».

Garde les traductions existantes et ajoute les nouvelles, lues dans un fichier « id|anglais|swahili »
donné en argument (facultatif), marquées « à relire ». Marqueurs : {0}, {1}… dans l'ordre du français.
"""
import re
import sys
from xml.sax.saxutils import escape

DOSSIER = 'src/locale/messages'
UNITE = re.compile(r'<trans-unit id="([^"]+)".*?</trans-unit>', re.S)
CIBLE = re.compile(r'\s*<target.*?</target>', re.S)


def main() -> None:
    nouvelles = {}
    if len(sys.argv) > 1:
        for ligne in open(sys.argv[1], encoding='utf-8'):
            if ligne.strip():
                cle, en, sw = ligne.rstrip('\n').split('|')
                nouvelles[cle] = {'en': en, 'sw': sw}
    source = open(f'{DOSSIER}.xlf', encoding='utf-8').read()
    for langue, locale in (('en', 'en'), ('sw', 'sw-CD')):
        chemin = f'{DOSSIER}.{langue}.xlf'
        ancien = open(chemin, encoding='utf-8').read()
        cibles = {m[1]: CIBLE.search(m[0])[0] for m in UNITE.finditer(ancien) if CIBLE.search(m[0])}
        manquantes = []

        def traduire(m: re.Match) -> str:
            cle, unite = m[1], m[0]
            if cle in nouvelles:
                balises = re.findall(r'<x [^>]*/>', unite.split('</source>')[0])
                texte = re.sub(r'\{(\d)\}', lambda n: balises[int(n[1])], escape(nouvelles[cle][langue]))
                cible = f'\n        <target state="needs-review-translation">{texte}</target>'
            elif cle in cibles:
                cible = cibles[cle]
            else:
                manquantes.append(cle)
                return unite
            return unite.replace('</source>', '</source>' + cible, 1)

        sortie = UNITE.sub(traduire, source)
        sortie = sortie.replace(' datatype=', f' target-language="{locale}" datatype=', 1)
        open(chemin, 'w', encoding='utf-8').write(sortie)
        print(langue, 'manquantes :', manquantes or 'aucune')


main()
