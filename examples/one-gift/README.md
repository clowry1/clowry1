# Eight requests, one gift card

A buyer pays for a gift card. The checkout page times out, the buyer retries, and the payment notification arrives twice. Which request gets to issue the card?

I use the **order ID** as the key. Each request tries to insert a gift for a paid order. A unique constraint lets one insert win. Every caller then reads the same gift ID, even if the first response never reached the buyer.

### Run the [test](test_one_gift.py)

Run this from the repository root with Python 3.10+ and SQLite 3.24+. No packages to install.

```sh
python3 examples/one-gift/test_one_gift.py -v
```

I used three invented orders. Eight threads open separate connections to a temporary database and wait at a barrier before trying to issue a gift for **A**. The test checks that all eight get the same ID and only one row exists. **B** gets a different ID. **C** is unpaid and gets nothing.

SQLite serializes writes. The unique constraint keeps retries safe even after the first write commits. This model assumes payment status has already been verified and stays fixed. Sending the email and handling refunds are separate problems.
