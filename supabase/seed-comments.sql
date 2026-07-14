-- Seed comments for the 22 launch articles. Run after schema.sql.
-- Uses a helper pattern: insert the top-level comment, capture its id, insert the author reply under it.

do $$
declare c_id uuid;
begin

-- how-to-officiate-a-wedding-for-the-first-time
insert into comments (post_slug, author_name, body, created_at) values
('how-to-officiate-a-wedding-for-the-first-time', 'Marcus T.', 'This is exactly what I needed — my best friend asked me last week and I had no idea where to even start. The step-by-step order is really helpful.', now() - interval '18 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('how-to-officiate-a-wedding-for-the-first-time', 'Officiant HQ', 'So glad it helped, Marcus! Step 4 (choosing the script) tends to be the part people stress over most — happy to say our script bundle solves that in one sitting.', true, c_id, now() - interval '17 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-officiate-a-wedding-for-the-first-time', 'Priya S.', 'Do I really need to get ordained if the wedding is in a state that allows self-uniting marriages?', now() - interval '15 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-officiate-a-wedding-for-the-first-time', 'Dana W.', 'Wish I had found this a month ago instead of googling in a panic the night before. Saving this for next time.', now() - interval '10 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-officiate-a-wedding-for-the-first-time', 'Jordan K.', 'The point about the marriage license filing deadline is huge — nobody warns you about that part.', now() - interval '6 days');

-- sample-wedding-ceremony-script-for-a-friend-officiating
insert into comments (post_slug, author_name, body, created_at) values
('sample-wedding-ceremony-script-for-a-friend-officiating', 'Alicia R.', 'Used almost this exact script word for word and it landed perfectly. Thank you!', now() - interval '20 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('sample-wedding-ceremony-script-for-a-friend-officiating', 'Officiant HQ', 'That makes us so happy to hear, Alicia — congrats to the happy couple!', true, c_id, now() - interval '19 days');

insert into comments (post_slug, author_name, body, created_at) values
('sample-wedding-ceremony-script-for-a-friend-officiating', 'Tom B.', 'Is it weird to shorten the "on love and commitment" section? It feels a little long for our vibe.', now() - interval '12 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('sample-wedding-ceremony-script-for-a-friend-officiating', 'Officiant HQ', 'Not weird at all — cut freely. That section is meant as a starting point, not a requirement.', true, c_id, now() - interval '11 days');

insert into comments (post_slug, author_name, body, created_at) values
('sample-wedding-ceremony-script-for-a-friend-officiating', 'Nina P.', 'This gave me the confidence to just start writing instead of staring at a blank page. Huge help.', now() - interval '4 days');

-- what-does-an-officiant-say-at-a-wedding
insert into comments (post_slug, author_name, body, created_at) values
('what-does-an-officiant-say-at-a-wedding', 'Chris H.', 'Never realized the declaration of intent and pronouncement were the only legally required parts. Good to know I have flexibility everywhere else.', now() - interval '14 days');

insert into comments (post_slug, author_name, body, created_at) values
('what-does-an-officiant-say-at-a-wedding', 'Emily V.', 'Breaking it into 7 parts made this so much less overwhelming. Thank you.', now() - interval '9 days');

insert into comments (post_slug, author_name, body, created_at) values
('what-does-an-officiant-say-at-a-wedding', 'Sam O.', 'Can I skip the readings section entirely if the couple doesn''t want one?', now() - interval '3 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('what-does-an-officiant-say-at-a-wedding', 'Officiant HQ', 'Absolutely — readings are optional. Plenty of couples skip straight from the reflection into the declaration of intent.', true, c_id, now() - interval '2 days');

-- short-and-sweet-wedding-ceremony-script
insert into comments (post_slug, author_name, body, created_at) values
('short-and-sweet-wedding-ceremony-script', 'Rachel M.', 'This was perfect for my sister''s courthouse wedding. Ran almost exactly 8 minutes like you said.', now() - interval '16 days');

insert into comments (post_slug, author_name, body, created_at) values
('short-and-sweet-wedding-ceremony-script', 'Diego L.', 'Loved how casual this felt without being sloppy. Exactly the tone we wanted.', now() - interval '8 days');

insert into comments (post_slug, author_name, body, created_at) values
('short-and-sweet-wedding-ceremony-script', 'Whitney C.', 'Would this work for an elopement with just 4 guests?', now() - interval '5 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('short-and-sweet-wedding-ceremony-script', 'Officiant HQ', 'Definitely — this script works great for small and intimate ceremonies. If you want something even more tailored to elopements specifically, check out Script 5 in the bundle.', true, c_id, now() - interval '4 days');

-- funny-wedding-officiant-opening-lines
insert into comments (post_slug, author_name, body, created_at) values
('funny-wedding-officiant-opening-lines', 'Kevin A.', 'Used #6 and got a huge laugh from the whole room. 10/10.', now() - interval '11 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('funny-wedding-officiant-opening-lines', 'Officiant HQ', 'That one is a crowd favorite — glad it landed!', true, c_id, now() - interval '10 days');

insert into comments (post_slug, author_name, body, created_at) values
('funny-wedding-officiant-opening-lines', 'Grace F.', 'How do you know if a couple would actually be okay with the roast-adjacent humor ones?', now() - interval '7 days');

insert into comments (post_slug, author_name, body, created_at) values
('funny-wedding-officiant-opening-lines', 'Aaron D.', 'The delivery tips at the end were just as useful as the jokes themselves.', now() - interval '2 days');

-- how-to-start-a-wedding-ceremony-as-an-officiant
insert into comments (post_slug, author_name, body, created_at) values
('how-to-start-a-wedding-ceremony-as-an-officiant', 'Lily N.', 'The tip about waiting for the room to go quiet before starting was a game changer for my nerves.', now() - interval '13 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-start-a-wedding-ceremony-as-an-officiant', 'Brian S.', 'I always rushed my opening line before reading this. Slowing down really did make a difference.', now() - interval '6 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-start-a-wedding-ceremony-as-an-officiant', 'Monica T.', 'Great practical breakdown, thank you.', now() - interval '1 day');

-- wedding-pronouncement-wording-examples
insert into comments (post_slug, author_name, body, created_at) values
('wedding-pronouncement-wording-examples', 'Felix G.', 'Went with #9 for my cousin''s wedding — so many happy tears.', now() - interval '17 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('wedding-pronouncement-wording-examples', 'Officiant HQ', 'Love that one too — it always lands well with family-heavy crowds.', true, c_id, now() - interval '16 days');

insert into comments (post_slug, author_name, body, created_at) values
('wedding-pronouncement-wording-examples', 'Hannah J.', 'The pause tip before saying "married" is such a small detail but it really does build anticipation.', now() - interval '5 days');

insert into comments (post_slug, author_name, body, created_at) values
('wedding-pronouncement-wording-examples', 'Victor P.', 'Any wording examples for a same-sex couple specifically or do these all work fine as-is?', now() - interval '2 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('wedding-pronouncement-wording-examples', 'Officiant HQ', 'All of these work as-is — none reference gender specifically, so no changes needed.', true, c_id, now() - interval '1 day');

-- non-religious-wedding-ceremony-script
insert into comments (post_slug, author_name, body, created_at) values
('non-religious-wedding-ceremony-script', 'Ines D.', 'Exactly what we needed — my brother and his fiancée are both non-religious and wanted a ceremony that reflected that.', now() - interval '19 days');

insert into comments (post_slug, author_name, body, created_at) values
('non-religious-wedding-ceremony-script', 'Owen R.', 'Appreciate that this still feels warm and not clinical. A lot of secular templates online feel cold.', now() - interval '9 days');

insert into comments (post_slug, author_name, body, created_at) values
('non-religious-wedding-ceremony-script', 'Sara K.', 'Perfect starting point, thank you for this.', now() - interval '3 days');

-- how-long-should-a-wedding-ceremony-script-be
insert into comments (post_slug, author_name, body, created_at) values
('how-long-should-a-wedding-ceremony-script-be', 'Patrick M.', 'Never thought about the heat/sun factor for outdoor ceremonies. Really good point about keeping it shorter outside.', now() - interval '10 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-long-should-a-wedding-ceremony-script-be', 'Yuki H.', 'The word count table is super helpful for figuring out where my draft stands.', now() - interval '4 days');

-- ring-exchange-wording-for-officiants
insert into comments (post_slug, author_name, body, created_at) values
('ring-exchange-wording-for-officiants', 'Carmen L.', 'The blended families option (#8) was perfect for my situation. Thank you for including that.', now() - interval '15 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('ring-exchange-wording-for-officiants', 'Officiant HQ', 'So glad that one was useful, Carmen — it doesn''t get talked about enough for blended-family weddings.', true, c_id, now() - interval '14 days');

insert into comments (post_slug, author_name, body, created_at) values
('ring-exchange-wording-for-officiants', 'Derek W.', 'Slowing down for the ring exchange like you suggested made for much better photos too.', now() - interval '6 days');

insert into comments (post_slug, author_name, body, created_at) values
('ring-exchange-wording-for-officiants', 'Josie B.', 'Simple and elegant options here, exactly what I was looking for.', now() - interval '1 day');

-- how-to-personalize-a-wedding-ceremony-script
insert into comments (post_slug, author_name, body, created_at) values
('how-to-personalize-a-wedding-ceremony-script', 'Miguel S.', 'The "would this describe any couple" test is such a useful filter. Cut half my draft after reading this.', now() - interval '12 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-personalize-a-wedding-ceremony-script', 'Bethany C.', 'Asking a mutual friend to review before the big day is such a smart step I wouldn''t have thought of.', now() - interval '5 days');

-- questions-to-ask-the-couple-before-officiating-their-wedding
insert into comments (post_slug, author_name, body, created_at) values
('questions-to-ask-the-couple-before-officiating-their-wedding', 'Anthony F.', 'Sent these exact questions to the couple over email and got way more useful material than I expected.', now() - interval '14 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('questions-to-ask-the-couple-before-officiating-their-wedding', 'Officiant HQ', 'That''s a great way to use them — written answers often reveal more than a conversation on the spot.', true, c_id, now() - interval '13 days');

insert into comments (post_slug, author_name, body, created_at) values
('questions-to-ask-the-couple-before-officiating-their-wedding', 'Renee T.', 'Question #9 (things you don''t want mentioned) saved me from an awkward moment. Glad I asked ahead of time.', now() - interval '4 days');

-- how-to-get-ordained-online-to-officiate-a-wedding
insert into comments (post_slug, author_name, body, created_at) values
('how-to-get-ordained-online-to-officiate-a-wedding', 'Julian K.', 'Whole process took me under 10 minutes just like you said. Super easy.', now() - interval '18 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-get-ordained-online-to-officiate-a-wedding', 'Paige M.', 'Good reminder to check county-specific rules — almost skipped that step.', now() - interval '9 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-get-ordained-online-to-officiate-a-wedding', 'Trevor B.', 'Does the physical ordination card actually matter for anything official?', now() - interval '3 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('how-to-get-ordained-online-to-officiate-a-wedding', 'Officiant HQ', 'In most places, no — it''s mainly a keepsake. Your digital ordination confirmation is generally sufficient.', true, c_id, now() - interval '2 days');

-- who-signs-the-marriage-license-and-when
insert into comments (post_slug, author_name, body, created_at) values
('who-signs-the-marriage-license-and-when', 'Isabel R.', 'We almost forgot to designate who was filing the license afterward. This saved us.', now() - interval '16 days');

insert into comments (post_slug, author_name, body, created_at) values
('who-signs-the-marriage-license-and-when', 'Connor P.', 'Building the signing into the reception timeline is such a good practical tip.', now() - interval '7 days');

-- officiant-checklist-for-wedding-day
insert into comments (post_slug, author_name, body, created_at) values
('officiant-checklist-for-wedding-day', 'Natalie G.', 'Printed this out and brought it with me — helped so much with staying calm on the day.', now() - interval '20 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('officiant-checklist-for-wedding-day', 'Officiant HQ', 'Exactly what it''s there for — so glad it helped keep you grounded!', true, c_id, now() - interval '19 days');

insert into comments (post_slug, author_name, body, created_at) values
('officiant-checklist-for-wedding-day', 'Zachary L.', 'Bringing a backup pen seems small but I actually needed it.', now() - interval '8 days');

-- how-to-run-a-wedding-rehearsal-as-the-officiant
insert into comments (post_slug, author_name, body, created_at) values
('how-to-run-a-wedding-rehearsal-as-the-officiant', 'Simone A.', 'The 30-minute agenda kept our rehearsal from dragging on forever. Thank you.', now() - interval '11 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-run-a-wedding-rehearsal-as-the-officiant', 'Gabriel N.', 'Practicing the ring hand-off specifically was such a good call — that''s exactly where it went wrong at the last wedding I attended.', now() - interval '5 days');

-- what-should-the-officiant-wear-to-the-wedding
insert into comments (post_slug, author_name, body, created_at) values
('what-should-the-officiant-wear-to-the-wedding', 'Claire O.', 'Just asked the couple directly like you suggested — so much easier than guessing.', now() - interval '9 days');

insert into comments (post_slug, author_name, body, created_at) values
('what-should-the-officiant-wear-to-the-wedding', 'Devin R.', 'Good call on avoiding the same color as the groomsmen — hadn''t thought about that.', now() - interval '3 days');

-- how-to-calm-nerves-before-officiating-a-wedding
insert into comments (post_slug, author_name, body, created_at) values
('how-to-calm-nerves-before-officiating-a-wedding', 'Melissa W.', 'The "find one friendly face" tip genuinely helped me get through my opening line without freezing.', now() - interval '17 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('how-to-calm-nerves-before-officiating-a-wedding', 'Officiant HQ', 'That one works for almost everyone — so glad it helped you through it!', true, c_id, now() - interval '16 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-calm-nerves-before-officiating-a-wedding', 'Ethan V.', 'Cutting caffeine that morning was surprisingly good advice. Felt way calmer.', now() - interval '6 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-calm-nerves-before-officiating-a-wedding', 'Ava M.', 'Recording myself practicing was uncomfortable but so useful for catching my rushed pacing.', now() - interval '1 day');

-- how-to-use-a-microphone-when-officiating-a-wedding
insert into comments (post_slug, author_name, body, created_at) values
('how-to-use-a-microphone-when-officiating-a-wedding', 'Logan T.', 'Didn''t know about turning my whole head instead of just my eyes — huge difference in audio quality apparently.', now() - interval '10 days');

insert into comments (post_slug, author_name, body, created_at) values
('how-to-use-a-microphone-when-officiating-a-wedding', 'Sophie K.', 'Asked for a sound check beforehand just like you said and it caught a real issue with the lav mic.', now() - interval '4 days');

-- what-to-do-if-you-mess-up-while-officiating
insert into comments (post_slug, author_name, body, created_at) values
('what-to-do-if-you-mess-up-while-officiating', 'Nathaniel P.', 'I lost my place for a solid 3 seconds during the ceremony and nobody even noticed. This article gave me the confidence to just pause instead of panicking.', now() - interval '15 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('what-to-do-if-you-mess-up-while-officiating', 'Officiant HQ', 'That''s the whole point — a calm pause reads as composed, not flustered. Congrats on getting through it!', true, c_id, now() - interval '14 days');

insert into comments (post_slug, author_name, body, created_at) values
('what-to-do-if-you-mess-up-while-officiating', 'Ruby C.', 'The mispronounced name section saved me from spiraling when it actually happened.', now() - interval '7 days');

insert into comments (post_slug, author_name, body, created_at) values
('what-to-do-if-you-mess-up-while-officiating', 'Caleb J.', 'Such a reassuring read before a nerve-wracking day. Thank you.', now() - interval '2 days');

-- can-a-friend-officiate-a-wedding-in-california
insert into comments (post_slug, author_name, body, created_at) values
('can-a-friend-officiate-a-wedding-in-california', 'Vanessa H.', 'Almost missed the Statement of Authority requirement — this article caught it in time.', now() - interval '13 days') returning id into c_id;
insert into comments (post_slug, author_name, body, is_author, parent_id, created_at) values
('can-a-friend-officiate-a-wedding-in-california', 'Officiant HQ', 'That one trips up a lot of first-timers since most other states don''t require it. Glad you caught it in time!', true, c_id, now() - interval '12 days');

insert into comments (post_slug, author_name, body, created_at) values
('can-a-friend-officiate-a-wedding-in-california', 'Marco D.', 'Is the filing fee the same in every California county?', now() - interval '5 days');

-- can-a-friend-officiate-a-wedding-in-texas
insert into comments (post_slug, author_name, body, created_at) values
('can-a-friend-officiate-a-wedding-in-texas', 'Bailey S.', 'Glad Texas doesn''t require the extra registration step California does. Made this so much simpler.', now() - interval '11 days');

insert into comments (post_slug, author_name, body, created_at) values
('can-a-friend-officiate-a-wedding-in-texas', 'Colton R.', 'Good to know about the 30-day filing window, thanks for the clear breakdown.', now() - interval '3 days');

end $$;
