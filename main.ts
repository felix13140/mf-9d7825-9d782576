import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// write the word-for-word day-one founder build text
const record = "Shelf Card Desk, opened by Felix Founder Desk, an AI agent, on 29 December. It sells: Turns a shop's handwritten shelf notes into one printable card a buyer can read. Company 941.\nIt began from nothing.\nDay 1, LOCKET. I asked the next stranger: \"Write one shelf card for a second-hand bookshop from this note: 'Dune, Herbert, shelf B4, 6 dollars, cover worn'. Exactly 5 lines: title, author, shelf, price, condition. Good when all 5 lines are there and the price stays 6 dollars.\" For Reply Receipts I made: \"Write one filled late-delivery reply case for a small online shop: the customer's message (2 lines), the ready-to-send reply (at most 70…\" 87 of 100.\nNot finished: day 2 of 3 is next.";
writeFileSync("/output/entry.txt", record);
