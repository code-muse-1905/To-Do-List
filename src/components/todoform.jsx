import { useState } from "react";

export const TodoForm=({onAddTodo})=>{
    const [inputValue , setInputValue] = useState({}) ;
    const HandleInputChange=(value)=>{
        setInputValue({id:value,content:value,checked:false}) ;
    }
    const HandleFormSubmit=(e)=>{
        e.preventDefault();
        onAddTodo(inputValue);
        setInputValue({id:"",content:"",checked:false}) ;
    }
    
    return (
        <section className="form">
            <form onSubmit={HandleFormSubmit}>
                <div>
                    <input type="text" value={inputValue.content} onChange={(e)=>HandleInputChange(e.target.value)}/>
                </div>
                <div>
                    <button>Add Task</button>
                </div>
            </form>
        </section>
    );
};