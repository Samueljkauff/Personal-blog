CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email VARCHAR(50) NOT NULL,
    first_name VARCHAR(15) NOT NULL,
    last_name VARCHAR(15) NOT NULL,
    password_hash VARCHAR(128) NOT NULL,
    CONSTRAINT chk_password_hash_length CHECK (LENGTH(password_hash) > 8)
);

CREATE TABLE posts (
    post_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INT REFERENCES users(user_id),
    title VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    images VARCHAR(2048),
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ
);