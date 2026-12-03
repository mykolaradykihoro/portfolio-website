"""Reusable DOCX formatting helpers for the portfolio practical reports.

Uses python-docx and Pygments with a Visual Studio Code Dark+-inspired palette.
"""
from __future__ import annotations

from pathlib import Path
from typing import Optional

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Inches, Pt, RGBColor
from pygments import lex
from pygments.lexers import get_lexer_by_name, TextLexer
from pygments.style import Style
from pygments.token import Token


class VSCodeDarkStyle(Style):
    """Dark+ inspired token palette."""
    background_color = "#1E1E1E"
    default_style = "#D4D4D4"
    styles = {
        Token: "#D4D4D4",
        Token.Comment: "#6A9955",
        Token.Comment.Preproc: "#C586C0",
        Token.Keyword: "#569CD6",
        Token.Keyword.Type: "#4EC9B0",
        Token.Name.Tag: "#569CD6",
        Token.Name.Attribute: "#9CDCFE",
        Token.Name.Builtin: "#4EC9B0",
        Token.Name.Function: "#DCDCAA",
        Token.Name.Class: "#4EC9B0",
        Token.Name.Variable: "#9CDCFE",
        Token.Name.Decorator: "#DCDCAA",
        Token.String: "#CE9178",
        Token.Number: "#B5CEA8",
        Token.Operator: "#D4D4D4",
        Token.Punctuation: "#D4D4D4",
        Token.Generic.Heading: "#569CD6",
    }


def set_run_font(run, name: str, size: float, color: Optional[str] = None, bold: bool = False):
    run.font.name = name
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), name)
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), name)
    run._element.get_or_add_rPr().rFonts.set(qn("w:eastAsia"), name)
    run.font.size = Pt(size)
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor.from_string(color.lstrip("#"))


def set_cell_shading(cell, fill: str):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill.lstrip("#"))
    shd.set(qn("w:val"), "clear")


