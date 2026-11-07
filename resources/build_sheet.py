#!/usr/bin/env python3
"""Builds 'Source tracking sheet.xlsx': inquiries log, summary per source, UTM link builder."""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule

HERE = Path(__file__).resolve().parent
PINK, INK, GREY, SOFT = 'FF4FA3', '111114', '8A8A94', 'FFF1F7'
F = lambda **k: Font(name='Arial', **k)
fill = lambda c: PatternFill('solid', start_color=c, end_color=c)
thin = Side(style='thin', color='E7E7EC')

SOURCES = ['Website', 'Google', 'Instagram', 'Facebook', 'TikTok', 'Flyer', 'A friend', 'Walk-in', 'Phone call', 'Other']
STATUS = ['New', 'Replied', 'Booked', 'Lost']
N_ROWS = 500

wb = Workbook()

# ---------- Start here ----------
ws = wb.active; ws.title = 'Start here'
ws.sheet_view.showGridLines = False
ws.column_dimensions['A'].width = 3; ws.column_dimensions['B'].width = 100
rows = [
    ('Where do your customers really come from?', F(size=20, bold=True, color=INK)),
    ('A 10-minute setup. After a month you stop guessing.', F(size=12, color=GREY)),
    ('', None),
    ('STEP 1  ·  Add one field to your contact form', F(size=12, bold=True, color=PINK)),
    ('"How did you hear about us?" as a dropdown, not a text box. Use the same options as the Source list in this sheet.', F(size=11, color=INK)),
    ('', None),
    ('STEP 2  ·  Use a different link everywhere', F(size=12, bold=True, color=PINK)),
    ('Open the "Link builder" tab, type your website address once, and copy the finished link for each channel', F(size=11, color=INK)),
    ('(Instagram bio, Google profile, flyers, …). Your analytics will then show where every visit started.', F(size=11, color=INK)),
    ('', None),
    ('STEP 3  ·  One row, one inquiry', F(size=12, bold=True, color=PINK)),
    ('Every time an inquiry comes in (form, phone, Instagram, walk-in), add one row on the "Inquiries" tab and pick the source.', F(size=11, color=INK)),
    ('When it turns into a booking, change the status to Booked and add the value.', F(size=11, color=INK)),
    ('', None),
    ('AFTER A MONTH  ·  Open the "Summary" tab', F(size=12, bold=True, color=PINK)),
    ('You\'ll see inquiries, bookings and value per channel. Keep paying for what works. Switch off what doesn\'t.', F(size=11, color=INK)),
    ('', None),
    ('Tip: the grey example rows on the Inquiries tab are just there to show how it works. Delete them when you start.', F(size=10, italic=True, color=GREY)),
    ('', None),
    ('z-one.dev', F(size=10, bold=True, color=PINK)),
]
for i, (txt, font) in enumerate(rows, start=2):
    c = ws.cell(row=i, column=2, value=txt)
    if font: c.font = font
    c.alignment = Alignment(vertical='center')
ws.row_dimensions[2].height = 32

# ---------- Lists ----------
wl = wb.create_sheet('Lists')
wl['A1'], wl['B1'] = 'Sources', 'Status'
for c in ('A1', 'B1'): wl[c].font = F(bold=True, color=INK)
for i, s in enumerate(SOURCES, start=2): wl.cell(row=i, column=1, value=s).font = F()
for i, s in enumerate(STATUS, start=2): wl.cell(row=i, column=2, value=s).font = F()
wl['D1'] = 'Edit the source list here (keep it in sync with your form dropdown). Add new ones at the bottom, up to row 30.'
wl['D1'].font = F(italic=True, color=GREY)
wl.column_dimensions['A'].width = 18; wl.column_dimensions['B'].width = 12

# ---------- Inquiries ----------
wi = wb.create_sheet('Inquiries', 1)
head = ['Date', 'Name', 'Contact', 'Service', 'Source', 'Status', 'Value (€)', 'Notes']
widths = [12, 20, 24, 24, 16, 12, 12, 40]
for j, (h, w) in enumerate(zip(head, widths), start=1):
    c = wi.cell(row=1, column=j, value=h)
    c.font = F(bold=True, color='FFFFFF'); c.fill = fill(INK); c.alignment = Alignment(vertical='center')
    wi.column_dimensions[c.column_letter].width = w
