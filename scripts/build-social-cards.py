#!/usr/bin/env python3
"""Render precise, text-and-diagram sharing cards; no generated photography."""
from pathlib import Path
import subprocess
import tempfile

import yaml
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth, registerFont
from reportlab.pdfbase.ttfonts import TTFont as ReportLabFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'static/media/social'
OUTPUT.mkdir(parents=True, exist_ok=True)
registerFont(ReportLabFont('PortfolioRegular', '/usr/share/fonts/truetype/open-sans/OpenSans-Regular.ttf'))
registerFont(ReportLabFont('PortfolioBold', '/usr/share/fonts/truetype/open-sans/OpenSans-Semibold.ttf'))


def lines(text, font, size, width):
    result, current = [], ''
    for word in text.split():
        candidate = f'{current} {word}'.strip()
        if current and stringWidth(candidate, font, size) > width:
            result.append(current)
            current = word
        else:
            current = candidate
    if current:
        result.append(current)
    return result


for path in sorted((ROOT / 'content/projects').glob('*/index.md')):
    data = yaml.safe_load(path.read_text().split('---', 2)[1])
    if data.get('cover') or path.parent.name == 'credit-card-fraud-detection':
        continue
    slug = path.parent.name
    with tempfile.TemporaryDirectory(prefix='portfolio-card-') as temporary:
        pdf = Path(temporary) / 'card.pdf'
        c = canvas.Canvas(str(pdf), pagesize=(1200, 630))
        c.setFillColor(HexColor('#163c35')); c.rect(0, 0, 1200, 630, stroke=0, fill=1)
        c.setStrokeColor(HexColor('#749382')); c.setLineWidth(1); c.line(64, 535, 1136, 535)
        c.setFillColor(HexColor('#e2efb5')); c.setFont('PortfolioBold', 22)
        c.drawString(64, 568, 'JOSH IBITOYE')
        c.setFont('PortfolioRegular', 18); c.setFillColor(HexColor('#c4d4c9'))
        c.drawRightString(1136, 568, data.get('eyebrow', 'Engineering').upper())
        title_lines = lines(data['title'], 'PortfolioBold', 56, 1050)
        c.setFillColor(HexColor('#f8f8f2')); c.setFont('PortfolioBold', 56)
        for i, line in enumerate(title_lines):
            c.drawString(64, 460-i*66, line)
        summary_lines = lines(data.get('summary', '').strip(), 'PortfolioRegular', 24, 1050)
        c.setFillColor(HexColor('#c4d4c9')); c.setFont('PortfolioRegular', 24)
        for n, line in enumerate(summary_lines[:2]):
            c.drawString(64, 460-len(title_lines)*66-24-n*34, line)
        stages = {'account-abuse-monitor':['Collect', 'Persist', 'Deliver', 'Confirm'], 'continuity-checkpoint-cli':['Capture', 'Version', 'Restore', 'Review']}.get(slug, data.get('tags', [])[:4])
        if not stages:
            stages = ['Engineering', 'Design', 'Implementation']
        gap, y = 20, 160
        width = (1072-gap*(len(stages)-1))/len(stages)
        for i, name in enumerate(stages):
            x = 64+i*(width+gap)
            c.setFillColor(HexColor('#21483f')); c.setStrokeColor(HexColor('#749382'))
            c.roundRect(x, y, width, 100, 5, fill=1, stroke=1)
            c.setFillColor(HexColor('#e2efb5')); c.setFont('PortfolioRegular', 22)
            name_lines = lines(name, 'PortfolioRegular', 22, width-26)
            for n, line in enumerate(name_lines[:2]):
                c.drawCentredString(x+width/2, y+54-n*26+(13 if len(name_lines)>1 else 0), line)
            if i:
                c.setStrokeColor(HexColor('#9db58e')); c.line(x-gap, y+50, x, y+50)
        c.setFillColor(HexColor('#c4d4c9')); c.setFont('PortfolioRegular', 20)
        c.drawString(64, 82, data.get('stage', 'Engineering project'))
        c.drawRightString(1136, 82, 'Engineering portfolio')
        c.save()
        target = OUTPUT / slug
        subprocess.run(['pdftoppm', '-png', '-singlefile', '-r', '72', str(pdf), str(target)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
        print(target.relative_to(ROOT))
