-- ne procédure ComputeAverageScoreForUser(user_id) qui calcule la moyenne des scores d'un étudiant et l'enregistre dans users.average_score.

DELIMITER $$
-- Store the average of all the corrections of the user in users.average_score
CREATE PROCEDURE ComputeAverageScoreForUser(IN user_id INT)
BEGIN
    UPDATE users
    SET average_score = (SELECT AVG(score) FROM corrections WHERE corrections.user_id = user_id
    )
    WHERE id = user_id;
END$$

DELIMITER ;
