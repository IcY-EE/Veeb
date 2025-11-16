const mysql = require("mysql2/promise");
const dbInfo = require("../../../vp2025config");

const dbConf = {
    host: dbInfo.configData.host,
    user: dbInfo.configData.user,
    password: dbInfo.configData.passWord,
    database: dbInfo.configData.dataBase
};

// @desc home page for news (näitab kõiki aegumata uudiseid)
// @route GET /news
// @access public
const newsHome = async (req, res) => {
    let conn;
    try {
        conn = await mysql.createConnection(dbConf);


        const sqlReq = `
            SELECT id, title, content, expire, photofilename, alttext
            FROM news
            WHERE expire > ?
            ORDER BY expire DESC, id DESC
        `;
        const [rows] = await conn.execute(sqlReq, [new Date()]);
        console.log(rows);


        const newsData = [];
        for (let i = 0; i < rows.length; i++) {
            newsData.push({
                id: rows[i].id,
                title: rows[i].title,
                content: rows[i].content,
                expire: rows[i].expire,           
                photofilename: rows[i].photofilename,
                alttext: rows[i].alttext
            });
        }

        res.render("newslist", { newsData: newsData });
    } catch (err) {
        console.log(err);

        res.render("newslist", { newsData: [] });
    } finally {
        if (conn) {
            await conn.end();
            console.log("Andmebaasiühendus on suletud!");
        }
    }
};

// @desc näitab uudise lisamise vormi
// @route GET /news/add
// @access private (sõltub sinu authist)
const newsAddForm = (req, res) => {
    res.render("newsadd");
};

// @desc töötleb uudise lisamise POST päringu
// @route POST /news/add
// @access private
const newsAddPost = async (req, res) => {
    let conn;
    try {
        conn = await mysql.createConnection(dbConf);

        const title = req.body.titleInput;
        const content = req.body.contentInput;
        const expire = req.body.expireInput;
        const alttext = req.body.altInput || null;

        
        let photoFileName = null;
        if (req.file) {
            photoFileName = req.file.filename;
        }

        const userid = 1; 

        const sql = `
            INSERT INTO news (title, content, expire, photofilename, alttext, userid)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const params = [title, content, expire, photoFileName, alttext, userid];

        await conn.execute(sql, params);

        res.redirect("/news");
    } catch (err) {
        console.log(err);

        res.render("newsadd");
    } finally {
        if (conn) {
            await conn.end();
            console.log("Andmebaasiühendus on suletud!");
        }
    }
};

module.exports = {
    newsHome,
    newsAddForm,
    newsAddPost
};
