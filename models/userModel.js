const mongoose = require("mongoose");

const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

// Static RegisterUser function

userSchema.statics.registerUser = async (name, email, password) => {

    if (!email || !password || !name) {
        throw Error("All fields are required !"); 
    }

    const exists = await User.findOne({ email });

    if (exists) {
        throw Error("User already exists !");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hash });
    return user;

}


userSchema.statics.loginUser = async (email, password) => {

    const user = await User.findOne({ email });
    if (!user) {
        throw Error("Incorrect Email !");
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw Error("Incorrect Password !");
    }

    return user;
}

const User = mongoose.model("User", userSchema);

module.exports = User;