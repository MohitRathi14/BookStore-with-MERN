const Admin = require('./models/Admin');
async function createAdmin() {
    try {
        let adminExists = await Admin.findOne({ email: 'mohit@gmail.com' });
        if (adminExists) {
            console.log("Admin updated.....");
        } else {
            let admin = new Admin();
            admin.firstName = "Mohit";
            admin.lastName = "Rathi";
            admin.email = "mohit@gmail.com",
            admin.password = "12345";
            await admin.save();
            console.log('admin created')
        }
    } catch (err) {
        console.log(err)
    }
}
module.exports = createAdmin;