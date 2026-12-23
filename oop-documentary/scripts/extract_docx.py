import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

sys.stdout.reconfigure(encoding="utf-8")

NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
W_VAL = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val"

DOCS = [
    {
        "id": "part-01",
        "partCode": "PART 01",
        "shortId": "p1",
        "file": r"d:\A. Everythings\OOP_Part_01_Foundation_Bilingual.docx",
        "expected": {"topics": 6, "outcomes": 5, "revision": 5, "discussion": 3},
    },
    {
        "id": "part-02",
        "partCode": "PART 02",
        "shortId": "p2",
        "file": r"d:\A. Everythings\OOP_Part_02_AI_Era_Bilingual.docx",
        "expected": {"topics": 5, "outcomes": 4, "revision": 5, "discussion": 3},
    },
    {
        "id": "part-03",
        "partCode": "PART 03",
        "shortId": "p3",
        "file": r"d:\A. Everythings\OOP_Part_03_Core_Fundamentals_Bilingual.docx",
        "expected": {"topics": 8, "outcomes": 5, "revision": 6, "discussion": 3},
    },
]

SUBSECTION_MAP = {
    "বাংলায় সহজ ব্যাখ্যা": ("explanation", "bn"),
    "English explanation": ("explanation", "en"),
    "বাস্তব উদাহরণ": ("realWorldExample", "bn"),
    "Real-world example": ("realWorldExample", "en"),
    "JavaScript example": ("jsCode", None),
    "কেন গুরুত্বপূর্ণ?": ("whyItMatters", "bn"),
    "Why it matters": ("whyItMatters", "en"),
    "সাধারণ ভুল": ("commonMistake", "bn"),
    "Common mistake": ("commonMistake", "en"),
    "মনে রাখবে": ("takeaway", "both"),
}


