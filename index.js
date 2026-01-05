const express = require("express")
const app = express()
const mysql = require("mysql2")
const port  = 3000



app.get("/",(req,res,next)=>{
    res.status(200).json({message:"welcome ....♥️"})
})


const connection = mysql.createConnection({
    host: "127.0.0.1",
    database: "task5",
    user: "root",
    password: "root"

})

connection.connect((error) =>{
    if(error) {
        console.log(error);
        
    }else {
        console.log(`DB CONNECTED 👌`);
        
    }
})


///////////////////////////////////////////////////
// First API

app.get("/add_cat",(req,res,next)=>{
    connection.execute(
        `ALTER TABLE Products ADD Category VARCHAR(50)`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Category added"});
        }
    );
});

////////////////////////////////////////////
/// sec api 
app.get("/remove_cat",(req,res)=>{
    connection.execute(
        `ALTER TABLE Products DROP COLUMN Category`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Category removed"});
        }
    );
});

////////////////////////////////////////////////////////
// Third api 
app.get("/modify_contact",(req,res)=>{
    connection.execute(
        `ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Contact modified"});
        }
    );
});

////////////////////////////////////////////////////////
// 4 api 
app.get("/product_not_null",(req,res)=>{
    connection.execute(
        `ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Constraint added"});
        }
    );
});

////////////////////////////////////////////////////////
// 5 api 
app.get("/add_supplier",(req,res)=>{
    connection.execute(
        `INSERT INTO Suppliers (SupplierName, ContactNumber)
         VALUES ('FreshFoods','01001234567')`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Supplier added"});
        }
    );
});

////////////////////////////////////////////////////////
// 6 api 
app.get("/add_products",(req,res)=>{
    const sql = `
    INSERT INTO Products (ProductName,Price,StockQuantity,SupplierID)
    VALUES
    ('Milk',15,50,1),
    ('Bread',10,30,1),
    ('Eggs',20,40,1)
    `;
    connection.query(sql,(err,result)=>{
        if(err) return res.status(400).json({err});
        res.status(200).json({message:"Products added"});
    });
});

////////////////////////////////////////////////////////
// 7 api 
app.get("/add_sale",(req,res)=>{
    connection.execute(
        `INSERT INTO Sales (ProductID,QuantitySold,SaleDate)
         VALUES (1,2,'2025-05-20')`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Sale added"});
        }
    );
});

////////////////////////////////////////////////////////
// 8 api
app.get("/update_bread",(req,res)=>{
    connection.execute(
        `UPDATE Products SET Price=25 WHERE ProductName='Bread'`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Price updated"});
        }
    );
});

////////////////////////////////////////////////////////
// 9 api
app.get("/delete_eggs",(req,res)=>{
    connection.execute(
        `DELETE FROM Products WHERE ProductName='Eggs'`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json({message:"Eggs deleted"});
        }
    );
});

////////////////////////////////////////////////////////
// 10 api

app.get("/total_sold",(req,res)=>{
    connection.execute(
        `SELECT p.ProductName,SUM(s.QuantitySold) AS total
         FROM Products p
         JOIN Sales s ON p.ProductID=s.ProductID
         GROUP BY p.ProductName`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json(result);
        }
    );
});

////////////////////////////////////////////////////////
// 11 api

app.get("/highest_stock",(req,res)=>{
    connection.execute(
        `SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json(result);
        }
    );
});

////////////////////////////////////////////////////////
// 12 api
app.get("/suppliers_f",(req,res)=>{
    connection.execute(
        `SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json(result);
        }
    );
});

////////////////////////////////////////////////////////
// 14 api
app.get("/never_sold",(req,res)=>{
    connection.execute(
        `SELECT p.ProductName FROM Products p
         LEFT JOIN Sales s ON p.ProductID=s.ProductID
         WHERE s.ProductID IS NULL`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json(result);
        }
    );
});

////////////////////////////////////////////////////////
// 15 api
app.get("/sales_details",(req,res)=>{
    connection.execute(
        `SELECT p.ProductName,s.QuantitySold,s.SaleDate
         FROM Sales s
         JOIN Products p ON s.ProductID=p.ProductID`,
        [],
        (err,result)=>{
            if(err) return res.status(400).json({err});
            res.status(200).json(result);
        }
    );
});



app.use("{/*demo}",(req,res,next)=>{
    res.status(404).json({message: "Error 404 Page Not Found!!"})
    

})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
    
})