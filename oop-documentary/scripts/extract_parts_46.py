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
        "id": "part-04",
        "partCode": "PART 04",
        "shortId": "p4",
        "file": r"d:\A. Everythings\OOP_Part_04_Four_Pillars_Bilingual.docx",
        "expected": {
            "topics": 4,
            "overviewItems": 4,
            "comparisonItems": 4,
            "confusionItems": 4,
            "selfCheckQuestions": 4,
            "hasFinalTakeaway": False,
        },
        "introHeading": "আগে একটি জরুরি ধারণা",
        "overviewHeading": "এক নজরে চারটি Pillar",
        "comparisonHeading": "চারটি Pillar-এর পার্থক্য একসঙ্গে",
        "confusionsHeading": "গুরুত্বপূর্ণ বিভ্রান্তি পরিষ্কার করি",
        "selfCheckHeading": "Self-check",
    },
    {
        "id": "part-06",
        "partCode": "PART 06",
        "shortId": "p6",
        "file": r"d:\A. Everythings\OOP_Part_06_SOLID_Principles_Bilingual.docx",
        "expected": {
            "topics": 5,
            "overviewItems": 5,
            "comparisonItems": 5,
            "confusionItems": 7,
            "selfCheckQuestions": 5,
            "hasFinalTakeaway": True,
        },
        "introHeading": "SOLID কী?",
        "overviewHeading": None,
        "comparisonHeading": "পাঁচটি Principle এক shopping-cart system-এ",
        "confusionsHeading": "সবচেয়ে বেশি হওয়া confusion — পরিষ্কার উত্তর",
        "selfCheckHeading": "Practice / Self-check",
    },
]

