"""Race eight independent SQLite connections against the same paid order."""

import sqlite3
import unittest
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Barrier


def issue_gift(db: sqlite3.Connection, order_id: str) -> int | None:
    with db:
        # Write first. A retry reads the winner's ID without changing its row.
        db.execute("""
            INSERT INTO gifts (order_id)
            SELECT id FROM orders WHERE id = ? AND paid = 1
            ON CONFLICT (order_id) DO NOTHING
        """, (order_id,))
        row = db.execute(
            "SELECT id FROM gifts WHERE order_id = ?", (order_id,)
        ).fetchone()
        return row[0] if row else None


class GiftTest(unittest.TestCase):
    def test_concurrent_retries(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / "shop.db"
            with closing(sqlite3.connect(path)) as db:
                db.executescript("""
                    CREATE TABLE orders (id TEXT PRIMARY KEY, paid INTEGER NOT NULL);
                    CREATE TABLE gifts (
                        id INTEGER PRIMARY KEY,
                        order_id TEXT NOT NULL UNIQUE
                    );
                    INSERT INTO orders VALUES ('A', 1), ('B', 1), ('C', 0);
                """)
                start = Barrier(8, timeout=10)

                def retry():
                    with closing(sqlite3.connect(path)) as worker:
                        start.wait()
                        return issue_gift(worker, "A")

                with ThreadPoolExecutor(max_workers=start.parties) as pool:
                    attempts = [pool.submit(retry) for _ in range(start.parties)]
                    ids = [attempt.result() for attempt in attempts]

                self.assertIsNotNone(ids[0])
                self.assertEqual(ids, [ids[0]] * start.parties)
                rows = db.execute("SELECT order_id, id FROM gifts").fetchall()
                self.assertEqual(rows, [("A", ids[0])])

                second = issue_gift(db, "B")
                self.assertIsNotNone(second)
                self.assertNotEqual(second, ids[0])
                self.assertIsNone(issue_gift(db, "C"))


if __name__ == "__main__":
    unittest.main()
