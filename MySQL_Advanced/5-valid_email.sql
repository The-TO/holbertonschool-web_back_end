-- Creates a trigger that resets valid_email only when the email has changed
DELIMITER $$

-- Before each update, compare the old and the new email
CREATE TRIGGER reset_valid_email
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    IF OLD.email <> NEW.email THEN
        SET NEW.valid_email = 0;
    END IF;
END$$

DELIMITER ;