wi.row_dimensions[1].height = 24
from datetime import date
EX = [(date(2026, 11, 2), 'Amra K.', '061 000 000', 'Winter tyres', 'Google', 'Booked', 80, 'Example row, delete me'),
      (date(2026, 11, 3), 'Emir D.', 'emir@example.com', 'Brake check', 'Instagram', 'Replied', None, 'Example row, delete me'),
      (date(2026, 11, 5), 'Lejla H.', '062 000 000', 'Timing belt', 'Flyer', 'Lost', None, 'Example row, delete me')]
for i, r in enumerate(EX, start=2):
    for j, v in enumerate(r, start=1):
        c = wi.cell(row=i, column=j, value=v); c.font = F(color=GREY, italic=True)
for i in range(2, N_ROWS + 2):
    wi.cell(row=i, column=1).number_format = 'DD MMM YYYY'
    wi.cell(row=i, column=7).number_format = '#,##0 €'
dv_s = DataValidation(type='list', formula1='=Lists!$A$2:$A$30', allow_blank=True)
dv_t = DataValidation(type='list', formula1='=Lists!$B$2:$B$5', allow_blank=True)
dv_d = DataValidation(type='date', operator='greaterThan', formula1='DATE(2000,1,1)', allow_blank=True)
for dv in (dv_s, dv_t, dv_d): wi.add_data_validation(dv)
dv_s.add(f'E2:E{N_ROWS + 1}'); dv_t.add(f'F2:F{N_ROWS + 1}'); dv_d.add(f'A2:A{N_ROWS + 1}')
wi.freeze_panes = 'A2'
wi.conditional_formatting.add(f'A2:H{N_ROWS + 1}', FormulaRule(formula=['$F2="Booked"'], fill=fill('EAF7F0')))
wi.conditional_formatting.add(f'A2:H{N_ROWS + 1}', FormulaRule(formula=['$F2="Lost"'], font=Font(color='B0B0B8')))

# ---------- Summary ----------
wsum = wb.create_sheet('Summary', 2)
wsum.sheet_view.showGridLines = False
wsum['B2'] = 'Where your customers come from'; wsum['B2'].font = F(size=16, bold=True, color=INK)
wsum['B3'] = 'Updates automatically from the Inquiries tab.'; wsum['B3'].font = F(size=10, color=GREY)
cols = ['Source', 'Inquiries', 'Booked', 'Booking rate', 'Value (€)', 'Share of inquiries']
for j, h in enumerate(cols, start=2):
    c = wsum.cell(row=5, column=j, value=h); c.font = F(bold=True, color='FFFFFF'); c.fill = fill(INK)
for col, w in zip('ABCDEFG', [3, 18, 12, 12, 14, 14, 18]): wsum.column_dimensions[col].width = w
R = f'Inquiries!$E$2:$E${N_ROWS + 1}'; S = f'Inquiries!$F$2:$F${N_ROWS + 1}'; V = f'Inquiries!$G$2:$G${N_ROWS + 1}'
first, last = 6, 6 + len(SOURCES) - 1
for i, src in enumerate(SOURCES):
    r = first + i
    wsum.cell(row=r, column=2, value=f'=Lists!A{i + 2}')
    wsum.cell(row=r, column=3, value=f'=COUNTIF({R},B{r})')
    wsum.cell(row=r, column=4, value=f'=COUNTIFS({R},B{r},{S},"Booked")')
    wsum.cell(row=r, column=5, value=f'=IF(C{r}=0,"",D{r}/C{r})').number_format = '0%'
    wsum.cell(row=r, column=6, value=f'=SUMIFS({V},{R},B{r},{S},"Booked")').number_format = '#,##0 €'
    wsum.cell(row=r, column=7, value=f'=IF($C${last + 1}=0,"",C{r}/$C${last + 1})').number_format = '0%'
    for j in range(2, 8): wsum.cell(row=r, column=j).border = Border(bottom=thin); wsum.cell(row=r, column=j).font = F()