SUBSECTION_MAP = {
    "সহজ বাংলায়": ("explanation", "bn"),
    "Simple English": ("explanation", "en"),
    "বাস্তব উদাহরণ / Real-life analogy": ("realWorldExample", "pair"),
    "JavaScript": ("jsCode", "code"),
    "C (conceptual implementation)": ("cCode", "code"),
    "PHP": ("phpCode", "code"),
    "কেন গুরুত্বপূর্ণ? / Why it matters": ("whyItMatters", "pair"),
    "সাধারণ ভুল / Common confusion": ("commonMistake", "bn"),
    "মনে রাখবে / Remember": ("takeaway", "pair"),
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
            if raw_text.strip():
                paragraphs.append((style, raw_text))
    return paragraphs


def parse_topic_heading(raw_title):
    cleaned = raw_title.strip()
    # Format: "1. Encapsulation — Data ও Rules-কে একসঙ্গে নিরাপদ রাখা"
    m = re.match(r"^(\d+)\.\s*(.+?)\s*—\s*(.+)$", cleaned)
    if not m:
        raise AssertionError(f"Could not parse topic title: {cleaned!r}")
    return {
        "number": int(m.group(1)),
        "label": m.group(2).strip(),
        "taglineBn": m.group(3).strip(),
        "rawTitle": cleaned,
    }


def parse_doc(meta):
    paras = extract_paragraphs(meta["file"])
    consumed = 0

    part_title = None
    part_subtitle = None
    goal_bn = None

    intro_lines = []
    overview_items = []
    overview_closing = []

    topics = []
    comparison_items = []
    confusion_items = []
    self_check_questions = []
    answer_key_bn = ""
    final_takeaway_lines = []

    mode = "header"
    current_topic = None
    current_sub = None
    current_kind = None
    pair_buffer = []

    def flush_pair():
        nonlocal pair_buffer, current_topic, current_sub
        if current_topic is None or not pair_buffer:
            return
        if len(pair_buffer) != 2:
            raise AssertionError(
                f"Expected 2 paragraphs for {current_topic['id']}.{current_sub}, "
                f"got {len(pair_buffer)}: {pair_buffer}"
            )
        current_topic[current_sub] = {
            "bn": pair_buffer[0].strip(),
            "en": pair_buffer[1].strip(),
        }
        pair_buffer = []

    for style, raw_text in paras:
        txt = raw_text.strip()
        consumed += 1

        if style == "Heading1":
            if current_kind == "pair":
                flush_pair()
            current_sub = None
            current_kind = None

            if txt == meta["introHeading"]:
                mode = "intro"
            elif meta["overviewHeading"] and txt == meta["overviewHeading"]:
                mode = "overview"
            elif txt == meta["comparisonHeading"]:
                mode = "comparison"
            elif txt == meta["confusionsHeading"]:
                mode = "confusions"
            elif txt == meta["selfCheckHeading"]:
                mode = "selfcheck"
            elif txt == "Final takeaway":
                mode = "final_takeaway"
            elif re.match(r"^\d+\.", txt):
                info = parse_topic_heading(txt)
                topic_id = f"{meta['shortId']}-t{info['number']}"
                current_topic = {
                    "id": topic_id,
                    "number": info["number"],
                    "label": info["label"],
                    "taglineBn": info["taglineBn"],
                    "rawTitle": info["rawTitle"],
                    "explanation": {"bn": "", "en": ""},
                    "realWorldExample": {"bn": "", "en": ""},
                    "jsCode": "",
                    "cCode": "",
                    "phpCode": "",
                    "whyItMatters": {"bn": "", "en": ""},
                    "commonMistake": {"bn": ""},
                    "takeaway": {"bn": "", "en": ""},
                }
                topics.append(current_topic)
                mode = "topic"
            else:
                raise AssertionError(f"Unrecognized Heading1 in {meta['id']}: {txt!r}")
            continue

        if style == "Heading2":
            if mode == "selfcheck" and txt == "Answer key":
                mode = "answer_key"
                continue
            if mode != "topic" or current_topic is None:
                raise AssertionError(f"Unexpected Heading2 in {meta['id']} ({mode}): {txt!r}")
            if current_kind == "pair":
                flush_pair()
            if txt not in SUBSECTION_MAP:
                raise AssertionError(f"Unrecognized Heading2 in {meta['id']}: {txt!r}")
            current_sub, current_kind = SUBSECTION_MAP[txt]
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
        elif mode == "intro":
            if style == "ListBullet":
                overview_items.append(txt)
            elif overview_items:
                overview_closing.append(txt)
            else:
                intro_lines.append(txt)
        elif mode == "overview":
            if style == "ListBullet":
                overview_items.append(txt)
            else:
                overview_closing.append(txt)
        elif mode == "comparison":
            comparison_items.append(txt)
        elif mode == "confusions":
            confusion_items.append(txt)
        elif mode == "selfcheck":
            self_check_questions.append(txt)
        elif mode == "answer_key":
            answer_key_bn = f"{answer_key_bn}\n{txt}".strip() if answer_key_bn else txt
        elif mode == "final_takeaway":
            final_takeaway_lines.append(txt)
        elif mode == "topic":
            if current_sub is None:
                raise AssertionError(f"Topic paragraph without Heading2 in {meta['id']}: {txt!r}")
            if current_kind == "code":
                code = raw_text.strip("\r\n")
                current_topic[current_sub] = (
                    f"{current_topic[current_sub]}\n{code}"
                    if current_topic[current_sub]
                    else code
                )
            elif current_kind == "pair":
                pair_buffer.append(txt)
            elif current_kind == "bn":
                existing = current_topic[current_sub]["bn"]
                current_topic[current_sub]["bn"] = f"{existing}\n\n{txt}" if existing else txt
            elif current_kind == "en":
                existing = current_topic[current_sub]["en"]
                current_topic[current_sub]["en"] = f"{existing}\n\n{txt}" if existing else txt
            else:
                raise AssertionError(f"Unknown kind {current_kind}")
        else:
            raise AssertionError(f"Unhandled mode {mode}: {txt!r}")

    if current_kind == "pair":
        flush_pair()

    assert consumed == len(paras), f"{meta['id']} dropped paragraphs: {consumed} != {len(paras)}"
    assert part_title and part_subtitle and goal_bn
    assert len(intro_lines) == 2, f"{meta['id']} intro_lines: {len(intro_lines)}"

    exp = meta["expected"]
    assert len(topics) == exp["topics"], f"{meta['id']} topics: {len(topics)} != {exp['topics']}"
    assert len(overview_items) == exp["overviewItems"], (
        f"{meta['id']} overviewItems: {len(overview_items)} != {exp['overviewItems']}"
    )
    assert len(comparison_items) == exp["comparisonItems"], (
        f"{meta['id']} comparisonItems: {len(comparison_items)} != {exp['comparisonItems']}"
    )
    assert len(confusion_items) == exp["confusionItems"], (
        f"{meta['id']} confusionItems: {len(confusion_items)} != {exp['confusionItems']}"
    )
    assert len(self_check_questions) == exp["selfCheckQuestions"], (
        f"{meta['id']} selfCheck: {len(self_check_questions)} != {exp['selfCheckQuestions']}"
    )
    assert answer_key_bn.strip(), f"{meta['id']} missing answer key"

    if exp["hasFinalTakeaway"]:
        assert len(final_takeaway_lines) == 2, (
            f"{meta['id']} finalTakeaway lines: {len(final_takeaway_lines)}"
        )

    for t in topics:
        for code_field in ("jsCode", "cCode", "phpCode"):
            assert t[code_field].strip(), f"Empty {code_field} in {t['id']}"
        for pair_field in ("explanation", "realWorldExample", "whyItMatters", "takeaway"):
            assert t[pair_field]["bn"].strip(), f"Empty {pair_field}.bn in {t['id']}"
            assert t[pair_field]["en"].strip(), f"Empty {pair_field}.en in {t['id']}"
        assert t["commonMistake"]["bn"].strip(), f"Empty commonMistake.bn in {t['id']}"

    print(
        f"[OK] {meta['id']}: {consumed} non-empty paragraphs -> "
        f"{len(topics)} topics, {len(overview_items)} overview, "
        f"{len(comparison_items)} comparison, {len(confusion_items)} confusions, "
        f"{len(self_check_questions)} self-check"
    )

    result = {
        "id": meta["id"],
        "partCode": meta["partCode"],
        "shortId": meta["shortId"],
        "rawTitle": part_title,
        "rawSubtitle": part_subtitle,
        "goal": {"bn": goal_bn},
        "introBlock": {
            "headingBn": meta["introHeading"],
            "bn": intro_lines[0],
            "en": intro_lines[1],
        },
        "overviewList": {
            "headingBn": meta["overviewHeading"] or meta["introHeading"],
            "itemsBn": overview_items,
            "closingNoteBn": " ".join(overview_closing).strip(),
        },
        "topics": topics,
        "comparisonSection": {
            "headingBn": meta["comparisonHeading"],
            "itemsBn": comparison_items,
        },
        "confusionsSection": {
            "headingBn": meta["confusionsHeading"],
            "itemsBn": confusion_items,
        },
        "selfCheck": {
            "headingBn": meta["selfCheckHeading"],
            "questionsBn": self_check_questions,
            "answerKeyBn": answer_key_bn,
        },
    }

    if exp["hasFinalTakeaway"]:
        result["finalTakeaway"] = {
            "heading": "Final takeaway",
            "bn": final_takeaway_lines[0],
            "en": final_takeaway_lines[1],
        }

    return result


def main():
    output = [parse_doc(meta) for meta in DOCS]
    out_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "src",
        "data",
        "docxParts46.json",
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"Wrote {out_path} ({os.path.getsize(out_path)} bytes)")


if __name__ == "__main__":
    main()
