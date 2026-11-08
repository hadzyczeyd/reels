#!/usr/bin/env python3
"""'Website cost calculator.xlsx' (lead magnet for the zone-cost reel): your numbers in, what the site earns and
what one better number is worth per year out. Formulas only, so it works in Excel, Google Sheets and Numbers."""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.chart import BarChart, Reference

HERE = Path(__file__).resolve().parent
PINK, INK, GREY, SOFT, LINE = 'FF4FA3', '111114', '8A8A94', 'FFE3F0', 'E7E7EC'
F = lambda **k: Font(name='Arial', **k)
fill = lambda c: PatternFill('solid', start_color=c, end_color=c)
thin = Side(style='thin', color=LINE)
EUR, PCT, NUM = '€#,##0', '0.0%', '#,##0.0'

wb = Workbook()
ws = wb.active; ws.title = 'Calculator'; ws.sheet_view.showGridLines = False
for col, w in zip('ABCDE', [3, 46, 18, 4, 40]): ws.column_dimensions[col].width = w
ws['B2'] = 'How much is your website earning, and what is it leaving on the table?'; ws['B2'].font = F(size=15, bold=True, color=INK)
ws['B3'] = 'Change the pink cells. Everything else updates.'; ws['B3'].font = F(size=10, color=GREY)

def inp(r, label, val, fmt, note):
    ws.cell(row=r, column=2, value=label).font = F(size=11, color=INK)
    c = ws.cell(row=r, column=3, value=val); c.number_format = fmt; c.font = F(size=12, bold=True, color='C21F6E'); c.fill = fill(SOFT)
    c.alignment = Alignment(horizontal='right'); c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
    ws.cell(row=r, column=5, value=note).font = F(size=9, italic=True, color=GREY)
def out(r, label, formula, fmt, strong=False):
    ws.cell(row=r, column=2, value=label).font = F(size=11, bold=strong, color=INK)
    c = ws.cell(row=r, column=3, value=formula); c.number_format = fmt; c.font = F(size=12, bold=True, color=PINK if strong else INK)
    c.alignment = Alignment(horizontal='right'); c.border = Border(bottom=thin)

ws['B5'] = 'YOUR NUMBERS (per month)'; ws['B5'].font = F(size=9, bold=True, color=PINK)
inp(6, 'Visitors per month', 1000, '#,##0', 'From your analytics (Google Analytics, Plausible, your website platform).')
inp(7, 'Visitors who send an inquiry', 0.01, PCT, 'Inquiries last month ÷ visitors. Count form, email, calls and DMs from the site.')
inp(8, 'Inquiries that become customers', 0.20, PCT, 'Of every 10 inquiries, how many paid? 2 of 10 = 20%.')
inp(9, 'Average sale (€)', 500, EUR, 'Average job or order. Selling a course? Use your course price.')

ws['B11'] = 'WHAT YOUR WEBSITE MAKES NOW'; ws['B11'].font = F(size=9, bold=True, color=PINK)
out(12, 'Inquiries per month', '=C6*C7', NUM)
out(13, 'Customers per month', '=C12*C8', NUM)
out(14, 'Revenue per month', '=C13*C9', EUR)
out(15, 'Revenue per year', '=C14*12', EUR, strong=True)

ws['B17'] = 'WHAT ONE BETTER NUMBER IS WORTH'; ws['B17'].font = F(size=9, bold=True, color=PINK)
inp(18, 'Improve the inquiry rate by (points)', 0.01, PCT, '1 point = from 1% to 2%. Clear first line, one button, short form, same-day reply.')
out(19, 'Revenue per year with the better inquiry rate', '=C6*(C7+C18)*C8*C9*12', EUR)
out(20, 'Extra per year, same visitors', '=C19-C15', EUR, strong=True)
inp(22, 'Or improve the close rate by (points)', 0.05, PCT, 'Faster replies and better follow-up usually move this one.')
out(23, 'Extra per year from the better close rate', '=C6*C7*(C8+C22)*C9*12-C15', EUR)
inp(25, 'Or raise the average sale by', 0.10, PCT, 'Packages, add-ons, a premium option.')
out(26, 'Extra per year from the higher average sale', '=C15*C25', EUR)

