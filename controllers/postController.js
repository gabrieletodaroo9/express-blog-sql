const index = (req, res) => {
    res.send("ciao index")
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
    res.send("ciao destroy")
}

module.exports = { index, show, store, upgrade, modify, destroy }