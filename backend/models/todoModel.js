import mongoose from "mongoose"

const todoSchema = mongoose.Schema({
    // Which user owns this todo. ref = points to the "users" collection.
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
        required : true
    },
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    isCompleted :{
        type : Boolean,
        default : false
    }
})

const Todos = mongoose.model("todos",todoSchema)

export default Todos
