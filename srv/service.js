const cds = require('@sap/cds');

module.exports = async (srv) => {

    const db = await cds.connect.to('db');

    srv.before('CREATE', 'Customers', (req) => {
        const data = req.data;
    });

    srv.on('CREATE', 'Customers', async (req) => {
        const data = req.data;

        if(data.age >= 60){
            return req.error(400, 'Idosos não podem!!!');
        }

        const response = await INSERT(data).into(db.entities.Customers);

        return req.data;

    });

    srv.after('CREATE', 'Customers', (req) => {
        const data = req.data;
    });

}