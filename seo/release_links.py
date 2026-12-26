"""Static shop and factory navigation, available before JavaScript loads."""
from html import escape

COPY={
'albero':'Межкомнатные двери ALBERO. Подберите цвет и исполнение полотна, укажите размер проёма и рассчитайте комплект с погонажем.',
'utdoors':'Межкомнатные двери UTDOORS. Сравните отделки и остекление. Уточните у менеджера, участвует ли выбранная модель в акции «Третья дверь в подарок».',
'vfd':'Межкомнатные двери ВФД. Доступные размеры, погонаж и варианты открывания зависят от модели. Цену нестандартного исполнения уточнит менеджер.',
'laminat':'Ламинат для квартиры и дома. Укажите площадь помещения и запас на подрезку. В расчёт входят целые пачки, подложку можно подобрать отдельно.',
'linoleum':'Линолеум в рулонах. Сравните ширины по цене отреза, оплачиваемой площади и числу стыков. Перед заказом проверьте замеры и направление рисунка.',
'furnitura':'Дверные ручки, замки, петли и комплектующие для раздвижных дверей. Для проверки совместимости сообщите менеджеру артикул и модель двери.',
'vhodnye-dveri':'Входные двери для квартиры и дома. Сравните наружную и внутреннюю стороны, проверьте размер и направление открывания перед заказом.',
'vh-utdoors':'Входные двери UTDOORS со сменными панелями. Подберите полотно, внутреннюю отделку и укажите направление открывания.',
'cmdoors':'Входные двери COMMAND DOORS. Сравните модели и доступные для них панели, замки и фурнитуру. Стоимость отдельных вариантов требует уточнения.',
'vandraft':'Конструктор входных дверей VANDRAFT. Подберите наружную и внутреннюю панели, ручку и дополнительные опции. Совместимость и итоговую стоимость подтвердит менеджер.'
}
LINKS=[
    ('/mezhkomnatnye-dveri','Межкомнатные двери'),
    ('/vhodnye-dveri','Входные двери'),
    ('/laminat','Ламинат'),
    ('/linoleum','Линолеум'),
    ('/furnitura','Фурнитура'),
    ('/akcii','Акции'),
    ('/contacts','Контакты'),
]
FACTORIES=[('/albero','ALBERO'),('/utdoors','UTDOORS'),('/vfd','ВФД')]

def quick():
    def links(entries):
        return ''.join('<a href="'+escape(url)+'">'+escape(label)+'</a>' for url,label in entries)
    return """<style>
#mdp-quick{background:#1b1916;color:#e5cc99;font:14px/1.35 Arial,sans-serif;text-align:center;padding:17px max(4%,(100% - 1220px)/2)}
#mdp-quick nav{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 auto 12px}
#mdp-quick a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1px solid #e5cc9959;color:#fff4dc!important;border-radius:24px;text-decoration:none}
#mdp-quick a:is(:hover,:focus-visible){color:#191612!important;background:#f2d89f;outline:2px solid #f2d89f;outline-offset:2px}
#mdp-quick [data-contact-start]{scroll-margin-top:115px;padding-top:12px}
#mdp-quick .mdp-factories{align-items:center;margin-bottom:14px}
#mdp-quick .mdp-factories a{color:#f2d89f!important}
#mdp-quick .mdp-factories a:is(:hover,:focus-visible){color:#191612!important}
@media(max-width:600px){#mdp-quick nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#mdp-quick a{font-size:13px;padding:0 8px}#mdp-quick nav a:first-child{grid-column:span 2}#mdp-quick .mdp-factories{grid-template-columns:repeat(3,minmax(0,1fr))}#mdp-quick .mdp-factories span{grid-column:1/-1}}
</style><div id="mdp-quick"><nav aria-label="Разделы магазина">"""+links(LINKS)+"""</nav><nav class="mdp-factories" aria-label="Фабрики межкомнатных дверей"><span>Фабрики межкомнатных дверей</span>"""+links(FACTORIES)+"""</nav>Работаем в Москве и Московской области, в том числе в Коломне.<div id="mdp-personal-contacts" data-contact-start><a href="tel:+79168371959">Позвонить</a> <a href="https://t.me/Van_Aleksandr_Z">Telegram</a></div></div>"""
def summary(k):
    return '<p class="mdp-about">'+escape(COPY[k])+'</p>'

def quote_head(code):
    """Match the checkout's header even if the script or cart is offline."""
    import re
    css=code.split('const css='+chr(96),1)[1].split(chr(96),1)[0].strip()
    critical=css.split('#mdp-checkout-root .mcx-ref{',1)[0]
    media=css.split('@media(max-width:680px){',1)[1].split('#mdp-checkout-root .mcx-list',1)[0]
    def field(name):
        return escape(re.search("e\\('[a-z0-9]+','mcx-"+name+"','([^']+)'",code)[1])
    return ('<style>#rec7277798101:not([data-mdp-quote-visible]){display:none!important}'+
            critical+'@media(max-width:680px){'+media+'}</style>'+
            '<main id="mdp-checkout-root"><section class="mcx-summary"><header class="mcx-head">'+
            '<div class="mcx-kicker">'+field('kicker')+'</div><h1 class="mcx-title">'+field('title')+
            '</h1><p class="mcx-desc">'+field('desc')+'</p></header></section></main>')
