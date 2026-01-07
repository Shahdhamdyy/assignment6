const connection = require('../../database/connection');
//QUESTION 6 "B"
const addProduct = (req, res) => {
    const { productName, price, stockQuantity, supplierID } = req.body;
    connection.query(`INSERT INTO products (productName, price, stockQuantity, supplierID) VALUES( '${productName}' ,${price} ,${stockQuantity} ,${supplierID})`, (err, result) => {
        if (err) {
            console.error('Error adding product:', err);
            res.json({ error: 'Failed to add product' });
        }
        if (result.affectedRows > 0) {
            res.json({ message: 'Product added successfully', productId: result.insertId });
        } else {
            res.json({ error: 'Failed to add product' });
        }
    })
}
//QUESTION 7
const priceUpdate = (req, res) => {
    const { productName, newPrice } = req.body;
    connection.query(`UPDATE products SET price = ${newPrice} WHERE productName = '${productName}'`, (err, result) => {
        if (err) {
            console.error('Error updating price:', err);
            return res.json({ error: 'Failed to update price' });
        }
        if (result.affectedRows > 0) {
            return res.json({ message: 'Price updated successfully' });
        } else {
            return res.json({ error: 'Failed to update price' });
        }
    })
}
//QUESTION 8
const deleteProduct = (req, res) => {
    const { productName } = req.body;
    connection.query(`DELETE FROM products WHERE productName='${productName}'`, (err, result) => {
        if (err) {
            console.error('Error deleting product:', err);
            return res.json({ error: 'Failed to delete product' });
        }
        if (result.affectedRows > 0) {
            return res.json({ message: 'Product deleted successfully' });
        } else {
            return res.json({ error: 'Failed to delete product' });
        }
    })
}
//QUESTION 10 
//get product with the heighest stock 
const getHighestStockProduct = (req, res) => {
    //ORDER BY DESC ashan yrtb mn kbeer ll soghyr w LIMIT 1 ashan ygeb awel wahed bas
    connection.query(`SELECT * FROM products ORDER BY stockQuantity DESC LIMIT 1`, (err, result) => {
        if (err) {
            console.error('Error retrieving highest stock product:', err);
            return res.json({ error: 'Failed to retrieve highest stock product' });
        }
        res.json(result);
    });

};

//Question 12 
//12- Show all products that have never been sold. 
const getUnsoldProducts = (req, res) => {
    // fl awel kont amla select * ala tol fa kan bygly kool columns el products w sales bas sales bykhly values b null  fa hatet products . ashan ygeb columns products bas
    //left join bt2olo hat kol coulmns mn gadwll el shmal w law mafesh saf motabk fl ymen khaleh b null. ashan kda lama amlt select * gah sales b null
    connection.query(`SELECT products. * FROM products LEFT JOIN sales ON products.productID = sales.productID WHERE sales.productID IS NULL`, (err, result) => {
        if (err) {
            console.log('Error retrieving unsold products:', err);
            return res.json({ error: 'Failed to retrieve unsold products' });
        }
        if (result.length > 0) {
            return res.json(result);
        } else {
            return res.json({ message: 'All products have been sold at least once' });
        }
    });
}





module.exports = {
    addProduct,
    priceUpdate,
    deleteProduct, getHighestStockProduct, getUnsoldProducts
};