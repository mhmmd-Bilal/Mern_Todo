import Todos from "../models/todoModel.js";

const getTodos = async (req, res) => {
  let todos = await Todos.find();
  res.send(todos);
};

const createTodo = async (req, res) => {
  try {
    let todo = await Todos.create({
      title: req.body.title,
      description: req.body.description,
    });

    res.send(todo);
  } catch (error) {
    res.send(error);
  }
};

const getTodoById = async (req, res) => {
  let todo = await Todos.findById(req.params.id);
  res.send(todo);
};

const updateTodo = async (req, res) => {
  try {
    const { title, description, isCompleted, id } = req.body;

    const todo = await Todos.findByIdAndUpdate(id, {
      title,
      description,
      isCompleted,
    });

    res.json({message :"updated"}) 
  } catch (error) {
    res.json({message : error})
  }
};


const deleteTodo = async(req,res)=>{
  try {
        const todo = await Todos.findByIdAndDelete(req.query.id)

    res.json({message :"deleted"}) 

  } catch (error) {
    res.json({message : error})
  }
}


export { getTodos, getTodoById, createTodo,updateTodo,deleteTodo };