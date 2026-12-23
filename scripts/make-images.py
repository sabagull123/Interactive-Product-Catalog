"""Generates the original SVG product illustrations in assets/images/."""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets" / "images"
W = '#ffffff'
INK = '#1e1b4b'

# name: (gradient start, gradient end, accent, artwork)
ART = {
 "aurora-headphones": ("#7c3aed", "#db2777", "#f9a8d4",
  f'<path d="M110 165v-25a90 90 0 01180 0v25" fill="none" stroke="{W}" stroke-width="20" stroke-linecap="round"/><rect x="88" y="150" width="52" height="86" rx="24" fill="{INK}"/><rect x="260" y="150" width="52" height="86" rx="24" fill="{INK}"/><rect x="128" y="160" width="20" height="66" rx="10" fill="{{a}}"/><rect x="252" y="160" width="20" height="66" rx="10" fill="{{a}}"/>'),
 "pebble-earbuds": ("#0891b2", "#2563eb", "#67e8f9",
  f'<rect x="112" y="142" width="176" height="104" rx="52" fill="{W}"/><path d="M112 190h176" stroke="#cbd5e1" stroke-width="5"/><circle cx="200" cy="218" r="7" fill="{{a}}"/><circle cx="150" cy="96" r="32" fill="{INK}"/><rect x="156" y="100" width="18" height="44" rx="9" fill="{INK}"/><circle cx="250" cy="96" r="32" fill="{INK}"/><rect x="226" y="100" width="18" height="44" rx="9" fill="{INK}"/><circle cx="150" cy="96" r="12" fill="{{a}}"/><circle cx="250" cy="96" r="12" fill="{{a}}"/>'),
 "boom-speaker": ("#ea580c", "#dc2626", "#fde047",
  f'<rect x="80" y="92" width="240" height="140" rx="62" fill="{INK}"/><circle cx="148" cy="162" r="46" fill="{W}"/><circle cx="148" cy="162" r="24" fill="{{a}}"/><circle cx="252" cy="162" r="46" fill="{W}"/><circle cx="252" cy="162" r="24" fill="{{a}}"/><rect x="178" y="76" width="44" height="16" rx="8" fill="{W}"/>'),
 "studio-mic": ("#4f46e5", "#0f766e", "#5eead4",
  f'<rect x="160" y="56" width="80" height="140" rx="40" fill="{W}"/><path d="M160 98h80M160 122h80M160 146h80" stroke="{INK}" stroke-width="7"/><path d="M134 150a66 66 0 00132 0M200 216v36M160 256h80" fill="none" stroke="{INK}" stroke-width="14" stroke-linecap="round"/><circle cx="200" cy="174" r="7" fill="{{a}}"/>'),
 "orbit-watch": ("#be185d", "#7e22ce", "#f0abfc",
  f'<rect x="163" y="34" width="74" height="232" rx="24" fill="{INK}"/><rect x="128" y="78" width="144" height="144" rx="44" fill="{W}"/><rect x="142" y="92" width="116" height="116" rx="32" fill="{INK}"/><circle cx="200" cy="150" r="38" fill="none" stroke="{{a}}" stroke-width="10" stroke-dasharray="180 60" stroke-linecap="round"/><path d="M200 128v22l17 11" fill="none" stroke="{W}" stroke-width="7" stroke-linecap="round"/><rect x="272" y="128" width="12" height="32" rx="6" fill="{{a}}"/>'),
 "pulse-band": ("#047857", "#0369a1", "#a7f3d0",
  f'<ellipse cx="200" cy="150" rx="112" ry="96" fill="none" stroke="{INK}" stroke-width="34"/><rect x="160" y="192" width="80" height="92" rx="30" fill="{W}" transform="translate(0 -20)"/><rect x="170" y="182" width="60" height="72" rx="20" fill="{INK}"/><path d="M177 220h12l7-18 10 34 7-16h12" fill="none" stroke="{{a}}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
 "halo-ring": ("#b45309", "#be123c", "#fde68a",
  f'<ellipse cx="200" cy="156" rx="88" ry="96" fill="none" stroke="{W}" stroke-width="36"/><ellipse cx="200" cy="156" rx="70" ry="78" fill="none" stroke="{INK}" stroke-width="7"/><circle cx="200" cy="60" r="12" fill="{{a}}"/><path d="M304 62v32M288 78h32M96 222v24M84 234h24" stroke="{{a}}" stroke-width="8" stroke-linecap="round"/>'),
 "vista-glasses": ("#1d4ed8", "#6d28d9", "#7dd3fc",
  f'<rect x="72" y="112" width="112" height="78" rx="34" fill="{INK}" stroke="{W}" stroke-width="12"/><rect x="216" y="112" width="112" height="78" rx="34" fill="{INK}" stroke="{W}" stroke-width="12"/><path d="M184 136q16-16 32 0M72 134l-30-18M328 134l30-18" fill="none" stroke="{W}" stroke-width="12" stroke-linecap="round"/><path d="M96 134l26-8M240 134l26-8" stroke="{{a}}" stroke-width="10" stroke-linecap="round"/>'),
 "lumen-lamp": ("#c2410c", "#a21caf", "#fef08a",
  f'<path d="M150 70h100l36 82H114z" fill="{W}"/><path d="M114 152h172l34 100H80z" fill="{{a}}" opacity=".35"/><path d="M200 152v88" stroke="{INK}" stroke-width="16"/><rect x="146" y="232" width="108" height="26" rx="13" fill="{INK}"/>'),
 "nimbus-diffuser": ("#0f766e", "#4338ca", "#c7d2fe",
  f'<path d="M140 250c-24-70 14-112 60-112s84 42 60 112z" fill="{W}"/><rect x="134" y="236" width="132" height="24" rx="12" fill="{INK}"/><path d="M200 126c-30-26 26-36 0-70M160 118c-18-18 14-28-2-48M240 118c-18-18 14-28-2-48" fill="none" stroke="{{a}}" stroke-width="10" stroke-linecap="round"/>'),
 "ember-mug": ("#b91c1c", "#9333ea", "#fdba74",
  f'<path d="M128 112h128v104a40 40 0 01-40 40h-48a40 40 0 01-40-40z" fill="{W}"/><path d="M256 138h14a34 34 0 010 68h-14" fill="none" stroke="{W}" stroke-width="18"/><rect x="128" y="150" width="128" height="30" fill="{INK}"/><circle cx="192" cy="165" r="7" fill="{{a}}"/><path d="M164 88c-14-18 14-24 0-44M220 88c-14-18 14-24 0-44" fill="none" stroke="{{a}}" stroke-width="10" stroke-linecap="round"/>'),
 "sprout-planter": ("#15803d", "#0e7490", "#bbf7d0",
  f'<path d="M132 174h136l-18 84h-100z" fill="{W}"/><rect x="120" y="160" width="160" height="26" rx="10" fill="{INK}"/><path d="M200 160V92" stroke="{INK}" stroke-width="10"/><path d="M200 112c-60 4-72-36-72-60 48-4 74 20 72 60zM200 100c56 0 70-34 70-58-46-2-72 20-70 58z" fill="{{a}}"/>'),
}


OUT.mkdir(parents=True, exist_ok=True)
for name, (c1, c2, accent, art) in ART.items():
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">'
           f'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
           f'<rect width="400" height="300" fill="url(#g)"/>'
           f'<circle cx="340" cy="40" r="90" fill="#fff" opacity=".12"/><circle cx="40" cy="280" r="110" fill="#fff" opacity=".1"/>'
           f'<ellipse cx="200" cy="272" rx="110" ry="10" fill="#000" opacity=".18"/>'
           f'{art.replace("{a}", accent)}</svg>\n')
    (OUT / f"{name}.svg").write_text(svg)
print(len(ART), "images written")
