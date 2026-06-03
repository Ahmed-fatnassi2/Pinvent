const mongoose= require("mongoose");
const bcrypt= require("bcryptjs")
const userSchema= mongoose.Schema({
name: {
    type:String,
    required:[true, "Please add a name"]
},
email:{
    type:String,
    required:[true, "Please add an email"],
    unique: true,
    trim: true,
    match:[
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "Please enter avalid email"
    ]
},
password:{
    type:String,
    required:[true, "Please add a password"],
    minLength:[6,"Password must be up to 6 characters"],
    // maxLength:[23,"Password must not bemore than 23 characters"]
},
photo:{
    type:String,
    required:[true, "Please add a photo"],
    default:"https://www.google.com/url?sa=i&url=https%3A%2F%2Ffr.freepik.com%2Fphotos-vecteurs-libre%2Fanonyme-avatar&psig=AOvVaw09lIl3S1yTcOVBwLCaT6Ab&ust=1694112645374000&source=images&cd=vfe&ved=0CBAQjRxqFwoTCMDMsMfTloEDFQAAAAAdAAAAABAD"
},
phone:{
    type:String,
    default:"+213"
},
bio:{
    type:String,
    maxLength:[23,"bio must be more than 250 characters"],
    default:"bio"
}
}, {
    timestamps:true
})
//encrypt pssword before saving to db
userSchema.pre("save", async function(next){
if(!this.isModified("password")){
    return next()
}

    // hash pasword
const salt= await bcrypt.genSalt(10)
const hashedPassword= await bcrypt.hash(this.password, salt)
this.password=hashedPassword
next()
})


const User= mongoose.model("User", userSchema)
module.exports = User