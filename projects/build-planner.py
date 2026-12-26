"""Generate one short /dveri-na-kvartiru T123 from the same first-screen source."""
import base64, hashlib, json, re, sys
from pathlib import Path

def t123(sha):
    if not re.fullmatch('[a-f0-9]{40}',sha):
        raise ValueError('Pass full GitHub commit SHA')
    raw=Path(__file__).with_name('door-apartment-planner.js').read_bytes()
    js=raw.decode()
    hero=re.search(r'<section class="pd-hero">.*?</section>',js).group(0)
    lines=js.split('styles.textContent=String.raw' + chr(96))[1].split(chr(96),1)[0].splitlines()
    css=''.join(line for line in lines if re.search(r'^#mdp-project-doors(?:\{| (?:\*|h1|p\{|\.pd-(?:wrap|hero|actions|link|eyebrow|btn)))|^@media\(max-width:480px\)',line))
    spec=json.dumps([sha,'projects/door-apartment-planner.js',base64.b64encode(hashlib.sha256(raw).digest()).decode()],separators=(',',':'))
    return (f'<style>{css}</style><div id="mdp-project-doors">{hero}</div>'
            '<div id="pd-load-status" role="status" data-mdp-recovery>Загружаем расчёт…</div>'
            '<script>(function(){const target=document.getElementById("mdp-project-doors");'
            'if(!window.MDP2){document.getElementById("pd-load-status").textContent="Планировщик временно недоступен. Позвоните +7 916 837-19-59.";return}'
            f'window.MDP2.shared("apartment","pd-load-status",{spec},null,()=>target.dataset.mounted==="1","Расчёт временно недоступен.");'
            '})();</script>')

if __name__=='__main__':
    print(t123(sys.argv[1]))
