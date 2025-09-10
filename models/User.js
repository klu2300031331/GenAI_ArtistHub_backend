import mongoose from 'mongoose';


const userSchema = new mongoose.Schema(
{
name: { type: String, required: true, trim: true },
email: { type: String, required: true, unique: true, lowercase: true, trim: true },
password: { type: String, required: true },
role: { type: String, enum: ['entrepreneur', 'customer'], default: 'customer' },
},
{ timestamps: true }
);


userSchema.methods.toJSON = function () {
const user = this.toObject();
delete user.password;
return user;
};


const User = mongoose.model('User', userSchema);
export default User;