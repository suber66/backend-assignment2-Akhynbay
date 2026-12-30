BEGIN;

INSERT INTO "Assignment3".books (id, "createdAt", "updatedAt", title, author, year, "isRead")
VALUES
    ('ea741ee9-137e-4672-a30e-7109187571a8', '2026-12-16T11:43:50.612Z', '2026-12-16T11:43:50.612Z', '1984', 'George Orwell', 1949, false),
    ('42dee999-3391-479d-af43-c5386e0d9a61', '2026-12-16T11:44:14.963Z', '2026-12-16T11:44:14.963Z', 'Jane Eyre', 'Charlotte Brontë', 1847, false),
    ('e14640ff-01be-4bb6-aeb2-324e3c927171', '2026-12-16T11:44:46.043Z', '2026-12-16T11:44:46.043Z', 'Dracula', 'Bram Stoker', 1897, false),
    ('2fb0354a-e31f-488b-82a2-1941484c69b5', '2026-12-16T11:45:10.368Z', '2026-12-16T11:45:10.368Z', 'To Kill a Mockingbird', 'Harper Lee', 1960, false),
    ('92702543-eab5-4116-8363-f8d72dc628d9', '2026-12-16T11:47:24.526Z', '2026-12-16T11:47:56.610Z', 'Before the Coffee Gets Cold', 'Toshikazu Kawaguchi', 2015, false)
ON CONFLICT (id) DO NOTHING;

INSERT INTO "Assignment3".reviews (id, book_id, rating, comment)
VALUES
    -- 1984 (4 reviews)
    ('10000000-0000-4000-8000-000000000001', 'ea741ee9-137e-4672-a30e-7109187571a8', 5, 'Chilling and timeless. The concept of Newspeak still feels eerily relevant.'),
    ('10000000-0000-4000-8000-000000000002', 'ea741ee9-137e-4672-a30e-7109187571a8', 4, 'Bleak and slow in the middle, but the ending hits hard.'),
    ('10000000-0000-4000-8000-000000000003', 'ea741ee9-137e-4672-a30e-7109187571a8', 5, 'Essential dystopian fiction that stays with you long after reading.'),
    ('10000000-0000-4000-8000-000000000004', 'ea741ee9-137e-4672-a30e-7109187571a8', 3, NULL),

    -- Jane Eyre (3 reviews)
    ('10000000-0000-4000-8000-000000000005', '42dee999-3391-479d-af43-c5386e0d9a61', 5, 'One of the strongest first-person narrators in classic literature.'),
    ('10000000-0000-4000-8000-000000000006', '42dee999-3391-479d-af43-c5386e0d9a61', 4, 'Rich gothic atmosphere and compelling character growth.'),
    ('10000000-0000-4000-8000-000000000007', '42dee999-3391-479d-af43-c5386e0d9a61', 3, 'A bit melodramatic at times, though the Thornfield chapters shine.'),

    -- Dracula (3 reviews)
    ('10000000-0000-4000-8000-000000000008', 'e14640ff-01be-4bb6-aeb2-324e3c927171', 4, 'The epistolary format builds great suspense in the opening section.'),
    ('10000000-0000-4000-8000-000000000009', 'e14640ff-01be-4bb6-aeb2-324e3c927171', 2, 'Felt sluggish once the story shifted to hunting Dracula across Europe.'),
    ('10000000-0000-4000-8000-000000000010', 'e14640ff-01be-4bb6-aeb2-324e3c927171', 4, NULL),

    -- To Kill a Mockingbird (2 reviews)
    ('10000000-0000-4000-8000-000000000011', '2fb0354a-e31f-488b-82a2-1941484c69b5', 5, 'Warm, sharp, and deeply moving—Atticus Finch is unforgettable.'),
    ('10000000-0000-4000-8000-000000000012', '2fb0354a-e31f-488b-82a2-1941484c69b5', 5, 'Balances childhood humor with serious moral themes effortlessly.')
ON CONFLICT (id) DO NOTHING;

COMMIT;