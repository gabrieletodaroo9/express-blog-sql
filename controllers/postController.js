const connection = require('../database/connection.js');

const index = (req, res) => {
    const sql = 'SELECT * FROM posts'
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        res.json(results)
    })
}

const show = (req, res) => {
    res.send("ciao show")

}

const store = (req, res) => {
    res.send("ciao store")

}

const upgrade = (req, res) => {
    res.send("ciao upgrade")

}

const modify = (req, res) => {
    res.send("ciao modify")

}

const destroy = (req, res) => {
    const id = req.params.id
    const sql = 'DELETE FROM posts WHERE id = ?'

    connection.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to delete pizza' });
        res.sendStatus(204)
    })
}


module.exports = { index, show, store, upgrade, modify, destroy }