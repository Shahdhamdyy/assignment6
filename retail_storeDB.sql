-- da el file el feh kol el katbto f sql php myadmin
--  QUESTION 1
-- Create database
CREATE DATABASE IF NOT EXISTS retail_store;
USE retail_store;
-- Suppliers Table
CREATE TABLE IF NOT EXISTS suppliers (
    supplierID INT PRIMARY KEY AUTO_INCREMENT,
    supplierName VARCHAR(255),
    contactNumber VARCHAR(255)
);
-- Products Table
CREATE TABLE IF NOT EXISTS products (
    productID INT PRIMARY KEY AUTO_INCREMENT,
    productName VARCHAR(255),
    price DECIMAL,
    stockQuantity INT,
    supplierID INT,
    CONSTRAINT fk_s_p FOREIGN KEY (supplierID) REFERENCES suppliers(supplierID)
);
-- Sales Table
CREATE TABLE IF NOT EXISTS sales (
    saleID INT PRIMARY KEY AUTO_INCREMENT,
    productID INT,
    quantitySold INT,
    saleDate DATE,
    CONSTRAINT fk_sales_product FOREIGN KEY (productID) REFERENCES products(productID)
);
--QUESTION 2
--Add a column “Category” to the Products table. 
ALTER TABLE products
ADD COLUMN category varchar(255) 
--QUESTION 3
--Remove the “Category” column from Products.
ALTER TABLE products DROP COLUMN category 
-- QUESTION 4
--Change “ContactNumber” column in Suppliers to VARCHAR (15) 
ALTER TABLE suppliers
MODIFY contactNumber varchar(15) 
--  QUESTION 5
-- Add a NOT NULL constraint to ProductName.
ALTER TABLE products
MODIFY productName varchar(255) NOT NULL 
--Question 14
--Create a user “store_manager” and give them SELECT, INSERT, and UPDATE permissions on all tables.
CREATE USER 'store_manager' @'localhost' IDENTIFIED BY 'root';
GRANT SELECT,INSERT,UPDATE 
ON retail_store.* 
TO 'store_manager' @'localhost';
FLUSH PRIVILEGES;
--QUESTION 15
--Revoke UPDATE permission from “store_manager”.
REVOKE
UPDATE ON retail_store.*
FROM 'store_manager' @'localhost';
FLUSH PRIVILEGES;
--QUESTION 16
--- Grant DELETE permission to “store_manager” only on the Sales table.
GRANT DELETE ON retail_store.sales 
TO 'store_manager' @'localhost';
FLUSH PRIVILEGES;