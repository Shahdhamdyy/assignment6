const connection = require('../../database/connection');
//QUESTION 6 "C"
const addSale = (req, res) => {
    let { productName, quantitySold, saleDate } = req.body;
    connection.query(`INSERT INTO sales (productID,quantitySold,saleDate) VALUES ( (SELECT productID FROM products WHERE productName = '${productName}'),'${quantitySold}','${saleDate}') `, (err, result) => {
        if (err) {
            console.error('Error adding sale:', err);
            res.json({ error: 'Failed to add sale' });
        }
        if (result.affectedRows > 0) {
            res.json({ message: 'Sale added successfully', saleId: result.insertId });
        } else {
            res.json({ error: 'Failed to add sale' });
        }
    })
}
//Retrieve the total quantity sold for each product.
//QUESTION9
const getTotalQuantitySold = (req, res) => {
    //estkhdmna groubby ashan maynf3sh nstkhm sum mn gherha sum msh hatshtghl lazem a7dd hattgm3 ala asas eh w left join ashan admn en kol products hatzhr hata el msh mtba3a
    //IFNULL ashan law value null ykhaleha 0 ashan law product matb3sh khales
    connection.query(`SELECT p.productName, IFNULL(SUM(s.quantitySold), 0) AS totalSold
     FROM products p
     LEFT JOIN sales s ON p.productID = s.productID
     GROUP BY p.productID`, (err, result) => {
        if (err) {
            console.log('Error retrieving total quantity sold:', err);
            return res.json({ error: 'Failed to retrieve total quantity sold' });
        }
        res.json(result);
    });
};
//Question 13 :Get all sales along with product name and sale date.
const getAllSalesWithProductNameAndDate = (req, res) => {
    connection.query(`SELECT products.productName , sales.saleDate FROM sales JOIN products ON sales.productID = products.productID`, (err, result) => {
        if (err) {
            console.log('Error retrieving sales with product name and date:', err);
            return res.json({ error: 'Failed to retrieve sales with product name and date' });
        }
        if (result.length > 0) {
            return res.json(result);
        } else {
            return res.json({ message: 'No sales found' });
        }
    });
}



module.exports = {
    addSale,
    getTotalQuantitySold,
    getAllSalesWithProductNameAndDate
};