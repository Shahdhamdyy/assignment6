const connection = require('../../database/connection');
//QUESTION 6 "A"
const addSupplier = (req, res) => {
    const { supplierName, contactNumber } = req.body;
    connection.query(`INSERT INTO suppliers (supplierName, contactNumber) VALUES( '${supplierName}' ,'${contactNumber}')`, (err, result) => {
        if (err) {
            console.log('Error adding supplier:', err);
            res.json({ error: 'Failed to add supplier' });
        }
        if (result.affectedRows > 0) {
            res.json({ message: 'Supplier added successfully', supplierId: result.insertId });
        } else {
            res.json({ error: 'Failed to add supplier' });
        }
    })
}
//QUESTION 11
const getNameStartingWithF = (req, res) => {
    connection.query(`SELECT * FROM suppliers WHERE supplierName LIKE 'F%'`, (err, result) => {
        if (err) {
            console.log('Error retrieving suppliers:', err);
            return res.json({ error: 'Failed to retrieve suppliers' });
        }
        if (result.length > 0) {
            return res.json(result);
        } else {
            return res.json({ message: 'No suppliers found starting with F' });
        }
    });
}


module.exports = {
    addSupplier,
    getNameStartingWithF
};