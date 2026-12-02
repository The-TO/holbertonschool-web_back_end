-- Creates a function SafeDiv that returns a / b, or 0 when b is 0
DELIMITER $$

-- Safe division: never divide by zero
CREATE FUNCTION SafeDiv(a INT, b INT)
RETURNS FLOAT
DETERMINISTIC
BEGIN
    IF b = 0 THEN
        RETURN 0;
    END IF;
    RETURN a / b;
END $$

DELIMITER ;
