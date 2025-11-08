-- Create feedback table for Help Us feature
CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    phone VARCHAR(255),
    email VARCHAR(255),
    message TEXT
);

-- Optional: Add index on email for faster lookups
CREATE INDEX idx_feedback_email ON feedback(email);
