import json, sqlite3, sys

bundle_path = sys.argv[1] if len(sys.argv) > 1 else "/tmp/sql91_bundle.json"
questions = json.load(open(bundle_path))

def norm_val(v):
    if v is None:
        return None
    if isinstance(v, bool):
        return int(v)
    if isinstance(v, float):
        return round(v, 4)
    if isinstance(v, str):
        s = v.strip()
        try:
            if "." in s:
                return round(float(s), 4)
            return int(s)
        except ValueError:
            return s
    return v

def norm_rows(rows):
    return [tuple(norm_val(c) for c in r) for r in rows]

passed = 0
failed = []

for q in questions:
    con = sqlite3.connect(":memory:")
    cur = con.cursor()
    try:
        ddl = q.get("ddl")
        if not ddl:
            raise ValueError("Missing ddl")
        cur.executescript(ddl)

        # Insert input tables if ddl didn't already include INSERTs
        if q.get("inputs") and "INSERT INTO" not in ddl.upper():
            for tbl in q["inputs"]:
                tname = tbl.get("sqlName") or tbl.get("name", "").replace(" Table", "").strip()
                cols = tbl["columns"]
                ph = ",".join(["?"] * len(cols))
                sql_ins = f'INSERT INTO "{tname}" ({",".join(cols)}) VALUES ({ph})'
                for r in tbl["rows"]:
                    cur.execute(sql_ins, r)

        test_sql = q.get("sqliteSql") or q["sql"]
        post_select = q.get("verifyQuery")
        if post_select:
            cur.executescript(test_sql)
            got = cur.execute(post_select).fetchall()
        else:
            got = cur.execute(test_sql).fetchall()

        exp = norm_rows(q["output"]["rows"])
        got_n = norm_rows(got)

        ordered = q.get("ordered", False)
        ok = (got_n == exp) if ordered else (sorted(map(str, got_n)) == sorted(map(str, exp)))
        if ok:
            passed += 1
        else:
            failed.append((q["num"], q["title"], f"expected={exp} got={got_n}"))
    except Exception as e:
        failed.append((q["num"], q["title"], f"SQL ERR: {e}"))
    finally:
        con.close()

print(f"SQLITE VERIFY: passed={passed}/{len(questions)} | failed={len(failed)}")
for f in failed:
    print("  FAIL Q%d (%s): %s" % f)
if failed:
    sys.exit(1)