t = last + 1
wsum.cell(row=t, column=2, value='Total').font = F(bold=True)
wsum.cell(row=t, column=3, value=f'=SUM(C{first}:C{last})').font = F(bold=True)
wsum.cell(row=t, column=4, value=f'=SUM(D{first}:D{last})').font = F(bold=True)
c = wsum.cell(row=t, column=5, value=f'=IF(C{t}=0,"",D{t}/C{t})'); c.font = F(bold=True); c.number_format = '0%'
c = wsum.cell(row=t, column=6, value=f'=SUM(F{first}:F{last})'); c.font = F(bold=True); c.number_format = '#,##0 €'
wsum.conditional_formatting.add(f'C{first}:C{last}', FormulaRule(formula=[f'AND(C{first}>0,C{first}=MAX($C${first}:$C${last}))'], fill=fill(SOFT), font=Font(bold=True, color='C21F6E')))
ch = BarChart(); ch.type = 'bar'; ch.style = 10; ch.title = 'Inquiries by source'; ch.legend = None
ch.add_data(Reference(wsum, min_col=3, min_row=5, max_row=last), titles_from_data=True)
ch.set_categories(Reference(wsum, min_col=2, min_row=first, max_row=last))
ch.y_axis.majorGridlines = None; ch.height = 9; ch.width = 16
ch.series[0].graphicalProperties.solidFill = PINK; ch.series[0].graphicalProperties.line.solidFill = PINK
wsum.add_chart(ch, f'B{t + 3}')

# ---------- Link builder ----------
wk = wb.create_sheet('Link builder', 3)
wk.sheet_view.showGridLines = False
wk['B2'] = 'Link builder'; wk['B2'].font = F(size=16, bold=True, color=INK)
wk['B3'] = 'Type your website once. Copy the finished link for each place you share it. Change the pink cells as you like.'; wk['B3'].font = F(size=10, color=GREY)
wk['B5'] = 'Your website:'; wk['B5'].font = F(bold=True)
wk['C5'] = 'https://yoursite.com'; wk['C5'].font = F(bold=True, color='C21F6E'); wk['C5'].fill = fill(SOFT)
wk.merge_cells('C5:E5')
hdr = ['Where you share it', 'utm_source', 'utm_medium', 'utm_campaign', 'Your finished link (copy this)']
for j, h in enumerate(hdr, start=2):
    c = wk.cell(row=7, column=j, value=h); c.font = F(bold=True, color='FFFFFF'); c.fill = fill(INK)
for col, w in zip('ABCDEF', [3, 26, 16, 14, 18, 80]): wk.column_dimensions[col].width = w
LINKS = [('Instagram bio', 'instagram', 'social', 'bio'), ('Facebook page', 'facebook', 'social', 'page'),
         ('TikTok bio', 'tiktok', 'social', 'bio'), ('Google Business Profile', 'google', 'organic', 'gbp'),
         ('Flyers (QR code)', 'flyer', 'print', 'flyer-2026'), ('Email signature', 'email', 'email', 'signature'),
         ('WhatsApp status', 'whatsapp', 'social', 'status'), ('', '', '', ''), ('', '', '', ''), ('', '', '', '')]
for i, (n, s, m, cpg) in enumerate(LINKS):
    r = 8 + i
    for j, v in enumerate([n, s, m, cpg], start=2):
        c = wk.cell(row=r, column=j, value=v or None); c.font = F(color=INK); c.fill = fill(SOFT); c.border = Border(bottom=Side(style='thin', color='FFFFFF'))
    f = (f'=IF(OR($C$5="",C{r}=""),"",$C$5&IF(ISNUMBER(FIND("?",$C$5)),"&","?")&"utm_source="&LOWER(C{r})'
         f'&IF(D{r}="","","&utm_medium="&LOWER(D{r}))&IF(E{r}="","","&utm_campaign="&LOWER(SUBSTITUTE(E{r}," ","-"))))')
    c = wk.cell(row=r, column=6, value=f); c.font = F(color=INK); c.border = Border(bottom=thin)
wk['B19'] = 'Tip: for flyers, turn the finished link into a QR code (any free QR generator works), so every scan is counted as "flyer".'
wk['B19'].font = F(size=10, italic=True, color=GREY)
wk['B20'] = 'Where to see the results: in Google Analytics (or any analytics tool) look for "Session source / medium".'
wk['B20'].font = F(size=10, italic=True, color=GREY)

wb.move_sheet('Lists', offset=10)
out = HERE / 'Source tracking sheet.xlsx'
wb.save(out); print('saved', out)