ws['B28'] = 'INQUIRY RATE TABLE (everything else stays as above)'; ws['B28'].font = F(size=9, bold=True, color=PINK)
for j, h in enumerate(['Inquiry rate', 'Revenue per year', 'vs now'], start=2):
    c = ws.cell(row=29, column=j if j < 4 else 5, value=h); c.font = F(bold=True, color='FFFFFF'); c.fill = fill(INK)
rates = [0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]
for i, rr in enumerate(rates):
    r = 30 + i
    c = ws.cell(row=r, column=2, value=rr); c.number_format = PCT; c.font = F(); c.alignment = Alignment(horizontal='left')
    c = ws.cell(row=r, column=3, value=f'=$C$6*B{r}*$C$8*$C$9*12'); c.number_format = EUR; c.font = F()
    c = ws.cell(row=r, column=5, value=f'=C{r}-$C$15'); c.number_format = '+€#,##0;-€#,##0;€0'; c.font = F(bold=True)
    for col in (2, 3, 5): ws.cell(row=r, column=col).border = Border(bottom=thin)
ch = BarChart(); ch.title = 'Revenue per year by inquiry rate'; ch.legend = None; ch.style = 10; ch.height = 8; ch.width = 15
ch.add_data(Reference(ws, min_col=3, min_row=29, max_row=37), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=2, min_row=30, max_row=37))
ch.series[0].graphicalProperties.solidFill = PINK; ch.series[0].graphicalProperties.line.solidFill = PINK
ch.y_axis.majorGridlines = None
ws.add_chart(ch, 'B40')
ws['B57'] = 'z-one.dev'; ws['B57'].font = F(size=10, bold=True, color=PINK)

dv = DataValidation(type='decimal', operator='between', formula1='0', formula2='1', showErrorMessage=True, errorTitle='Percent', error='Enter a percentage between 0% and 100%.')
ws.add_data_validation(dv); dv.add('C7'); dv.add('C8'); dv.add('C18'); dv.add('C22'); dv.add('C25')

wg = wb.create_sheet('How to find your numbers'); wg.sheet_view.showGridLines = False; wg.column_dimensions['A'].width = 3; wg.column_dimensions['B'].width = 110
G = [
 ('Visitors per month', 'Open your analytics and take last month\'s visitors (users or sessions). No analytics? Your website platform usually shows it, and that is the first thing to fix.'),
 ('Inquiries', 'Count everything that came from the website last month: form messages, emails, calls and DMs that mention the site. Divide by visitors.'),
 ('Close rate', 'Of those inquiries, how many became paying customers? If you don\'t know, check the last 20 inquiries by hand.'),
 ('Average sale', 'Total revenue from those customers divided by their number. For a course, use the price people actually paid.'),
 ('Selling a course or digital product?', 'Same math. "Inquiry" = an email sign-up or a started checkout. "Customer" = a buyer. "Average sale" = what a buyer pays.'),
 ('Where the extra comes from', 'The inquiry rate moves with: what you offer in the first line, one obvious button, a short form, and replying the same day. The close rate moves with fast replies and follow-up.'),
 ('Be honest with the inputs', 'This is a calculator, not a promise. Your result is only as good as the numbers you put in.'),
]
wg['B2'] = 'How to find your numbers'; wg['B2'].font = F(size=15, bold=True, color=INK)
r = 4
for h, t in G:
    wg.cell(row=r, column=2, value=h).font = F(size=11, bold=True, color=PINK)
    c = wg.cell(row=r + 1, column=2, value=t); c.font = F(size=11, color=INK); c.alignment = Alignment(wrap_text=True, vertical='top')
    wg.row_dimensions[r + 1].height = 32; r += 3

out_path = HERE / 'Website cost calculator.xlsx'
wb.save(out_path); print('saved', out_path)
