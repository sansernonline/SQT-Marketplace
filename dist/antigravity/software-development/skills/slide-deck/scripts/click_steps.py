"""click_steps.py — adds On Click (Fade) animation to shapes on a slide built with python-pptx

    from click_steps import add_click_steps
    add_click_steps(slide, [[box1, label1], [box2], [arrow, box3]])   # 3 steps · any number of pieces per step

PowerPoint plays it one click per step, and pptx_to_html.py converts it to steps inside the slide (→ reveals one step at a time)
Calling again on the same slide = overwrites the old order

    python click_steps.py --self-test      # build a 3-slide .pptx (2 steps on slide 2), then read the steps back and count them
Needs python-pptx (missing → the self-test is skipped and says so)
"""
from __future__ import annotations

from lxml import etree

P = "http://schemas.openxmlformats.org/presentationml/2006/main"


def _el(tag: str, parent=None, **attrs):
    e = etree.SubElement(parent, f"{{{P}}}{tag}") if parent is not None else etree.Element(f"{{{P}}}{tag}")
    for k, v in attrs.items():
        e.set(k, str(v))
    return e


def add_click_steps(slide, steps: list[list]) -> None:
    """steps = list of steps · each step is a list of shapes that appear together on click"""
    sld = slide._element
    old = sld.find(f"{{{P}}}timing")
    if old is not None:
        sld.remove(old)
    ids = iter(range(1, 10_000))
    timing = _el("timing")
    root = _el("cTn", _el("par", _el("tnLst", timing)), id=next(ids), dur="indefinite", restart="never", nodeType="tmRoot")
    seq = _el("seq", _el("childTnLst", root), concurrent=1, nextAc="seek")
    main = _el("childTnLst", _el("cTn", seq, id=next(ids), dur="indefinite", nodeType="mainSeq"))
    for shapes in steps:
        click = _el("cTn", _el("par", main), id=next(ids), fill="hold")
        _el("cond", _el("stCondLst", click), delay="indefinite")
        inner = _el("cTn", _el("par", _el("childTnLst", click)), id=next(ids), fill="hold")
        _el("cond", _el("stCondLst", inner), delay=0)
        group = _el("childTnLst", inner)
        for n, shape in enumerate(shapes):
            spid = str(shape.shape_id)
            eff = _el("cTn", _el("par", group), id=next(ids), presetID=10, presetClass="entr", presetSubtype=0,
                      fill="hold", nodeType="clickEffect" if n == 0 else "withEffect")
            _el("cond", _el("stCondLst", eff), delay=0)
            kids = _el("childTnLst", eff)
            beh = _el("cBhvr", _el("set", kids))
            _el("cond", _el("stCondLst", _el("cTn", beh, id=next(ids), dur=1, fill="hold")), delay=0)
            _el("spTgt", _el("tgtEl", beh), spid=spid)
            _el("attrName", _el("attrNameLst", beh)).text = "style.visibility"
            _el("strVal", _el("to", beh.getparent()), val="visible")
            fade = _el("cBhvr", _el("animEffect", kids, transition="in", filter="fade"))
            _el("cTn", fade, id=next(ids), dur=500)
            _el("spTgt", _el("tgtEl", fade), spid=spid)
    for evt, tag in (("onPrev", "prevCondLst"), ("onNext", "nextCondLst")):
        _el("sldTgt", _el("tgtEl", _el("cond", _el(tag, seq), evt=evt, delay=0)))
    # order in p:sld: cSld · clrMapOvr · transition (may be wrapped in mc:AlternateContent) · timing · extLst
    ext = sld.find(f"{{{P}}}extLst")
    if ext is not None:
        ext.addprevious(timing)
    else:
        sld.append(timing)


def sample_deck(path):
    """A sample .pptx for the --self-test of the scripts in this folder · slide 2 has 2 steps (step 1 = 2 pieces, step 2 = 1 piece)"""
    from pptx import Presentation
    from pptx.util import Inches
    prs = Presentation()
    for n in (1, 2, 3):
        s = prs.slides.add_slide(prs.slide_layouts[5])
        s.shapes.title.text = f"Slide {n}"
        if n == 2:
            boxes = [s.shapes.add_textbox(Inches(1), Inches(1.5 + k), Inches(4), Inches(0.6)) for k in range(3)]
            for k, b in enumerate(boxes):
                b.text_frame.text = f"Step box {k}"
            add_click_steps(s, [[boxes[0], boxes[1]], [boxes[2]]])
    prs.save(str(path))
    return path


def self_test() -> int:
    import tempfile
    try:
        from pptx import Presentation
    except ImportError:
        print("SKIP self-test: python-pptx is missing (pip install python-pptx)")
        return 0
    from pptx_to_html import click_steps
    with tempfile.TemporaryDirectory() as tmp:
        prs = Presentation(str(sample_deck(f"{tmp}/t.pptx")))
    got = [click_steps(s) for s in prs.slides]
    checks = {
        "3 slides": len(got) == 3,
        "slides 1 and 3 have no steps": not got[0] and not got[2],
        "slide 2 has 3 pieces": len(got[1]) == 3,
        "slide 2 has 2 steps (1 and 2)": sorted(set(got[1].values())) == [1, 2],
        "step 1 has 2 pieces and step 2 has 1 piece": sorted(list(got[1].values()).count(k) for k in (1, 2)) == [1, 2],
    }
    for name, ok in checks.items():
        print("ok  " if ok else "FAIL", name)
    print(f"self-test {sum(checks.values())}/{len(checks)}")
    return 0 if all(checks.values()) else 1


if __name__ == "__main__":
    import sys
    sys.exit(self_test() if "--self-test" in sys.argv else print(__doc__))
