-- Create Orders Table to store bill/order details
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    order_date DATETIME NOT NULL,
    
    -- Customer Information
    customer_email VARCHAR(255),
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_address TEXT NOT NULL,
    
    -- Order Details
    payment_method VARCHAR(50) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    delivery_charge DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    
    -- Order Status
    received BOOLEAN DEFAULT FALSE,
    received_date DATETIME NULL,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_order_number (order_number),
    INDEX idx_customer_email (customer_email),
    INDEX idx_order_date (order_date)
);

-- Create Order Items Table to store individual items in each order
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    
    -- Product Information
    product_id INT NOT NULL,
    product_title VARCHAR(255) NOT NULL,
    product_unit VARCHAR(50),
    product_price DECIMAL(10, 2) NOT NULL,
    product_image VARCHAR(500),
    
    -- Order Item Details
    quantity INT NOT NULL,
    item_total DECIMAL(10, 2) NOT NULL,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);

-- Sample query to retrieve complete order with items
-- SELECT o.*, 
--        oi.product_title, oi.product_unit, oi.product_price, 
--        oi.quantity, oi.item_total
-- FROM orders o
-- LEFT JOIN order_items oi ON o.id = oi.order_id
-- WHERE o.customer_email = 'user@example.com'
-- ORDER BY o.order_date DESC;