def set_cell_margins(cell, top=120, start=160, bottom=120, end=160):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for m, v in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{m}"))
        if node is None:
            node = OxmlElement(f"w:{m}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(v))
        node.set(qn("w:type"), "dxa")


def remove_table_borders(table):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.first_child_found_in("w:tblBorders")
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = qn(f"w:{edge}")
        element = borders.find(tag)
        if element is None:
            element = OxmlElement(f"w:{edge}")
            borders.append(element)
        element.set(qn("w:val"), "nil")


def configure_document(document: Document):
    for section in document.sections:
        section.left_margin = Cm(3.0)
        section.right_margin = Cm(1.5)
        section.top_margin = Cm(2.0)
        section.bottom_margin = Cm(2.0)
        section.different_first_page_header_footer = True

    normal = document.styles["Normal"]
    normal.font.name = "Times New Roman"
    normal._element.rPr.rFonts.set(qn("w:ascii"), "Times New Roman")
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Times New Roman")
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
    normal.font.size = Pt(14)
    normal.font.color.rgb = RGBColor(0, 0, 0)
    normal.paragraph_format.line_spacing = 1.5
    normal.paragraph_format.first_line_indent = Cm(1.25)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

    for style_name in ("Heading 1", "Heading 2", "Heading 3"):
        style = document.styles[style_name]
        style.font.name = "Times New Roman"
        style._element.rPr.rFonts.set(qn("w:ascii"), "Times New Roman")
        style._element.rPr.rFonts.set(qn("w:hAnsi"), "Times New Roman")
        style.font.color.rgb = RGBColor(0, 0, 0)
        style.font.bold = True
        style.paragraph_format.keep_with_next = True
    document.styles["Heading 1"].font.size = Pt(16)
    document.styles["Heading 2"].font.size = Pt(14)
    document.styles["Heading 3"].font.size = Pt(14)


def add_page_number(section):
    footer = section.footer
    if footer.paragraphs:
        paragraph = footer.paragraphs[0]
    else:
        paragraph = footer.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    paragraph.paragraph_format.first_line_indent = Cm(0)
    paragraph.paragraph_format.space_before = Pt(0)
    paragraph.paragraph_format.space_after = Pt(0)
    run = paragraph.add_run()
    set_run_font(run, "Times New Roman", 10, "000000")
    fld_char1 = OxmlElement("w:fldChar")
    fld_char1.set(qn("w:fldCharType"), "begin")
    instr_text = OxmlElement("w:instrText")
    instr_text.set(qn("xml:space"), "preserve")
    instr_text.text = " PAGE "
    fld_char2 = OxmlElement("w:fldChar")
    fld_char2.set(qn("w:fldCharType"), "end")
    run._r.append(fld_char1)
    run._r.append(instr_text)
    run._r.append(fld_char2)


def add_body_paragraph(document: Document, text: str, bold_lead: Optional[str] = None):
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.first_line_indent = Cm(1.25)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    if bold_lead and text.startswith(bold_lead):
        r = p.add_run(bold_lead)
        set_run_font(r, "Times New Roman", 14, bold=True)
        r2 = p.add_run(text[len(bold_lead):])
        set_run_font(r2, "Times New Roman", 14)
    else:
        r = p.add_run(text)
        set_run_font(r, "Times New Roman", 14)
    return p


def add_inline_code(document: Document, text: str):
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.first_line_indent = Cm(1.25)
    r = p.add_run(text)
    set_run_font(r, "Consolas", 11, "333333")
    return p


def add_screenshot_placeholder(document: Document, description: str):
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(8)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run(f"[ВСТАВИТИ СКРІНШОТ: {description}]")
    set_run_font(r, "Times New Roman", 12, "CC0000", bold=True)
    return p


def _get_lexer(language: str):
    aliases = {"js": "javascript", "jsx": "javascript", "html5": "html", "sh": "bash", "md": "markdown", "txt": "text"}
    try:
        return get_lexer_by_name(aliases.get(language.lower(), language.lower()), stripnl=False, ensurenl=False)
    except Exception:
        return TextLexer(stripnl=False, ensurenl=False)


def add_code_block(document: Document, code: str, language: str = "text", label: Optional[str] = None):
    if label:
        p = document.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.first_line_indent = Cm(0)
        p.paragraph_format.space_before = Pt(5)
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(label)
        set_run_font(r, "Consolas", 11, "333333")

    table = document.add_table(rows=1, cols=1)
    table.autofit = False
    table.columns[0].width = Inches(6.5)
    cell = table.cell(0, 0)
    cell.width = Inches(6.5)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
    set_cell_shading(cell, "1E1E1E")
    set_cell_margins(cell)
    remove_table_borders(table)

    paragraph = cell.paragraphs[0]
    paragraph.alignment = WD_ALIGN_PARAGRAPH.LEFT
    paragraph.paragraph_format.left_indent = Cm(0)
    paragraph.paragraph_format.right_indent = Cm(0)
    paragraph.paragraph_format.first_line_indent = Cm(0)
    paragraph.paragraph_format.space_before = Pt(0)
    paragraph.paragraph_format.space_after = Pt(0)
    paragraph.paragraph_format.line_spacing = 1.0

    lexer = _get_lexer(language)
    for token_type, value in lex(code, lexer):
        color = VSCodeDarkStyle.style_for_token(token_type).get("color") or "D4D4D4"
        pieces = value.split("\n")
        for idx, piece in enumerate(pieces):
            if piece:
                run = paragraph.add_run(piece)
                set_run_font(run, "Consolas", 10, color)
            if idx < len(pieces) - 1:
                paragraph.add_run().add_break()
    spacer = document.add_paragraph()
    spacer.paragraph_format.first_line_indent = Cm(0)
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(2)
    spacer.paragraph_format.line_spacing = 1.0
    return table