def extract_paragraphs(docx_path):
    paragraphs = []
    with zipfile.ZipFile(docx_path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
        body = root.find("w:body", NS)
        for child in body:
            tag = child.tag.split("}")[-1]
            if tag == "tbl":
                raise AssertionError(f"Unexpected table in {docx_path}")
            if tag != "p":
                continue
            p_pr = child.find("w:pPr", NS)
            style = "Normal"
            if p_pr is not None:
                p_style = p_pr.find("w:pStyle", NS)
                if p_style is not None:
                    style = p_style.attrib.get(W_VAL, "Normal")
            parts = []
            for elem in child.iter():
                etag = elem.tag.split("}")[-1]
                if etag == "t":
                    parts.append(elem.text or "")
                elif etag == "br":
                    parts.append("\n")
                elif etag == "tab":
                    parts.append("\t")
            raw_text = "".join(parts)
            # For code blocks preserve internal newlines/indentation; trim only outer whitespace
            if raw_text.strip():
                paragraphs.append((style, raw_text))
    return paragraphs


def split_topic_title(raw_title):
    cleaned = raw_title.strip()
    m = re.match(r"^(\d+)\.\s*(.+?)\s*\(([^()]+)\)\s*$", cleaned)
    if not m:
        raise AssertionError(f"Could not parse topic title: {cleaned!r}")
    return {
        "number": int(m.group(1)),
        "titleBn": m.group(2).strip(),
        "titleEn": m.group(3).strip(),
        "rawTitle": cleaned,
    }


def parse_part(meta):
    paras = extract_paragraphs(meta["file"])
    consumed = 0

    part_title = None
    part_subtitle = None
    goal_bn = None
    outcomes_heading_bn = None
    outcomes_bn = []
    revision_heading = None
    revision_bn = []
    discussion_heading = None
    discussion_bn = []
    topics = []

    mode = "header"
    current_topic = None
    current_sub = None
    takeaway_lines = []

    def finalize_takeaway():
        nonlocal takeaway_lines, current_topic
        if current_topic is None or not takeaway_lines:
            return
        if len(takeaway_lines) != 2:
            raise AssertionError(
                f"Expected 2 takeaway paragraphs in {current_topic['id']}, got {len(takeaway_lines)}: {takeaway_lines}"
            )
        bn_line = takeaway_lines[0].strip()
        en_line = takeaway_lines[1].strip()
        current_topic["takeaway"] = {"bn": bn_line, "en": en_line}
        takeaway_lines = []

    for style, raw_text in paras:
        txt = raw_text.strip()
        consumed += 1

        if style == "Heading1":
            if current_sub == "takeaway":
                finalize_takeaway()
            current_sub = None

            if "Learning Outcomes" in txt:
                outcomes_heading_bn = txt
                mode = "outcomes"
            elif "Quick Revision" in txt:
                revision_heading = txt
                mode = "revision"
            elif "Discussion Questions" in txt:
                discussion_heading = txt
                mode = "discussion"
            elif re.match(r"^\d+\.", txt):
                title_info = split_topic_title(txt)
                topic_id = f"{meta['shortId']}-t{title_info['number']}"
                current_topic = {
                    "id": topic_id,
                    "number": title_info["number"],
                    "titleBn": title_info["titleBn"],
                    "titleEn": title_info["titleEn"],
                    "rawTitle": title_info["rawTitle"],
                    "explanation": {"bn": "", "en": ""},
                    "realWorldExample": {"bn": "", "en": ""},
                    "jsCode": "",
                    "whyItMatters": {"bn": "", "en": ""},
                    "commonMistake": {"bn": "", "en": ""},
                    "takeaway": {"bn": "", "en": ""},
                }
                topics.append(current_topic)
                mode = "topic"
            else:
                raise AssertionError(f"Unrecognized Heading1 in {meta['id']}: {txt!r}")
            continue

        if style == "Heading2":
            if mode != "topic" or current_topic is None:
                raise AssertionError(f"Heading2 outside topic in {meta['id']}: {txt!r}")
            if current_sub == "takeaway":
                finalize_takeaway()
            if txt not in SUBSECTION_MAP:
                raise AssertionError(f"Unrecognized Heading2 in {meta['id']}: {txt!r}")
            current_sub = SUBSECTION_MAP[txt][0]
            current_lang = SUBSECTION_MAP[txt][1]
            continue

        if mode == "header":
            if part_title is None:
                part_title = txt
            elif part_subtitle is None:
                part_subtitle = txt
            elif goal_bn is None:
                goal_bn = txt
            else:
                raise AssertionError(f"Extra header paragraph in {meta['id']}: {txt!r}")
        elif mode == "outcomes":
            outcomes_bn.append(txt)
        elif mode == "revision":
            revision_bn.append(txt)
        elif mode == "discussion":
            discussion_bn.append(txt)
        elif mode == "topic":
            if current_sub is None:
                raise AssertionError(f"Topic text without Heading2 in {meta['id']}: {txt!r}")
            if current_sub == "jsCode":
                # Keep original indentation and line breaks; strip only trailing spaces/newlines
                code = raw_text.strip("\r\n")
                current_topic["jsCode"] = (
                    f"{current_topic['jsCode']}\n{code}" if current_topic["jsCode"] else code
                )
            elif current_sub == "takeaway":
                takeaway_lines.append(txt)
            else:
                existing = current_topic[current_sub][current_lang]
                current_topic[current_sub][current_lang] = (
                    f"{existing}\n\n{txt}" if existing else txt
                )
        else:
            raise AssertionError(f"Unhandled mode {mode} for text: {txt!r}")

    if current_sub == "takeaway":
        finalize_takeaway()

    assert consumed == len(paras), f"Paragraph count mismatch: {consumed} != {len(paras)}"
    assert part_title and part_subtitle and goal_bn, f"Missing header metadata in {meta['id']}"

    exp = meta["expected"]
    assert len(topics) == exp["topics"], f"{meta['id']} topics: {len(topics)} != {exp['topics']}"
    assert len(outcomes_bn) == exp["outcomes"], f"{meta['id']} outcomes: {len(outcomes_bn)} != {exp['outcomes']}"
    assert len(revision_bn) == exp["revision"], f"{meta['id']} revision: {len(revision_bn)} != {exp['revision']}"
    assert len(discussion_bn) == exp["discussion"], f"{meta['id']} discussion: {len(discussion_bn)} != {exp['discussion']}"

    for t in topics:
        assert t["jsCode"].strip(), f"Empty jsCode in {t['id']}"
        for field in ("explanation", "realWorldExample", "whyItMatters", "commonMistake", "takeaway"):
            assert t[field]["bn"].strip(), f"Empty {field}.bn in {t['id']}"
            assert t[field]["en"].strip(), f"Empty {field}.en in {t['id']}"

    print(
        f"[OK] {meta['id']}: {consumed} non-empty paragraphs -> "
        f"{len(topics)} topics, {len(outcomes_bn)} outcomes, "
        f"{len(revision_bn)} revision, {len(discussion_bn)} discussion"
    )

    return {
        "id": meta["id"],
        "partCode": meta["partCode"],
        "shortId": meta["shortId"],
        "rawTitle": part_title,
        "rawSubtitle": part_subtitle,
        "goal": {"bn": goal_bn},
        "outcomesHeadingBn": outcomes_heading_bn,
        "learningOutcomes": {"bn": outcomes_bn},
        "topics": topics,
        "quickRevisionHeading": revision_heading,
        "quickRevision": {"bn": revision_bn},
        "discussionHeading": discussion_heading,
        "discussionQuestions": {"bn": discussion_bn},
    }


def main():
    output = [parse_part(meta) for meta in DOCS]
    out_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "src",
        "data",
        "docxContent.json",
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"Wrote {out_path} ({os.path.getsize(out_path)} bytes)")


if __name__ == "__main__":
    main()
