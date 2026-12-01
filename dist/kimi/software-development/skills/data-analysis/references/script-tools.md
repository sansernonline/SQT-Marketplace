# Script tools and version pinning · data-analysis section 4

Open this when you choose the library or pin versions. Moved from `SKILL.md` without changes.

- Use pandas when you must group on several dimensions. For a small file or a machine where you cannot install anything, use `csv` and `statistics` from the stdlib.
- Pin versions in `requirements.txt` (`pandas` · `matplotlib>=3.11`). Any randomness needs a seed, and the seed is printed in the output.
