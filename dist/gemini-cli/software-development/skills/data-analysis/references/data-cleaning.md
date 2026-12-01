# Get and clean the data · data-analysis sections 2 and 3

Open this when you read a CSV, Excel or SQL export, especially a Thai-language file. Moved from `SKILL.md` without changes.

## 2 · Get the data

| Source | Method | Watch out for |
|---|---|---|
| CSV from a system, or Excel | Read every cell as text first (`dtype=str`), then convert column by column yourself | Encoding and Thai-style numbers (section 3) |
| Excel (.xlsx) | `pd.read_excel(path, sheet_name=..., dtype=str)` needs openpyxl | Merged cells · several tables on one sheet · a total row at the end of a table |
| SQL export | Keep the query as a `.sql` file beside the script · use a read-only account · pull only the columns you use | Date range and the server's time zone |

- Note the file's origin at the top of the report: who sent it · date received · source system · data period.
- Keep the original file in `data/raw/` and never edit it by hand. Every fix lives in the script.
- For Excel and CSV traps (leading 0 lost · 13-digit numbers shown as exponents · dates interpreted on their own) see `data-import-export` section 4.

## 3 · Clean up: what is specific to Thai files

| You find | Do |
|---|---|
| encoding | Try `utf-8-sig` first (Excel's "CSV UTF-8" has a Byte Order Mark: BOM). If it will not read, try `cp874` (TIS-620 from old Thai programs). Never use `errors="ignore"`, because characters vanish silently. |
| B.E. year | Subtract 543 when converting to a date, then show it as B.E. again in a Thai report. In a mixed file, a year above 2400 is B.E. |
| Short month name "ม.ค." | Map the 12 names yourself. Do not rely on the machine's locale. |
| Thousands separator "1,295,500" | Remove `,` before converting. `pd.read_csv(..., thousands=",")` works when the whole column is Arabic digits. |
| Thai digits ๐–๙ | Convert with `str.maketrans` before converting to a number (code below). |
| Blank vs 0 | Blank = unknown (missing data) · `0` = known to be zero · `-` often comes from Excel's accounting number format that shows 0 as `-`, so ask the file owner before converting. Never `fillna(0)` on the whole table. |
| Total rows · duplicate rows | Drop them, and print how many rows were dropped. |

```python
THAI_DIGITS = str.maketrans("๐๑๒๓๔๕๖๗๘๙", "0123456789")

def to_number(text):
    """'๑,๒๓๔' → 1234.0 · '-' → 0.0 · blank → None (missing data, not 0)"""
    cleaned = text.translate(THAI_DIGITS).replace(",", "").strip()
    if cleaned == "":
        return None
    return 0.0 if cleaned == "-" else float(cleaned)
```

Every step that changes the data must also print how many rows it changed (`[ว่าง] 3 แถว` · `[ศูนย์] 1 แถว`), so the reader knows what the script did to the data. The encoding reader and the B.E. month converter are in `assets/analyse_sales.py`.
