-- creates a view need_meeting that lists all students that have a score under 80 (strict) and no last_meeting or more than 1 month.

CREATE VIEW need_meeting
SELECT score INT
FROM students
WHERE score < 80
AND (last_meeting < SUBDATE(CURDATE(), INTERVAL 1 MOUNTH)
OR last_meeting IS NULL);